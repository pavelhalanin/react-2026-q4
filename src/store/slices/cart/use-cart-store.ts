import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { createCartSlice } from '@/store/slices/cart/slice';
import type { CartSlice } from '@/store/slices/cart/types';

export const useCartStore = create<CartSlice>()(
  persist(
    (...a) => ({
      ...createCartSlice(...a),
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({ cart: state.cart }),
    },
  ),
);
