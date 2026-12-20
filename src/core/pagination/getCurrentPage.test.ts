import { describe, it, expect } from 'vitest';
import { getCurrentPage } from './getCurrentPage';

describe('getCurrentPage', () => {
  it('should return the page number for positive integer strings', () => {
    expect(getCurrentPage('42')).toBe(42);
    expect(getCurrentPage('41')).toBe(41);
    expect(getCurrentPage('40')).toBe(40);
  });

  it('should clamp to 1 for zero or negative values', () => {
    expect(getCurrentPage('0')).toBe(1);
    expect(getCurrentPage('-1')).toBe(1);
    expect(getCurrentPage('-100')).toBe(1);
  });

  it('should parse numbers in different notations (exponential, hex, binary, octal)', () => {
    expect(getCurrentPage('1e10')).toBe(10000000000);
    expect(getCurrentPage('0xff')).toBe(255);
    expect(getCurrentPage('0b1010')).toBe(10);
    expect(getCurrentPage('0o777')).toBe(511);
  });

  it('should return 1 for special number values (Infinity, -Infinity, NaN)', () => {
    expect(getCurrentPage('Infinity')).toBe(1);
    expect(getCurrentPage('-Infinity')).toBe(1);
    expect(getCurrentPage('NaN')).toBe(1);
  });
});
