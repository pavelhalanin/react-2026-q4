import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';

import { useProductsAll, useProductsActions } from '@/store/slices/products/hook';
import { useProductsStore } from '@/store/slices/products/use-products-store';

describe('products hooks', () => {
  beforeEach(() => {
    useProductsStore.setState({
      products: { isLoading: false, error: null, data: [] },
    });
  });

  it('useProductsAll returns products fields', () => {
    const { result } = renderHook(() => useProductsAll());

    expect(result.current).toEqual({
      isLoading: false,
      error: null,
      data: [],
    });
  });

  it('useProductsAll reacts to store changes', () => {
    const { result } = renderHook(() => useProductsAll());

    act(() => {
      useProductsStore.getState().productsActions.setFetchStart();
    });

    expect(result.current.isLoading).toBe(true);
  });

  it('useProductsActions exposes all actions', () => {
    const { result } = renderHook(() => useProductsActions());
    const keys = Object.keys(result.current);

    expect(keys).toHaveLength(4);
    expect(keys).toEqual(
      expect.arrayContaining(['fetchProducts', 'setFetchEnd', 'setFetchError', 'setFetchStart']),
    );

    for (const fn of Object.values(result.current)) {
      expect(typeof fn).toBe('function');
    }
  });
});
