import { createContext, useContext, useState, type ReactNode } from 'react';
import type { TemperatureTypeDto } from '../../core/api/temperatures/temperature.dto';

interface TemperatureUnitStateDto {
  temperatureUnit: TemperatureTypeDto;
}

export interface TemperatureUnitContextValue {
  temperatureUnitState: TemperatureUnitStateDto;
  setTemperatureUnitState: React.Dispatch<React.SetStateAction<TemperatureUnitStateDto>>;
}

const TemperatureUnitContext = createContext<TemperatureUnitContextValue | null>(null);

interface TemperatureUnitStateProviderDto {
  children: ReactNode;
}

export const TemperatureUnitStateProvider = (props: TemperatureUnitStateProviderDto): ReactNode => {
  const [temperatureUnitState, setTemperatureUnitState] = useState<TemperatureUnitStateDto>({
    temperatureUnit: 'celsius',
  });

  return (
    <TemperatureUnitContext.Provider value={{ temperatureUnitState, setTemperatureUnitState }}>
      {props.children}
    </TemperatureUnitContext.Provider>
  );
};

export const useTemperatureUnitState = (): TemperatureUnitContextValue => {
  const ctx = useContext(TemperatureUnitContext);
  if (!ctx)
    throw new Error('useTemperatureUnitState must be used within TemperatureUnitStateProvider');
  return ctx;
};
