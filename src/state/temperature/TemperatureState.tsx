import { createContext, useContext, useState, type ReactNode } from 'react';
import type { TemperatureDto } from '../../core/api/temperatures/temperature.dto';
import type { CountryDto } from '../../core/api/countries/countries.dto';

interface TemperatureStateDto {
  selectedCountry: null | CountryDto;
  error: null | string;
  isLoading: boolean;
  data: null | TemperatureDto;
}

export interface TemperatureContextValue {
  temperetureState: TemperatureStateDto;
  patchTemperatureState: (next: Partial<TemperatureStateDto>) => void;
}

const TemperatureContext = createContext<TemperatureContextValue | null>(null);

interface TemperatureStateProviderDto {
  children: ReactNode;
}

export const TemperatureStateProvider = (props: TemperatureStateProviderDto): ReactNode => {
  const [temperetureState, setTemperatureState] = useState<TemperatureStateDto>({
    selectedCountry: null,
    error: null,
    isLoading: false,
    data: null,
  });

  const patchTemperatureState = (next: Partial<TemperatureStateDto>): void =>
    setTemperatureState((prev) => ({ ...prev, ...next }));

  return (
    <TemperatureContext.Provider value={{ temperetureState, patchTemperatureState }}>
      {props.children}
    </TemperatureContext.Provider>
  );
};

export const useTemperatureState = (): TemperatureContextValue => {
  const ctx = useContext(TemperatureContext);
  if (!ctx) throw new Error('useTemperatureState must be used within TemperatureStateProvider');
  return ctx;
};
