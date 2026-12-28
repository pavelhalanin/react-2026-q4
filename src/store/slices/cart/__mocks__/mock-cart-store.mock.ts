import { create } from 'zustand';

import { createCartSlice } from '@/store/slices/cart/slice';
import type { CartSlice } from '@/store/slices/cart/types';

export const mockCartStore = () =>
  create<CartSlice>()((...a) => ({
    ...createCartSlice(...a),
  }));
