import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { render, screen, act, renderHook } from '@testing-library/react';
import type { ReactNode } from 'react';

import {
  SavedLocationStateProvider,
  useSavedLocationState,
  isSavedLocationStateDto,
} from './savedLocation';
import type { Unit } from '../unit/useUnitState';
import type { CountryDto } from '../../core/api/countries/countries.dto';
import type { TemperatureDto } from '../../core/api/temperatures/temperature.dto';

const storage: Record<string, unknown> = {};
vi.mock('../../hook/useLocalStorage/useLocalStorage', () => ({
  useLocalStorage: (
    key: string,
  ): {
    getItem: () => unknown;
    setItem: (value: unknown) => void;
  } => ({
    getItem: (): unknown => storage[key],
    setItem: (value: unknown): void => {
      storage[key] = value;
    },
  }),
}));

const makeTemperatureDto = (overrides: Partial<TemperatureDto> = {}): TemperatureDto =>
  ({
    latitude: 10,
    longitude: 20,
    current_units: { temperature_2m: '°C' },
    current: {
      temperature_2m: 5,
      weather_code: 1,
    },
    ...overrides,
  }) as unknown as TemperatureDto;

const makeCountryDto = (overrides: Partial<CountryDto> = {}): CountryDto =>
  ({
    name: 'country-a',
    ...overrides,
  }) as unknown as CountryDto;

const wrapper = ({ children }: { children: ReactNode }): ReactNode => (
  <SavedLocationStateProvider>{children}</SavedLocationStateProvider>
);

beforeEach(() => {
  delete storage['saved_locations'];
  vi.useFakeTimers();
  vi.setSystemTime(new Date('2027-01-01T00:00:00.000Z'));
});

afterEach(() => {
  vi.useRealTimers();
  vi.clearAllMocks();
});

describe('isSavedLocationStateDto', () => {
  const validDto = {
    id: '1',
    name: 'location-a',
    latitude: 10,
    longitude: 20,
    units: 'metric' as Unit,
    weather: { tempC: 10, code: 1, fetchedAt: 123 },
    status: 'success' as const,
    error: undefined,
  };

  it('returns true for a valid object', () => {
    expect(isSavedLocationStateDto(validDto)).toBe(true);
  });

  it('returns true without optional weather and error', () => {
    const withoutOptional = { ...validDto, weather: undefined, error: undefined };
    expect(isSavedLocationStateDto(withoutOptional)).toBe(true);
  });

  it('returns false for non-object values', () => {
    expect(isSavedLocationStateDto(null)).toBe(false);
    expect(isSavedLocationStateDto('str')).toBe(false);
    expect(isSavedLocationStateDto(123)).toBe(false);
    expect(isSavedLocationStateDto([])).toBe(false);
  });

  it('returns false when required fields are missing', () => {
    const withoutId = { ...validDto, id: undefined };
    expect(isSavedLocationStateDto(withoutId)).toBe(false);
  });

  it('returns false for invalid units', () => {
    expect(isSavedLocationStateDto({ ...validDto, units: 'kelvin' })).toBe(false);
  });

  it('returns false for invalid status', () => {
    expect(isSavedLocationStateDto({ ...validDto, status: 'unknown' })).toBe(false);
  });

  it('returns false for NaN or Infinity coordinates', () => {
    expect(isSavedLocationStateDto({ ...validDto, latitude: NaN })).toBe(false);
    expect(isSavedLocationStateDto({ ...validDto, longitude: Infinity })).toBe(false);
  });

  it('returns false for invalid weather', () => {
    expect(isSavedLocationStateDto({ ...validDto, weather: { tempC: 1 } })).toBe(false);
    expect(isSavedLocationStateDto({ ...validDto, weather: 'bad' })).toBe(false);
  });

  it('returns false for invalid error', () => {
    expect(isSavedLocationStateDto({ ...validDto, error: 123 })).toBe(false);
  });
});

