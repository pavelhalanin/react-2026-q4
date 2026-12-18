import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchCharacters } from './fetchCharacters';
import type { fetchCharactersDto } from './fetchCharacters.dto';

describe('fetchCharacters', () => {
  const mockFetch = vi.fn();

  beforeEach(() => {
    vi.stubGlobal('fetch', mockFetch);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    mockFetch.mockReset();
  });

  it('should correctly handle null values in info', async () => {
    const mockResponse: fetchCharactersDto = {
      data: {
        characters: {
          info: { count: 20, pages: 1000, next: 3, prev: 1 },
          results: [],
        },
      },
    };

    mockFetch.mockResolvedValueOnce({
      status: 200,
      json: vi.fn().mockResolvedValue(mockResponse),
    });

    const result = await fetchCharacters(2);

    expect(result.data.characters.info).toEqual({
      count: 20,
      pages: 1000,
      next: 3,
      prev: 1,
    });
  });

  it('should throw an error with the HTTP status when the status is not 200', async () => {
    mockFetch.mockResolvedValueOnce({
      status: 500,
      json: vi.fn().mockResolvedValue({}),
    });

    await expect(fetchCharacters(1)).rejects.toThrow('500');
  });
});
