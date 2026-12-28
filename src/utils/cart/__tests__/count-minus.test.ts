import { describe, expect, it } from 'vitest';

import { countMinus } from '@/utils/cart/count-minus';

describe('countMinus', () => {
  it('decrements a positive integer count', () => {
    expect(countMinus(10)).toBe(9);
    expect(countMinus(9)).toBe(8);
  });

  it('clamps at 1 when count would go below 1', () => {
    expect(countMinus(1)).toBe(1);
    expect(countMinus(0)).toBe(1);
    expect(countMinus(-1)).toBe(1);
    expect(countMinus(-100)).toBe(1);
  });

  it('returns 1 for non-integer input', () => {
    expect(countMinus(1.5)).toBe(1);
    expect(countMinus(NaN)).toBe(1);
    expect(countMinus(Infinity)).toBe(1);
    expect(countMinus(-Infinity)).toBe(1);
  });
});
