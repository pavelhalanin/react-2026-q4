import { describe, it, expect } from 'vitest';
import { getPaginationArray } from './getPaginationArray';

describe('getPaginationArray', () => {
  it('shows pages around current page when in the middle', async () => {
    [
      { lastPage: 42, currentPage: 8, result: [6, 7, 8, 9, 10] },
      { lastPage: 42, currentPage: 9, result: [7, 8, 9, 10, 11] },
      { lastPage: 42, currentPage: 10, result: [8, 9, 10, 11, 12] },
    ].forEach((e) => {
      expect(getPaginationArray(e.lastPage, e.currentPage)).toStrictEqual(e.result);
    });
  });

  it('shows first pages when current page is out of range below', async () => {
    const result = [1, 2, 3, 4, 5];
    [
      { lastPage: 42, currentPage: -100, result },
      { lastPage: 42, currentPage: -1, result },
      { lastPage: 42, currentPage: 0, result },
    ].forEach((e) => {
      expect(getPaginationArray(e.lastPage, e.currentPage)).toStrictEqual(e.result);
    });
  });

  it('shows last pages when current page is out of range above', async () => {
    [
      { lastPage: 42, currentPage: 38, result: [36, 37, 38, 39, 40] },
      { lastPage: 42, currentPage: 39, result: [37, 38, 39, 40, 41] },
      { lastPage: 42, currentPage: 40, result: [38, 39, 40, 41, 42] },
      { lastPage: 42, currentPage: 41, result: [38, 39, 40, 41, 42] },
      { lastPage: 42, currentPage: 42, result: [38, 39, 40, 41, 42] },
      { lastPage: 42, currentPage: 43, result: [38, 39, 40, 41, 42] },
      { lastPage: 42, currentPage: 100, result: [38, 39, 40, 41, 42] },
    ].forEach((e) => {
      expect(getPaginationArray(e.lastPage, e.currentPage)).toStrictEqual(e.result);
    });
  });
});
