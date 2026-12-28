import { describe, expect, it } from 'vitest';

import { mockCartItem } from '@/store/slices/cart/__mocks__/mock-cart-item.mock';
import { mockCartState } from '@/store/slices/cart/__mocks__/mock-cart-state.mock';
import { methodCartPlusCount } from '@/store/slices/cart/actions/method-cart-plus-count';
import type { CartSliceSet } from '@/store/slices/cart/types';
import { mockProduct } from '@/store/slices/products/__mocks__/mock-product.mock';

describe('methodCartPlusCount', () => {
  it('increments count for matching product', () => {
    const item = mockCartItem(1);
    let state = mockCartState([{ ...item, count: 3 }]);
    const set: CartSliceSet = (updater) => {
      state = updater(state);
    };

    methodCartPlusCount(mockProduct(1), () => state, set);

    expect(state.cart[0].count).toBe(4);
  });

  it('adds product to cart when not present', () => {
    const cart = [mockCartItem(1)];
    let state = mockCartState(cart);
    const set: CartSliceSet = (updater) => {
      state = updater(state);
    };

    methodCartPlusCount(mockProduct(2), () => state, set);

    expect(state.cart).toHaveLength(2);
    expect(state.cart[1].id).toBe(2);
    expect(state.cart[1].count).toBe(1);
    expect(state.cart[1].data).toEqual(mockProduct(2));
  });

  it('adds product to empty cart', () => {
    let state = mockCartState([]);
    const set: CartSliceSet = (updater) => {
      state = updater(state);
    };

    methodCartPlusCount(mockProduct(1), () => state, set);

    expect(state.cart).toHaveLength(1);
    expect(state.cart[0].id).toBe(1);
    expect(state.cart[0].count).toBe(1);
  });
});
