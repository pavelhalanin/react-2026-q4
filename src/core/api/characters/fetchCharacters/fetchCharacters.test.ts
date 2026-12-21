import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchCharacters } from './fetchCharacters';
import { getGraphqlCharacters } from './getGraphqlCharacters';
import type { fetchCharactersDto } from './fetchCharacters.dto';

vi.mock('./getGraphqlCharacters', () => ({
  getGraphqlCharacters: vi.fn(),
}));

const mockedGetGraphqlCharacters = vi.mocked(getGraphqlCharacters);

const createAbortSignal = () => new AbortController().signal;

const createSuccessResponse = (body: unknown) =>
  ({
    status: 200,
    json: vi.fn().mockResolvedValue(body),
  }) as unknown as Response;

const createErrorResponse = (status: number) =>
  ({
    status,
    json: vi.fn(),
  }) as unknown as Response;

describe('fetchCharacters', () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    fetchMock.mockReset();
    mockedGetGraphqlCharacters.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('calls fetch with correct url, method, headers and body', async () => {
    mockedGetGraphqlCharacters.mockReturnValue('query { characters }');
    fetchMock.mockResolvedValue(createSuccessResponse({ data: { characters: {} } }));

    const signal = createAbortSignal();
    await fetchCharacters(3, 'rick', signal);

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith('https://rickandmortyapi.graphcdn.app/', {
      signal,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query: 'query { characters }' }),
    });
  });

  it('calls getGraphqlCharacters with the given page and search', async () => {
    mockedGetGraphqlCharacters.mockReturnValue('query');
    fetchMock.mockResolvedValue(createSuccessResponse({}));

    await fetchCharacters(7, 'morty', createAbortSignal());

    expect(mockedGetGraphqlCharacters).toHaveBeenCalledWith(7, 'morty');
  });

  it('returns parsed json data on 200 response', async () => {
    const responseBody: fetchCharactersDto = {
      data: {
        characters: {
          info: { count: 1, pages: 1, next: null, prev: null },
          results: [],
        },
      },
    } as fetchCharactersDto;

    mockedGetGraphqlCharacters.mockReturnValue('1');
    fetchMock.mockResolvedValue(createSuccessResponse(responseBody));

    const result = await fetchCharacters(1, '', createAbortSignal());

    expect(result).toEqual(responseBody);
  });

  it('throws error with status code when response is not 200', async () => {
    mockedGetGraphqlCharacters.mockReturnValue('1');
    fetchMock.mockResolvedValue(createErrorResponse(500));

    await expect(fetchCharacters(1, '', createAbortSignal())).rejects.toThrow('500');
  });

  it('throws for various non 200 statuses', async () => {
    mockedGetGraphqlCharacters.mockReturnValue('query');

    for (const status of [400, 401, 403, 404, 500, 502, 503]) {
      fetchMock.mockResolvedValueOnce(createErrorResponse(status));

      await expect(fetchCharacters(1, '', createAbortSignal())).rejects.toThrow(String(status));
    }
  });

  it('propagates abort signal to fetch', async () => {
    const controller = new AbortController();
    mockedGetGraphqlCharacters.mockReturnValue('1');
    fetchMock.mockResolvedValue(createSuccessResponse({}));

    await fetchCharacters(1, '', controller.signal);

    expect(fetchMock).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({ signal: controller.signal }),
    );
  });

  it('propagates network error from fetch', async () => {
    mockedGetGraphqlCharacters.mockReturnValue('1');
    fetchMock.mockRejectedValue(new Error('Network failure'));

    await expect(fetchCharacters(1, '', createAbortSignal())).rejects.toThrow('Network failure');
  });
});
