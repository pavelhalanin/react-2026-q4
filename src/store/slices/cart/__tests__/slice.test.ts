import { describe, expect, it } from 'vitest';

import { mockCartItem } from '@/store/slices/cart/__mocks__/mock-cart-item.mock';
import { mockCartStore } from '@/store/slices/cart/__mocks__/mock-cart-store.mock';
import { mockProduct } from '@/store/slices/products/__mocks__/mock-product.mock';

describe('createCartSlice', () => {
  it('initial state', () => {
    const store = mockCartStore();

    expect(store.getState().cart).toEqual([]);
    expect(store.getState().cartActions).toBeDefined();
  });

  it('minusCount delegates to methodCartMinusCount', () => {
    const store = mockCartStore();
    const item = { ...mockCartItem(1), count: 3 };
    store.setState({ cart: [item] });

    store.getState().cartActions.minusCount(mockProduct(1));

    expect(store.getState().cart[0].count).toBe(2);
  });

  it('plusCount delegates to methodCartPlusCount', () => {
    const store = mockCartStore();
    store.setState({ cart: [mockCartItem(1)] });

    store.getState().cartActions.plusCount(mockProduct(2));

    expect(store.getState().cart).toHaveLength(2);
    expect(store.getState().cart[1].id).toBe(2);
  });

  it('removeItem delegates to methodCartRemoveItem', () => {
    const store = mockCartStore();
    store.setState({ cart: [mockCartItem(1), mockCartItem(2)] });

    store.getState().cartActions.removeItem(1);

    expect(store.getState().cart).toEqual([mockCartItem(2)]);
  });
});
