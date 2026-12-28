import { describe, expect, it } from 'vitest';

import { useProductsStore } from '@/store/slices/products/use-products-store';

describe('useProductsStore', () => {
  it('initializes products state and actions', () => {
    const state = useProductsStore.getState();

    expect(state.products).toEqual({
      isLoading: false,
      error: null,
      data: [],
    });
    expect(state.productsActions).toBeDefined();
    expect(typeof state.productsActions.setFetchStart).toBe('function');
    expect(typeof state.productsActions.setFetchEnd).toBe('function');
    expect(typeof state.productsActions.setFetchError).toBe('function');
    expect(typeof state.productsActions.fetchProducts).toBe('function');
  });

  it('actions update the store', () => {
    useProductsStore.getState().productsActions.setFetchStart();
    expect(useProductsStore.getState().products.isLoading).toBe(true);

    useProductsStore.getState().productsActions.setFetchEnd([]);
    expect(useProductsStore.getState().products.isLoading).toBe(false);
  });
});
