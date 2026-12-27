import type { ProductsSlice } from '@/store/slices/products/types';

export const makeProductState = (
  overrides: Partial<ProductsSlice['products']> = {},
): ProductsSlice => ({
  products: {
    isLoading: false,
    error: null,
    data: [],
    ...overrides,
  },
  productsActions: {
    setFetchStart: () => {},
    setFetchEnd: () => {},
    setFetchError: () => {},
    fetchProducts: async () => {},
  },
});
