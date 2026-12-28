import { describe, expect, it, vi } from 'vitest';

import { mockCartItem } from '@/store/slices/cart/__mocks__/mock-cart-item.mock';
import { mockCartState } from '@/store/slices/cart/__mocks__/mock-cart-state.mock';
import { methodCartMinusCount } from '@/store/slices/cart/actions/method-cart-minus-count';
import type { CartSliceSet } from '@/store/slices/cart/types';
import { mockProduct } from '@/store/slices/products/__mocks__/mock-product.mock';

describe('methodCartMinusCount', () => {
  it('decrements count for matching product', () => {
    const item = mockCartItem(1);
    let state = mockCartState([{ ...item, count: 3 }]);
    const set: CartSliceSet = (updater) => {
      state = updater(state);
    };

    methodCartMinusCount(mockProduct(1), () => state, set);

    expect(state.cart[0].count).toBe(2);
  });

  it('clamps count at 1 when countMinus would go below 1', () => {
    const item = mockCartItem(1);
    let state = mockCartState([{ ...item, count: 1 }]);
    const set: CartSliceSet = (updater) => {
      state = updater(state);
    };

    methodCartMinusCount(mockProduct(1), () => state, set);

    expect(state.cart[0].count).toBe(1);
  });

  it('does nothing when product is not in cart', () => {
    const cart = [mockCartItem(1), mockCartItem(2)];
    let state = mockCartState(cart);
    const set = vi.fn<CartSliceSet>();

    methodCartMinusCount(mockProduct(999), () => state, set);

    expect(set).not.toHaveBeenCalled();
    expect(state.cart).toEqual(cart);
  });

  it('updates only the matching item', () => {
    const first = { ...mockCartItem(1), count: 3 };
    const second = { ...mockCartItem(2), count: 5 };
    let state = mockCartState([first, second]);
    const set: CartSliceSet = (updater) => {
      state = updater(state);
    };

    methodCartMinusCount(mockProduct(1), () => state, set);

    expect(state.cart[0].count).toBe(2);
    expect(state.cart[1].count).toBe(5);
  });
});
