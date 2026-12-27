import { create } from 'zustand';
import type { CartSlice } from '@/store/slices/cart/types';
import { createCartSlice } from '@/store/slices/cart/slice';

export const useCartStore = create<CartSlice>()((...a) => ({
  ...createCartSlice(...a),
}));
