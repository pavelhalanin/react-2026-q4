import type { Unit } from '../../../state/unit/useUnitState';
import type { TemperatureUnit } from './temperature.dto';

export const getTemperatureUnitByTypeUnit = (unit: Unit): TemperatureUnit => {
  if (unit === 'metric') {
    return 'celsius';
  }

  return 'fahrenheit';
};
