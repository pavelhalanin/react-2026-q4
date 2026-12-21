import { describe, it, expect } from 'vitest';
import { getCharactersHref } from './getCharactersHref';

describe('getCharactersHref', () => {
  describe('when page < 1', () => {
    it('clamps page to 1 without details', () => {
      expect(getCharactersHref({ page: -100 })).toEqual('/characters/1');
      expect(getCharactersHref({ page: -1 })).toEqual('/characters/1');
      expect(getCharactersHref({ page: 0 })).toEqual('/characters/1');
    });

    it('clamps page to 1 and keeps details', () => {
      expect(getCharactersHref({ page: -100, details: 4 })).toEqual('/characters/1/4');
      expect(getCharactersHref({ page: -1, details: 5 })).toEqual('/characters/1/5');
      expect(getCharactersHref({ page: 0, details: 6 })).toEqual('/characters/1/6');
    });
  });

  describe('when page >= 1', () => {
    it('uses page as is without details', () => {
      expect(getCharactersHref({ page: 4 })).toEqual('/characters/4');
    });

    it('uses page as is and appends details', () => {
      expect(getCharactersHref({ page: 4, details: 5 })).toEqual('/characters/4/5');
    });
  });

  describe('when search is provided', () => {
    it('appends search query', () => {
      expect(getCharactersHref({ page: 1, search: 'rick' })).toEqual('/characters/1?search=rick');
    });

    it('appends search query with details', () => {
      expect(getCharactersHref({ page: 3, details: 7, search: 'morty' })).toEqual(
        '/characters/3/7?search=morty',
      );
    });

    it('appends search query and clamps page', () => {
      expect(getCharactersHref({ page: -1, search: 'rick' })).toEqual('/characters/1?search=rick');
    });

    it('omits search query when search is empty string', () => {
      expect(getCharactersHref({ page: 1, search: '' })).toEqual('/characters/1');
    });

    it('omits search query when search is undefined', () => {
      expect(getCharactersHref({ page: 1, search: undefined })).toEqual('/characters/1');
    });
  });
});
