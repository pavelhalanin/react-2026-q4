import { create } from 'zustand';

import { createProductsSlice } from '@/store/slices/products/slice';
import type { ProductsSlice } from '@/store/slices/products/types';

export const useProductsStore = create<ProductsSlice>()((...a) => ({
  ...createProductsSlice(...a),
}));
