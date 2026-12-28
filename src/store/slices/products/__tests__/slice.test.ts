import { beforeEach, describe, expect, it, vi } from 'vitest';

import { mockFetchProducts } from '@/store/slices/products/__mocks__/mock-fetch-products.mock';
import { mockProduct } from '@/store/slices/products/__mocks__/mock-product.mock';
import { mockProductsStore } from '@/store/slices/products/__mocks__/mock-products-store.mock';

vi.mock('@/utils/api/products/fetch-products', () => ({
  fetchProducts: vi.fn(),
}));

describe('products slice', () => {
  beforeEach(() => {
    mockFetchProducts.mockReset();
  });

  it('initial state', () => {
    const store = mockProductsStore();
    expect(store.getState().products).toEqual({
      isLoading: false,
      error: null,
      data: [],
    });
  });

  it('setFetchStart sets isLoading and clears error', () => {
    const store = mockProductsStore();
    store.setState((s) => ({
      ...s,
      products: { ...s.products, error: 'old error' },
    }));

    store.getState().productsActions.setFetchStart();

    expect(store.getState().products).toEqual({
      isLoading: true,
      error: null,
      data: [],
    });
  });

  it('setFetchEnd sets data and resets flags', () => {
    const store = mockProductsStore();
    store.getState().productsActions.setFetchStart();
    store.getState().productsActions.setFetchEnd([mockProduct(1)]);

    expect(store.getState().products).toEqual({
      isLoading: false,
      error: null,
      data: [mockProduct(1)],
    });
  });

  it('setFetchError sets error and stops loading', () => {
    const store = mockProductsStore();
    store.getState().productsActions.setFetchStart();
    store.getState().productsActions.setFetchError('boom');

    expect(store.getState().products).toEqual({
      isLoading: false,
      error: 'boom',
      data: [],
    });
  });

  it('fetchProducts success: start -> end', async () => {
    mockFetchProducts.mockResolvedValueOnce([mockProduct(1)]);
    const store = mockProductsStore();

    await store.getState().productsActions.fetchProducts();

    expect(mockFetchProducts).toHaveBeenCalledTimes(1);
    expect(store.getState().products).toEqual({
      isLoading: false,
      error: null,
      data: [mockProduct(1)],
    });
  });

  it('fetchProducts error: sets error message', async () => {
    mockFetchProducts.mockRejectedValueOnce(new Error('network'));
    const store = mockProductsStore();

    await store.getState().productsActions.fetchProducts();

    expect(store.getState().products).toEqual({
      isLoading: false,
      error: 'Error: network',
      data: [],
    });
  });
});
