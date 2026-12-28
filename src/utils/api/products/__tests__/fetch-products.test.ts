import { describe, it, expect, vi, beforeEach } from 'vitest';

import { apiFetch } from '@/utils/api/api-fetch';
import { fetchProducts } from '@/utils/api/products/fetch-products';
import { FecthUrl, type FetchProductsResponse } from '@/utils/api/products/types';

vi.mock('@/utils/api/api-fetch', () => ({
  apiFetch: vi.fn(),
}));

const mockedApiFetch = vi.mocked(apiFetch);

describe('fetchProducts', () => {
  beforeEach(() => {
    mockedApiFetch.mockReset();
  });

  it('calls apiFetch with the products URL', async () => {
    mockedApiFetch.mockResolvedValue([] as FetchProductsResponse);

    await fetchProducts();

    expect(mockedApiFetch).toHaveBeenCalledTimes(1);
    expect(mockedApiFetch).toHaveBeenCalledWith(FecthUrl.products);
  });

  it('returns data from apiFetch', async () => {
    const response = [] as FetchProductsResponse;
    mockedApiFetch.mockResolvedValue(response);

    await expect(fetchProducts()).resolves.toBe(response);
  });

  it('propagates apiFetch errors', async () => {
    mockedApiFetch.mockRejectedValue(new Error('HTTP 500'));

    await expect(fetchProducts()).rejects.toThrow('HTTP 500');
  });
});
