import { type StateCreator } from 'zustand';
import { devtools } from 'zustand/middleware';

import type { ProductsSlice, ProductsState } from '@/store/slices/products/types';
import { fetchProducts } from '@/utils/api/products/fetch-products';
import type { Product } from '@/utils/api/products/types';

const initialState: ProductsState = {
  products: {
    isLoading: false,
    error: null,
    data: [],
  },
};

export const createProductsSlice: StateCreator<
  ProductsSlice,
  [],
  [['zustand/devtools', never]],
  ProductsSlice
> = devtools(
  (set, get) => ({
    ...initialState,
    productsActions: {
      setFetchStart: () => {
        set((prev) => ({
          ...prev,
          products: {
            ...prev.products,
            error: null,
            isLoading: true,
          },
        }));
      },
      setFetchEnd: (products: Product[]) => {
        set((prev) => ({
          ...prev,
          products: {
            ...prev.products,
            error: null,
            isLoading: false,
            data: products,
          },
        }));
      },
      setFetchError: (error: string) => {
        set((prev) => ({
          ...prev,
          products: {
            ...prev.products,
            error,
            isLoading: false,
          },
        }));
      },
      fetchProducts: async () => {
        try {
          get().productsActions.setFetchStart();
          const products = await fetchProducts();
          get().productsActions.setFetchEnd(products);
        } catch (exception) {
          get().productsActions.setFetchError(String(exception));
        }
      },
    },
  }),
  { name: 'ProductsStore' },
);
