import type { Cart, CartSlice } from '@/store/slices/cart/types';

export const mockCartState = (cart: Cart[]): CartSlice => ({
  cart,
  cartActions: {
    minusCount: () => {},
    plusCount: () => {},
    removeItem: () => {},
  },
});
