import { createCartSlice } from '@/store/slices/cart/slice';
import type { CartSlice } from '@/store/slices/cart/types';
import { create } from 'zustand';

export const mockCartStore = () =>
  create<CartSlice>()((...a) => ({
    ...createCartSlice(...a),
  }));
