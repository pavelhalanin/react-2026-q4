import type { CartSlice } from '@/store/slices/cart/types';

export const cartSelector = (state: CartSlice) => ({
  cart: state.cart,
});

export const cartActionsSelector = (state: CartSlice) => state.cartActions;
