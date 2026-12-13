import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchTemperature } from './fetchTemperature';
import type { TemperatureTypeDto } from './temperature.dto';

const createResponse = (body: string, status = 200): Response =>
  ({
    status,
    ok: status >= 200 && status < 300,
    json: async () => await JSON.parse(body),
  }) as unknown as Response;

describe('fetchTemperature', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('returns parsed JSON on 200', async () => {
    const payload = { current: { temperature_2m: 20 } };
    vi.mocked(globalThis.fetch).mockResolvedValueOnce(createResponse(JSON.stringify(payload)));

    const data = await fetchTemperature(1, 2, 'celsius' as TemperatureTypeDto);

    expect(data).toEqual(payload);
  });

  it('builds URL with latitude, longitude and temperature unit', async () => {
    const payload = { current: { temperature_2m: 68 } };
    vi.mocked(globalThis.fetch).mockResolvedValueOnce(createResponse(JSON.stringify(payload)));

    await fetchTemperature(1, 2, 'fahrenheit' as TemperatureTypeDto);

    const fetchMock = vi.mocked(globalThis.fetch);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.open-meteo.com/v1/forecast?' +
        'latitude=1&longitude=2&current=temperature_2m&temperature_unit=fahrenheit',
    );
  });

  it('encodes query parameters', async () => {
    const payload = { current: { temperature_2m: 20 } };
    vi.mocked(globalThis.fetch).mockResolvedValueOnce(createResponse(JSON.stringify(payload)));

    await fetchTemperature(1, 2, 'celsius' as TemperatureTypeDto);

    const fetchMock = vi.mocked(globalThis.fetch);
    const calledUrl = fetchMock.mock.calls[0][0] as string;
    expect(calledUrl).toContain(`latitude=${encodeURIComponent(1)}`);
    expect(calledUrl).toContain(`longitude=${encodeURIComponent(2)}`);
    expect(calledUrl).toContain(`temperature_unit=${encodeURIComponent('celsius')}`);
  });

  it('throws "HTTP 404" when response is not 200', async () => {
    vi.mocked(globalThis.fetch).mockResolvedValueOnce(createResponse('Not Found', 404));

    await expect(fetchTemperature(1, 2, 'celsius' as TemperatureTypeDto)).rejects.toThrow(
      'HTTP 404',
    );
  });

  it('throws "HTTP 500" on server error', async () => {
    vi.mocked(globalThis.fetch).mockResolvedValueOnce(createResponse('Server Error', 500));

    await expect(fetchTemperature(1, 2, 'celsius' as TemperatureTypeDto)).rejects.toThrow(
      'HTTP 500',
    );
  });

  it('propagates network errors from fetch', async () => {
    vi.mocked(globalThis.fetch).mockRejectedValueOnce(new TypeError('Failed to fetch'));

    await expect(fetchTemperature(1, 2, 'celsius' as TemperatureTypeDto)).rejects.toThrow(
      'Failed to fetch',
    );
  });

  it('propagates JSON parse errors', async () => {
    vi.mocked(globalThis.fetch).mockResolvedValueOnce(createResponse('not-json'));

    await expect(fetchTemperature(1, 2, 'celsius' as TemperatureTypeDto)).rejects.toThrow(
      SyntaxError,
    );
  });
});
