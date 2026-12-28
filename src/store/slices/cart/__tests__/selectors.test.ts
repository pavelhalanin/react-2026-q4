import { describe, expect, it } from 'vitest';

import { mockCartItem } from '@/store/slices/cart/__mocks__/mock-cart-item.mock';
import { mockCartState } from '@/store/slices/cart/__mocks__/mock-cart-state.mock';
import { cartSelector, cartActionsSelector } from '@/store/slices/cart/selectors';

describe('cart selectors', () => {
  it('cartSelector returns cart from state', () => {
    const state = mockCartState([mockCartItem(1), mockCartItem(2)]);

    expect(cartSelector(state)).toEqual({ cart: state.cart });
  });

  it('cartSelector returns empty cart when state has no items', () => {
    const state = mockCartState([]);

    expect(cartSelector(state)).toEqual({ cart: [] });
  });

  it('cartActionsSelector returns actions object', () => {
    const state = mockCartState([]);

    expect(cartActionsSelector(state)).toBe(state.cartActions);
  });
});
