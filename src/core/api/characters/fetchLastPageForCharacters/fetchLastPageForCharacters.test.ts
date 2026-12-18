import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchLastPageForCharacters } from './fetchLastPageForCharacters';
import type { fetchLastPageForCharactersDto } from './fetchLastPageForCharacters.dto';

describe('fetchLastPageForCharacters', () => {
  const mockFetch = vi.fn();

  beforeEach(() => {
    vi.stubGlobal('fetch', mockFetch);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    mockFetch.mockReset();
  });

  it('should return the number of pages on a successful response', async () => {
    const mockResponse: fetchLastPageForCharactersDto = {
      data: {
        characters: {
          info: {
            pages: 42,
          },
        },
      },
    };

    mockFetch.mockResolvedValueOnce({
      status: 200,
      json: vi.fn().mockResolvedValue(mockResponse),
    });

    const result = await fetchLastPageForCharacters();

    expect(result).toBe(42);
  });

  it('should return 1 when pages is 0 (falsy value)', async () => {
    const mockResponse: fetchLastPageForCharactersDto = {
      data: {
        characters: {
          info: {
            pages: 0,
          },
        },
      },
    };

    mockFetch.mockResolvedValueOnce({
      status: 200,
      json: vi.fn().mockResolvedValue(mockResponse),
    });

    const result = await fetchLastPageForCharacters();

    expect(result).toBe(1);
  });

  it('should throw an error with the HTTP status and response text on a non-200 status', async () => {
    mockFetch.mockResolvedValueOnce({
      status: 500,
      text: vi.fn().mockResolvedValue('Internal Server Error'),
    });

    await expect(fetchLastPageForCharacters()).rejects.toThrow('HTTP 500\nInternal Server Error');
  });

  it('should rethrow the error on a network failure', async () => {
    mockFetch.mockRejectedValueOnce(new Error('Network error'));

    await expect(fetchLastPageForCharacters()).rejects.toThrow('Network error');
  });

  it('should correctly return a large number of pages', async () => {
    const mockResponse: fetchLastPageForCharactersDto = {
      data: {
        characters: {
          info: {
            pages: 9999,
          },
        },
      },
    };

    mockFetch.mockResolvedValueOnce({
      status: 200,
      json: vi.fn().mockResolvedValue(mockResponse),
    });

    const result = await fetchLastPageForCharacters();

    expect(result).toBe(9999);
  });
});
