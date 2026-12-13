import type { ReactNode } from 'react';
import { useTemperatureUnitState } from '../../state/temperatureUnit/TemperatureUnitState';

export const TemperatureUnitSelect = (): ReactNode => {
  const { temperatureUnitState, setTemperatureUnitState } = useTemperatureUnitState();

  const onChaneTemperatureUnit = (value: string): void => {
    if (value === 'fahrenheit') {
      setTemperatureUnitState({ temperatureUnit: 'fahrenheit' });
      return;
    }

    setTemperatureUnitState({ temperatureUnit: 'celsius' });
  };

  return (
    <>
      {temperatureUnitState.temperatureUnit}
      <select onChange={(e) => onChaneTemperatureUnit(e.target.value)}>
        <option value="celsius">C - celsius</option>
        <option value="fahrenheit">F - fahrenheit</option>
      </select>
    </>
  );
};
