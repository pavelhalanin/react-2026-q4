import { create } from 'zustand';
import type { CartSlice } from '@/store/slices/cart/types';
import { createCartSlice } from '@/store/slices/cart/slice';
import { persist } from 'zustand/middleware';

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
