import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Unit } from '../unit/useUnitState';
import type { CountryDto } from '../../core/api/countries/countries.dto';
import type { TemperatureDto } from '../../core/api/temperatures/temperature.dto';
import { useLocalStorage } from '../../hook/useLocalStorage/useLocalStorage';
import { fetchTemperature } from '../../core/api/temperatures/fetchTemperature';

interface SavedLocationStateDto {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Unit;
  weather?: {
    tempC: number;
    code: number;
    fetchedAt: number;
  };
  status: 'idle' | 'loading' | 'success' | 'error';
  error?: string;
}

export interface SavedLocationContextValue {
  savedLocations: Array<SavedLocationStateDto>;
  addSavedLocation: (temperatureData: TemperatureDto, countryData: CountryDto) => void;
  removeSavedLocation: (id: string) => void;
  refetch: (id: string) => Promise<void>;
}

const SavedLocationContext = createContext<SavedLocationContextValue | null>(null);

interface SavedLocationProviderPropsDto {
  children: ReactNode;
}

const getData = (
  temperatureData: TemperatureDto,
  countryData: CountryDto,
): SavedLocationStateDto => {
  return {
    id: new Date().toJSON(),
    name: countryData.name,
    latitude: temperatureData.latitude,
    longitude: temperatureData.longitude,
    units: temperatureData.current_units.temperature_2m === '°C' ? 'metric' : 'imperial',
    weather: {
      tempC: temperatureData.current.temperature_2m,
      code: temperatureData.current.weather_code,
      fetchedAt: Date.now(),
    },
    status: 'success',
    error: undefined,
  };
};

export const SavedLocationStateProvider = (props: SavedLocationProviderPropsDto): ReactNode => {
  const { getItem, setItem } = useLocalStorage('saved_locations');

  const unknowArray = getItem();
  if (!isSavedLocationStateDtoArray(unknowArray)) {
    setItem([]);
  }
  const array = getItem() as Array<SavedLocationStateDto>;

  const [savedLocations, setSavedLocations] = useState<Array<SavedLocationStateDto>>(array);

  const addSavedLocation = (temperatureData: TemperatureDto, countryData: CountryDto): void => {
    const data = getData(temperatureData, countryData);
    const newArray = [data, ...savedLocations];
    setSavedLocations(newArray);
    setItem(newArray);
  };

  const removeSavedLocation = (id: string): void => {
    const newArray = savedLocations.filter((e) => e.id !== id);
    setSavedLocations(newArray);
    setItem(newArray);
  };

  const refetch = async (id: string): Promise<void> => {
    const elements = savedLocations.filter((e) => e.id === id);
    const otherElements = savedLocations.filter((e) => e.id !== id);
    if (elements.length === 0) {
      return;
    }
    const element = elements[0];

    try {
      const newArray2: Array<SavedLocationStateDto> = [
        {
          ...element,
          status: 'loading',
          error: undefined,
        },
        ...otherElements,
      ];
      setSavedLocations(newArray2);
      setItem(newArray2);

      const rawData = await fetchTemperature(
        element.latitude,
        element.longitude,
        element.units === 'imperial' ? 'fahrenheit' : 'celsius',
      );
      const data = rawData as TemperatureDto;

      const w: SavedLocationStateDto['weather'] = {
        tempC: data.current.temperature_2m,
        code: data.current.weather_code,
        fetchedAt: Date.now(),
      };
      const newArray: Array<SavedLocationStateDto> = [
        {
          ...element,
          weather: w,
          status: 'success',
          error: undefined,
        },
        ...otherElements,
      ];
      setSavedLocations(newArray);
      setItem(newArray);
    } catch (exception) {
      const newArray: Array<SavedLocationStateDto> = [
        {
          ...element,
          status: 'error',
          error: `${exception}`,
        },
        ...otherElements,
      ];
      setSavedLocations(newArray);
      setItem(newArray);
    }
  };

  return (
    <SavedLocationContext.Provider
      value={{ savedLocations, addSavedLocation, removeSavedLocation, refetch }}
    >
      {props.children}
    </SavedLocationContext.Provider>
  );
};

export const useSavedLocationState = (): SavedLocationContextValue => {
  const ctx = useContext(SavedLocationContext);
  if (!ctx) throw new Error('useSavedLocationState must be used within SavedLocationStateProvider');
  return ctx;
};

const VALID_UNITS: ReadonlyArray<Unit> = ['metric', 'imperial'];
const VALID_STATUSES = ['idle', 'loading', 'success', 'error'] as const;
type SavedLocationStatus = (typeof VALID_STATUSES)[number];

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isFiniteNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value);

const isSavedLocationWeather = (
  value: unknown,
): value is NonNullable<SavedLocationStateDto['weather']> => {
  if (!isRecord(value)) return false;
  return (
    isFiniteNumber(value.tempC) && isFiniteNumber(value.code) && isFiniteNumber(value.fetchedAt)
  );
};

export const isSavedLocationStateDto = (value: unknown): value is SavedLocationStateDto => {
  if (!isRecord(value)) return false;

  const statusOk = VALID_STATUSES.includes(value.status as SavedLocationStatus);
  const unitsOk = VALID_UNITS.includes(value.units as Unit);

  return (
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    isFiniteNumber(value.latitude) &&
    isFiniteNumber(value.longitude) &&
    unitsOk &&
    statusOk &&
    (value.weather === undefined || isSavedLocationWeather(value.weather)) &&
    (value.error === undefined || typeof value.error === 'string')
  );
};

const isSavedLocationStateDtoArray = (value: unknown): value is SavedLocationStateDto[] =>
  Array.isArray(value) &&
  value.every((item): item is SavedLocationStateDto => isSavedLocationStateDto(item));
