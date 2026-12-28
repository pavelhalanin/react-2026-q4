import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';

import { mockCartItem } from '@/store/slices/cart/__mocks__/mock-cart-item.mock';
import { useCart, useCartActions } from '@/store/slices/cart/hook';
import { useCartStore } from '@/store/slices/cart/use-cart-store';

describe('cart hooks', () => {
  beforeEach(() => {
    useCartStore.setState({ cart: [] });
  });

  it('useCart returns cart from store', () => {
    const { result } = renderHook(() => useCart());

    expect(result.current).toEqual({ cart: [] });
  });

  it('useCartActions actions mutate the store', () => {
    useCartStore.setState({
      cart: [mockCartItem(1), mockCartItem(2)],
    });
    const { result } = renderHook(() => useCartActions());

    act(() => {
      result.current.removeItem(1);
    });

    expect(useCartStore.getState().cart).toEqual([mockCartItem(2)]);
  });
});
