import { describe, expect, it } from 'vitest';

import { countPlus } from '@/utils/cart/count-plus';

describe('countPlus', () => {
  it('increments a positive integer count', () => {
    expect(countPlus(1)).toBe(2);
    expect(countPlus(2)).toBe(3);
    expect(countPlus(3)).toBe(4);
  });

  it('clamps at 1 when result would be below 1', () => {
    expect(countPlus(-1)).toBe(1);
    expect(countPlus(-2)).toBe(1);
    expect(countPlus(-100)).toBe(1);
  });

  it('returns 1 for non-integer input', () => {
    expect(countPlus(1.5)).toBe(1);
    expect(countPlus(NaN)).toBe(1);
    expect(countPlus(Infinity)).toBe(1);
    expect(countPlus(-Infinity)).toBe(1);
  });
});
