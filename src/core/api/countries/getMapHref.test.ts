import { describe, it, expect } from 'vitest';
import { getMapHref } from './getMapHref';

describe('getMapHref', () => {
  it('get map href', () => {
    expect(getMapHref(1, 2)).toBe('https://www.openstreetmap.org/?mlat=1&mlon=2');
  });
});
