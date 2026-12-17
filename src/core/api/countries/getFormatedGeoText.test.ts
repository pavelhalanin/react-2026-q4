import { describe, it, expect } from 'vitest';
import { getFormatedGeoText } from './getFormatedGeoText';

describe('getFormatedGeoText', () => {
  it('get formated text', () => {
    expect(getFormatedGeoText(0, 0)).toBe('0.000000°, 0.000000°');
  });
});
