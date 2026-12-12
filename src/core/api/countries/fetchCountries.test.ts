import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchCountries } from './fetchCountries';

const createResponse = (body: string, status = 200): Response =>
  ({
    status,
    ok: status >= 200 && status < 300,
    json: async () => await JSON.parse(body),
  }) as unknown as Response;

describe('fetchCountries', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('returns parsed JSON on 200', async () => {
    const payload = { results: [{ name: 'New York' }] };
    vi.mocked(globalThis.fetch).mockResolvedValueOnce(createResponse(JSON.stringify(payload)));

    const data = await fetchCountries('New York');

    expect(data).toEqual(payload);
  });

  it('throws "HTTP 404" when response is not 200', async () => {
    vi.mocked(globalThis.fetch).mockResolvedValueOnce(createResponse('Not Found', 404));

    await expect(fetchCountries('New York 404')).rejects.toThrow('HTTP 404');
  });

  it('throws "HTTP 500" on server error', async () => {
    vi.mocked(globalThis.fetch).mockResolvedValueOnce(createResponse('Server Error', 500));

    await expect(fetchCountries('New York')).rejects.toThrow('HTTP 500');
  });

  it('propagates network errors from fetch', async () => {
    vi.mocked(globalThis.fetch).mockRejectedValueOnce(new TypeError('Failed to fetch'));

    await expect(fetchCountries('New York')).rejects.toThrow('Failed to fetch');
  });

  it('propagates JSON parse errors', async () => {
    vi.mocked(globalThis.fetch).mockResolvedValueOnce(createResponse('not-json'));

    await expect(fetchCountries('New York')).rejects.toThrow(SyntaxError);
  });
});
