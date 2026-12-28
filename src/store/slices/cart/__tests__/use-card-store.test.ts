import { describe, expect, it } from 'vitest';

import { useCartStore } from '@/store/slices/cart/use-cart-store';

describe('useCartStore', () => {
  it('initializes cart state and actions', () => {
    const state = useCartStore.getState();

    expect(state.cart).toEqual([]);
    expect(typeof state.cartActions.minusCount).toBe('function');
    expect(typeof state.cartActions.plusCount).toBe('function');
    expect(typeof state.cartActions.removeItem).toBe('function');
  });
});