describe('SavedLocationStateProvider', () => {
  it('throws when the hook is used outside the provider', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation((): void => {});
    expect(() => renderHook(() => useSavedLocationState())).toThrow(
      /must be used within SavedLocationStateProvider/u,
    );
    consoleError.mockRestore();
  });

  it('initializes with an empty array when storage is empty', () => {
    const { result } = renderHook(() => useSavedLocationState(), { wrapper });
    expect(result.current.savedLocations).toEqual([]);
    expect(storage['saved_locations']).toEqual([]);
  });

  it('resets storage to an empty array when stored data is invalid', () => {
    storage['saved_locations'] = 'not-an-array';
    const { result } = renderHook(() => useSavedLocationState(), { wrapper });
    expect(result.current.savedLocations).toEqual([]);
    expect(storage['saved_locations']).toEqual([]);
  });

  it('loads valid data from storage', () => {
    const saved = [
      {
        id: 'a',
        name: 'location-a',
        latitude: 10,
        longitude: 20,
        units: 'metric',
        weather: { tempC: 10, code: 1, fetchedAt: 123 },
        status: 'success',
      },
    ];
    storage['saved_locations'] = saved;

    const { result } = renderHook(() => useSavedLocationState(), { wrapper });
    expect(result.current.savedLocations).toEqual(saved);
  });

  it('addSavedLocation prepends an item and persists it to storage', () => {
    const { result } = renderHook(() => useSavedLocationState(), { wrapper });

    act(() => {
      result.current.addSavedLocation(makeTemperatureDto(), makeCountryDto({ name: 'location-a' }));
    });

    expect(result.current.savedLocations).toHaveLength(1);
    const item = result.current.savedLocations[0];
    expect(item.name).toBe('location-a');
    expect(item.latitude).toBe(10);
    expect(item.longitude).toBe(20);
    expect(item.units).toBe('metric');
    expect(item.weather).toEqual({
      tempC: 5,
      code: 1,
      fetchedAt: new Date('2027-01-01T00:00:00.000Z').getTime(),
    });
    expect(item.status).toBe('success');
    expect(storage['saved_locations']).toEqual(result.current.savedLocations);
  });

  it('addSavedLocation detects imperial when temperature unit is °F', () => {
    const { result } = renderHook(() => useSavedLocationState(), { wrapper });

    act(() => {
      result.current.addSavedLocation(
        makeTemperatureDto({
          current_units: { temperature_2m: '°F' },
        } as Partial<TemperatureDto>),
        makeCountryDto(),
      );
    });

    expect(result.current.savedLocations[0].units).toBe('imperial');
  });

  it('addSavedLocation prepends new items (LIFO)', () => {
    const { result } = renderHook(() => useSavedLocationState(), { wrapper });

    act(() => {
      result.current.addSavedLocation(makeTemperatureDto(), makeCountryDto({ name: 'first' }));
    });
    vi.setSystemTime(new Date('2027-01-01T00:00:01.000Z'));
    act(() => {
      result.current.addSavedLocation(makeTemperatureDto(), makeCountryDto({ name: 'second' }));
    });

    expect(result.current.savedLocations.map((l) => l.name)).toEqual(['second', 'first']);
  });

  it('removeSavedLocation removes an item by id and updates storage', () => {
    const { result } = renderHook(() => useSavedLocationState(), { wrapper });

    act(() => {
      result.current.addSavedLocation(makeTemperatureDto(), makeCountryDto({ name: 'first' }));
    });
    vi.setSystemTime(new Date('2024-01-01T00:00:01.000Z'));
    act(() => {
      result.current.addSavedLocation(makeTemperatureDto(), makeCountryDto({ name: 'second' }));
    });

    const idToRemove = result.current.savedLocations[0].id;

    act(() => {
      result.current.removeSavedLocation(idToRemove);
    });

    expect(result.current.savedLocations.map((l) => l.name)).toEqual(['first']);
    expect(storage['saved_locations']).toEqual(result.current.savedLocations);
  });

  it('removeSavedLocation does nothing when id does not exist', () => {
    const { result } = renderHook(() => useSavedLocationState(), { wrapper });

    act(() => {
      result.current.addSavedLocation(makeTemperatureDto(), makeCountryDto({ name: 'first' }));
    });

    act(() => {
      result.current.removeSavedLocation('non-existent');
    });

    expect(result.current.savedLocations).toHaveLength(1);
  });

  it('provider renders children', () => {
    render(
      <SavedLocationStateProvider>
        <div>child</div>
      </SavedLocationStateProvider>,
    );
    expect(screen.getByText('child')).toBeInTheDocument();
  });
});
