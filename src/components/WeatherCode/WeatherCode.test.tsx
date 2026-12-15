import { describe, it, expect } from 'vitest';
import { WeatherCode } from './WeatherCode';

describe('WeatherCode', () => {
  it('returns the "unknown" entry when code is null', () => {
    const result = WeatherCode(null as unknown as number);
    expect(result.icon).toBeNull();
  });

  it('returns the "unknown" entry for an unrecognized code', () => {
    const result = WeatherCode(12345);
    expect(result.icon).toBeNull();
  });

  it('returns an icon element for all known codes', () => {
    const knownCodes = [
      0, 1, 2, 3, 45, 48, 51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 71, 73, 75, 77, 80, 81, 82, 85,
      86, 95, 96, 99,
    ];
    for (const code of knownCodes) {
      expect(WeatherCode(code).icon).not.toBeNull();
    }
  });
});
