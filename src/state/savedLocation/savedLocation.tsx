import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Unit } from '../unit/useUnitState';
import type { CountryDto } from '../../core/api/countries/countries.dto';
import type { TemperatureDto } from '../../core/api/temperatures/temperature.dto';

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
      code: 0,
      fetchedAt: Date.now(),
    },
    status: 'success',
    error: undefined,
  };
};

export const SavedLocationStateProvider = (props: SavedLocationProviderPropsDto): ReactNode => {
  const [savedLocations, setSavedLocations] = useState<Array<SavedLocationStateDto>>([]);

  const addSavedLocation = (temperatureData: TemperatureDto, countryData: CountryDto): void => {
    const data = getData(temperatureData, countryData);
    setSavedLocations([...savedLocations, data]);
  };

  const removeSavedLocation = (id: string): void => {
    setSavedLocations(savedLocations.filter((e) => e.id !== id));
  };

  return (
    <SavedLocationContext.Provider
      value={{ savedLocations, addSavedLocation, removeSavedLocation }}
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
