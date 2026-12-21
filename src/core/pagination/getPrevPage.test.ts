import { describe, it, expect } from 'vitest';
import { getPrevPage } from './getPrevPage';

describe('getPrevPage', () => {
  it('should return the previous page for positive integers', () => {
    expect(getPrevPage(42)).toBe(41);
    expect(getPrevPage(41)).toBe(40);
    expect(getPrevPage(40)).toBe(39);
  });

  it('should clamp to 1 for non-positive or zero values', () => {
    expect(getPrevPage(1)).toBe(1);
    expect(getPrevPage(0)).toBe(1);
    expect(getPrevPage(-1)).toBe(1);
    expect(getPrevPage(-100)).toBe(1);
  });

  it('should handle different numeric notations (exponential, hex, binary, octal)', () => {
    expect(getPrevPage(1e10)).toBe(9999999999);
    expect(getPrevPage(0xff)).toBe(254);
    expect(getPrevPage(0b1010)).toBe(9);
    expect(getPrevPage(0o777)).toBe(510);
  });

  it('should return 1 for special number values (Infinity, -Infinity, NaN)', () => {
    expect(getPrevPage(Infinity)).toBe(1);
    expect(getPrevPage(-Infinity)).toBe(1);
    expect(getPrevPage(NaN)).toBe(1);
  });
});
