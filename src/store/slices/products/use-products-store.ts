import { create } from 'zustand';
import type { ProductsSlice } from '@/store/slices/products/types';
import { createProductsSlice } from '@/store/slices/products/slice';

export const useProductsStore = create<ProductsSlice>()((...a) => ({
  ...createProductsSlice(...a),
}));
