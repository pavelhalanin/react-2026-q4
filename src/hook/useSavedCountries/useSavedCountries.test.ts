import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import {
  savedCountriesReducer,
  useSavedCountries,
  type SavedCountry,
  type SavedCountryState,
} from './useSavedCountries';

beforeEach(() => {
  let n = 0;
  vi.stubGlobal('crypto', { ...globalThis.crypto, randomUUID: () => `id-${++n}` });
});

const baseData: Omit<SavedCountry, 'id'> = {
  name: 'Place A',
  latitude: 10.5,
  longitude: 20.5,
  units: 'metric',
  status: 'idle',
};

const weather = { tempC: 20, code: 1000, fetchedAt: 1_700_000_000 };

const makeCountry = (over: Partial<SavedCountry> = {}): SavedCountry => ({
  id: 'id-1',
  ...baseData,
  ...over,
});

describe('useSavedCountries', () => {
  it('initial state is an empty list', () => {
    const { result } = renderHook(() => useSavedCountries());
    expect(result.current.savedCountries).toEqual([]);
  });

  it('saveCountry adds a country with a unique id', () => {
    const { result } = renderHook(() => useSavedCountries());

    act(() => {
      result.current.saveCountry(baseData);
    });

    expect(result.current.savedCountries).toHaveLength(1);
    expect(result.current.savedCountries[0]).toMatchObject({ ...baseData, id: 'id-1' });
  });

  it('saveCountry generates distinct ids for multiple countries', () => {
    const { result } = renderHook(() => useSavedCountries());

    act(() => {
      result.current.saveCountry({ ...baseData, name: 'Place A' });
      result.current.saveCountry({ ...baseData, name: 'Place B' });
    });

    expect(result.current.savedCountries.map((c) => c.id)).toEqual(['id-1', 'id-2']);
  });

  it('removeSavedCountry removes a country by id', () => {
    const { result } = renderHook(() => useSavedCountries());

    act(() => {
      result.current.saveCountry({ ...baseData, name: 'Place A' });
      result.current.saveCountry({ ...baseData, name: 'Place B' });
    });
    const idToRemove = result.current.savedCountries[0].id;

    act(() => {
      result.current.removeSavedCountry(idToRemove);
    });

    expect(result.current.savedCountries).toHaveLength(1);
    expect(result.current.savedCountries[0].name).toBe('Place B');
  });

  it('removeSavedCountry with an unknown id changes nothing', () => {
    const { result } = renderHook(() => useSavedCountries());

    act(() => {
      result.current.saveCountry(baseData);
    });

    act(() => {
      result.current.removeSavedCountry('unknown-id');
    });

    expect(result.current.savedCountries).toHaveLength(1);
  });

  it('updates affect only the country with the matching id', () => {
    const { result } = renderHook(() => useSavedCountries());

    act(() => {
      result.current.saveCountry({ ...baseData, name: 'Place A', status: 'loading' });
      result.current.saveCountry({ ...baseData, name: 'Place B', status: 'loading' });
    });
    const [a, b] = result.current.savedCountries;

    act(() => {
      result.current.refetchSuccess(a.id, weather);
    });

    const updated = result.current.savedCountries;
    expect(updated[0]).toMatchObject({ id: a.id, status: 'success', weather });
    expect(updated[1]).toMatchObject({ id: b.id, status: 'loading' });
    expect(updated[1].weather).toBeUndefined();
  });

  it('full cycle: add > refetchStart > refetchSuccess', () => {
    const { result } = renderHook(() => useSavedCountries());

    act(() => {
      result.current.saveCountry(baseData);
    });
    const id = result.current.savedCountries[0].id;

    act(() => {
      result.current.refetchStart(id);
    });
    expect(result.current.savedCountries[0].status).toBe('loading');

    act(() => {
      result.current.refetchSuccess(id, weather);
    });
    expect(result.current.savedCountries[0]).toMatchObject({ status: 'success', weather });
  });

  it('full cycle: add > refetchStart > refetchError > refetchStart clears the error', () => {
    const { result } = renderHook(() => useSavedCountries());

    act(() => {
      result.current.saveCountry(baseData);
    });
    const id = result.current.savedCountries[0].id;

    act(() => {
      result.current.refetchStart(id);
      result.current.refetchError(id, 'timeout');
    });
    expect(result.current.savedCountries[0]).toMatchObject({ status: 'error', error: 'timeout' });

    act(() => {
      result.current.refetchStart(id);
    });
    expect(result.current.savedCountries[0]).toMatchObject({ status: 'loading', error: undefined });
  });
});

describe('savedCountriesReducer', () => {
  it('UPDATE replaces the record with the matching id entirely', () => {
    const state: SavedCountryState = {
      list: [
        makeCountry({ id: 'id-1', name: 'Old', status: 'idle' }),
        makeCountry({ id: 'id-2', name: 'Other' }),
      ],
    };
    const updated = makeCountry({
      id: 'id-1',
      name: 'New',
      status: 'success',
      weather: { tempC: 10, code: 1000, fetchedAt: 1 },
    });

    const next = savedCountriesReducer(state, { type: 'UPDATE', payload: updated });

    expect(next.list[0]).toEqual(updated);
    expect(next.list[1]).toEqual(state.list[1]);
    expect(next).not.toBe(state);
    expect(next.list).not.toBe(state.list);
  });

  it('UPDATE does not change the list when the id is not found', () => {
    const state: SavedCountryState = { list: [makeCountry({ id: 'id-1' })] };
    const updated = makeCountry({ id: 'missing', name: 'Ghost' });

    const next = savedCountriesReducer(state, { type: 'UPDATE', payload: updated });

    expect(next.list).toEqual(state.list);
    expect(next.list[0]).toBe(state.list[0]);
  });

  it('UPDATE does not mutate the original state', () => {
    const original = makeCountry({ id: 'id-1', name: 'Old' });
    const state: SavedCountryState = { list: [original] };
    const updated = makeCountry({ id: 'id-1', name: 'New' });

    savedCountriesReducer(state, { type: 'UPDATE', payload: updated });

    expect(state.list[0]).toBe(original);
    expect(state.list[0].name).toBe('Old');
  });

  it('REFETCH_START changes only the country with the matching id', () => {
    const target = makeCountry({ id: 'id-1', status: 'error', error: 'old' });
    const other = makeCountry({ id: 'id-2', status: 'success' });
    const state: SavedCountryState = { list: [target, other] };

    const next = savedCountriesReducer(state, { type: 'REFETCH_START', payload: 'id-1' });

    expect(next.list[0]).toMatchObject({ id: 'id-1', status: 'loading', error: undefined });
    expect(next.list[1]).toBe(other);
    expect(next.list[0]).not.toBe(target);
  });

  it('REFETCH_ERROR changes only the country with the matching id', () => {
    const target = makeCountry({ id: 'id-1', status: 'loading' });
    const other = makeCountry({ id: 'id-2', status: 'success' });
    const state: SavedCountryState = { list: [target, other] };

    const next = savedCountriesReducer(state, {
      type: 'REFETCH_ERROR',
      payload: { id: 'id-1', error: 'timeout' },
    });

    expect(next.list[0]).toMatchObject({ id: 'id-1', status: 'error', error: 'timeout' });
    expect(next.list[1]).toBe(other);
    expect(next.list[0]).not.toBe(target);
  });
});
