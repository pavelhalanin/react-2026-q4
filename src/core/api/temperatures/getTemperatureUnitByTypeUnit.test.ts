import { describe, it, expect } from 'vitest';
import { getTemperatureUnitByTypeUnit } from './getTemperatureUnitByTypeUnit';

describe('getTemperatureUnitByTypeUnit', () => {
  it('returns "celsius" for "metric"', () => {
    expect(getTemperatureUnitByTypeUnit('metric')).toBe('celsius');
  });

  it('returns "fahrenheit" for "imperial"', () => {
    expect(getTemperatureUnitByTypeUnit('imperial')).toBe('fahrenheit');
  });
});
