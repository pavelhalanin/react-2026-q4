import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useCountriesResult } from './CountriesState';
import type { CountriesResultDto } from '../../components/Search/Search.dto';

describe('useCountriesResult', () => {
  it('initial state has default values', () => {
    const { result } = renderHook(() => useCountriesResult());

    expect(result.current.countriesResult).toEqual({
      search: '',
      error: null,
      isLoading: false,
      data: [],
    });
  });

  it('setCountriesResult replaces the whole state', () => {
    const { result } = renderHook(() => useCountriesResult());
    const next: CountriesResultDto = {
      search: 'abc',
      error: 'boom',
      isLoading: true,
      data: [{ id: 'id-1', name: 'Place A' } as never],
    };

    act(() => {
      result.current.setCountriesResult(next);
    });

    expect(result.current.countriesResult).toEqual(next);
  });

  it('setCountriesResult supports an updater function', () => {
    const { result } = renderHook(() => useCountriesResult());

    act(() => {
      result.current.setCountriesResult((prev) => ({ ...prev, search: 'q' }));
    });

    expect(result.current.countriesResult.search).toBe('q');
    expect(result.current.countriesResult.isLoading).toBe(false);
  });

  it('patchCountriesResult merges partial fields', () => {
    const { result } = renderHook(() => useCountriesResult());

    act(() => {
      result.current.patchCountriesResult({ search: 'abc', isLoading: true });
    });

    expect(result.current.countriesResult).toEqual({
      search: 'abc',
      error: null,
      isLoading: true,
      data: [],
    });
  });

  it('patchCountriesResult keeps untouched fields', () => {
    const { result } = renderHook(() => useCountriesResult());

    act(() => {
      result.current.patchCountriesResult({ search: 'abc' });
    });
    act(() => {
      result.current.patchCountriesResult({ error: 'fail' });
    });

    expect(result.current.countriesResult).toMatchObject({
      search: 'abc',
      error: 'fail',
      isLoading: false,
    });
  });

  it('patchCountriesResult with an empty object changes nothing', () => {
    const { result } = renderHook(() => useCountriesResult());
    const before = result.current.countriesResult;

    act(() => {
      result.current.patchCountriesResult({});
    });

    expect(result.current.countriesResult).toEqual(before);
  });

  it('patchCountriesResult merges sequentially', () => {
    const { result } = renderHook(() => useCountriesResult());

    act(() => {
      result.current.patchCountriesResult({ search: 'a' });
      result.current.patchCountriesResult({ isLoading: true });
      result.current.patchCountriesResult({ error: 'e' });
    });

    expect(result.current.countriesResult).toEqual({
      search: 'a',
      error: 'e',
      isLoading: true,
      data: [],
    });
  });
});
