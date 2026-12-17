import { describe, it, expect } from 'vitest';
import { getCountryImageSrc } from './getCountryImageSrc';

describe('getCountryImageSrc', () => {
  it('get flag image url', () => {
    expect(getCountryImageSrc('BY')).toBe('https://open-meteo.com/images/country-flags/by.svg');
  });
});
