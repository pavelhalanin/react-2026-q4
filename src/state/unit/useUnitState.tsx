import { createContext, useContext, useState, type ReactNode } from 'react';

export type Unit = 'metric' | 'imperial';

export interface UnitContextValue {
  unitState: Unit;
  setUnitState: React.Dispatch<React.SetStateAction<Unit>>;
}

const UnitContext = createContext<UnitContextValue | null>(null);

interface UnitStateProviderDto {
  children: ReactNode;
}

export const UnitStateProvider = (props: UnitStateProviderDto): ReactNode => {
  const [unitState, setUnitState] = useState<Unit>('metric');

  return (
    <UnitContext.Provider value={{ unitState, setUnitState }}>
      {props.children}
    </UnitContext.Provider>
  );
};

export const useUnitState = (): UnitContextValue => {
  const ctx = useContext(UnitContext);
  if (!ctx) throw new Error('useUnitState must be used within UnitStateProvider');
  return ctx;
};
