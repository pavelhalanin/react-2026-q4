import type { ProductsSlice } from '@/store/slices/products/types';

export const prouctsAllSelectors = (state: ProductsSlice) => ({
  isLoading: state.products.isLoading,
  error: state.products.error,
  data: state.products.data,
});

export const productsActionsSelector = (state: ProductsSlice) => state.productsActions;
