import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchCharacter } from './fetchCharacter';
import { getGraphqlCharacter } from './getGraphqlCharacter';

vi.mock('./getGraphqlCharacter', () => ({
  getGraphqlCharacter: vi.fn(),
}));

const mockedGetGraphqlCharacter = vi.mocked(getGraphqlCharacter);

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

describe('fetchCharacter', () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    fetchMock.mockReset();
    mockedGetGraphqlCharacter.mockReset();
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('calls getGraphqlCharacter with the given id', async () => {
    mockedGetGraphqlCharacter.mockReturnValue('query');
    fetchMock.mockResolvedValue(createSuccessResponse({}));

    await fetchCharacter(7, createAbortSignal());

    expect(mockedGetGraphqlCharacter).toHaveBeenCalledWith(7);
  });

  it('throws error with status code when response is not 200', async () => {
    mockedGetGraphqlCharacter.mockReturnValue('1');
    fetchMock.mockResolvedValue(createErrorResponse(500));

    await expect(fetchCharacter(1, createAbortSignal())).rejects.toThrow('500');
  });

  it('propagates abort signal to fetch', async () => {
    const controller = new AbortController();
    mockedGetGraphqlCharacter.mockReturnValue('1');
    fetchMock.mockResolvedValue(createSuccessResponse({}));

    await fetchCharacter(1, controller.signal);

    expect(fetchMock).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({ signal: controller.signal }),
    );
  });

  it('propagates network error from fetch', async () => {
    mockedGetGraphqlCharacter.mockReturnValue('1');
    fetchMock.mockRejectedValue(new Error('Network failure'));

    await expect(fetchCharacter(1, createAbortSignal())).rejects.toThrow('Network failure');
  });
});
