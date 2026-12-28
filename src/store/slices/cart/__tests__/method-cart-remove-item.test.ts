import { describe, expect, it } from 'vitest';

import { mockCartItem } from '@/store/slices/cart/__mocks__/mock-cart-item.mock';
import { mockCartState } from '@/store/slices/cart/__mocks__/mock-cart-state.mock';
import { methodCartRemoveItem } from '@/store/slices/cart/actions/method-cart-remove-item';
import type { CartSliceSet } from '@/store/slices/cart/types';

describe('methodCartRemoveItem', () => {
  it('removes item by id', () => {
    let state = mockCartState([mockCartItem(1), mockCartItem(2), mockCartItem(3)]);
    const set: CartSliceSet = (updater) => {
      state = updater(state);
    };

    methodCartRemoveItem(2, () => state, set);

    expect(state.cart).toEqual([mockCartItem(1), mockCartItem(3)]);
  });

  it('keeps cart unchanged when id is not found', () => {
    const cart = [mockCartItem(1), mockCartItem(2)];
    let state = mockCartState(cart);
    const set: CartSliceSet = (updater) => {
      state = updater(state);
    };

    methodCartRemoveItem(999, () => state, set);

    expect(state.cart).toEqual(cart);
  });
});
