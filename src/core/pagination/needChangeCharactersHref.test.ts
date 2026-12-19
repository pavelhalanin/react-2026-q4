import { describe, it, expect } from 'vitest';
import { needChangeCharactersHref } from './needChangeCharactersHref';

describe('needChangeCharactersHref', () => {
  describe('returns true when page is invalid', () => {
    it('when page is omitted', () => {
      expect(needChangeCharactersHref()).toBe(true);
    });

    it('when page is NaN', () => {
      expect(needChangeCharactersHref(NaN)).toBe(true);
    });

    it('when page is less than 1', () => {
      expect(needChangeCharactersHref(-100)).toBe(true);
      expect(needChangeCharactersHref(-1)).toBe(true);
      expect(needChangeCharactersHref(0)).toBe(true);
    });
  });

  describe('returns false when page is valid', () => {
    it('when page is 1', () => {
      expect(needChangeCharactersHref(1)).toBe(false);
    });

    it('when page is greater than 1', () => {
      expect(needChangeCharactersHref(2)).toBe(false);
      expect(needChangeCharactersHref(100)).toBe(false);
    });
  });
});
