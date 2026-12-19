import { describe, it, expect } from 'vitest';
import { getCharactersHref } from './getCharactersHref';

describe('getCharactersHref', () => {
  describe('when page < 1', () => {
    it('clamps page to 1 without details', () => {
      expect(getCharactersHref(-100)).toEqual('/characters/1');
      expect(getCharactersHref(-1)).toEqual('/characters/1');
      expect(getCharactersHref(0)).toEqual('/characters/1');
    });

    it('clamps page to 1 and keeps details', () => {
      expect(getCharactersHref(-100, 4)).toEqual('/characters/1/4');
      expect(getCharactersHref(-1, 5)).toEqual('/characters/1/5');
      expect(getCharactersHref(0, 6)).toEqual('/characters/1/6');
    });
  });

  describe('when page >= 1', () => {
    it('uses page as is without details', () => {
      expect(getCharactersHref(4)).toEqual('/characters/4');
    });

    it('uses page as is and appends details', () => {
      expect(getCharactersHref(4, 5)).toEqual('/characters/4/5');
    });
  });
});
