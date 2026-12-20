import { describe, it, expect } from 'vitest';
import { getNextPage } from './getNextPage';

describe('getNextPage', () => {
  it('should increment page number when within maxPage', () => {
    expect(getNextPage(41, 42)).toBe(42);
    expect(getNextPage(40, 42)).toBe(41);
    expect(getNextPage(39, 42)).toBe(40);
  });

  it('should clamp to maxPage when page is at or above maxPage', () => {
    expect(getNextPage(42, 42)).toBe(42);
    expect(getNextPage(43, 42)).toBe(42);
    expect(getNextPage(44, 42)).toBe(42);
    expect(getNextPage(100, 42)).toBe(42);
  });

  it('should clamp to 1 for zero or negative values', () => {
    expect(getNextPage(0, 42)).toBe(1);
    expect(getNextPage(-1, 42)).toBe(1);
    expect(getNextPage(-100, 42)).toBe(1);
  });

  it('should parse numbers in different notations (exponential, hex, binary, octal)', () => {
    expect(getNextPage(1e10, 10000000001)).toBe(10000000001);
    expect(getNextPage(0xff, 10000000001)).toBe(256);
    expect(getNextPage(0b1010, 10000000001)).toBe(11);
    expect(getNextPage(0o777, 10000000001)).toBe(512);
  });

  it('should return 1 for special number values (Infinity, -Infinity, NaN)', () => {
    expect(getNextPage(Infinity, 42)).toBe(1);
    expect(getNextPage(-Infinity, 42)).toBe(1);
    expect(getNextPage(NaN, 42)).toBe(1);

    expect(getNextPage(3, Infinity)).toBe(1);
    expect(getNextPage(3, -Infinity)).toBe(1);
    expect(getNextPage(3, NaN)).toBe(1);
  });
});
