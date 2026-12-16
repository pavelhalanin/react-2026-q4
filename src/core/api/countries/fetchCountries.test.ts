import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchCountries } from './fetchCountries';

describe('fetchCountries', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns parsed JSON when status is 200', async () => {
    const payload = { results: [{ name: 'Belarus' }] };
    const json = vi.fn().mockResolvedValue(payload);

    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ status: 200, json }));

    const controller = new AbortController();
    const result = await fetchCountries('Belarus', controller.signal);

    expect(result).toEqual(payload);
    expect(json).toHaveBeenCalledTimes(1);
  });

  it('encodes search into the name query parameter', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      status: 200,
      json: vi.fn().mockResolvedValue({}),
    });
    vi.stubGlobal('fetch', fetchMock);

    const controller = new AbortController();
    await fetchCountries('New York & Co', controller.signal);

    expect(fetchMock).toHaveBeenCalledWith(
      'https://geocoding-api.open-meteo.com/v1/search?name=New%20York%20%26%20Co',
      { signal: controller.signal },
    );
  });

  it('passes signal to fetch', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      status: 200,
      json: vi.fn().mockResolvedValue({}),
    });
    vi.stubGlobal('fetch', fetchMock);

    const controller = new AbortController();
    await fetchCountries('Belarus', controller.signal);

    const options = fetchMock.mock.calls[0][1] as RequestInit;
    expect(options.signal).toBe(controller.signal);
  });

  it('throws an HTTP error when status is not 200', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        status: 500,
        json: vi.fn(),
      }),
    );

    const controller = new AbortController();

    await expect(fetchCountries('Belarus', controller.signal)).rejects.toThrow('HTTP 500');
  });

  it('does not call response.json when status is not 200', async () => {
    const json = vi.fn();
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ status: 404, json }));

    const controller = new AbortController();
    await expect(fetchCountries('Belarus', controller.signal)).rejects.toThrow('HTTP 404');
    expect(json).not.toHaveBeenCalled();
  });

  it('rethrows fetch error (e.g. AbortError)', async () => {
    const abortError = new DOMException('Aborted', 'AbortError');
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(abortError));

    const controller = new AbortController();
    controller.abort();

    await expect(fetchCountries('Belarus', controller.signal)).rejects.toBe(abortError);
  });
});
