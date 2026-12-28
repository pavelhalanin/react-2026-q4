import { type StateCreator } from 'zustand';
import { devtools } from 'zustand/middleware';

import { methodCartMinusCount } from '@/store/slices/cart/actions/method-cart-minus-count';
import { methodCartPlusCount } from '@/store/slices/cart/actions/method-cart-plus-count';
import { methodCartRemoveItem } from '@/store/slices/cart/actions/method-cart-remove-item';
import type { CartSlice, CartState } from '@/store/slices/cart/types';

const initialState: CartState = {
  cart: [],
};

export const createCartSlice: StateCreator<
  CartSlice,
  [],
  [['zustand/devtools', never]],
  CartSlice
> = devtools(
  (set, get) => ({
    ...initialState,
    cartActions: {
      minusCount: (product) => methodCartMinusCount(product, get, set),
      plusCount: (product) => methodCartPlusCount(product, get, set),
      removeItem: (productId) => methodCartRemoveItem(productId, get, set),
    },
  }),
  { name: 'CartStore' },
);
