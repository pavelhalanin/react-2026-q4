import type { Product } from '@/utils/api/products/types';

export interface ProductsState {
  products: {
    error: string | null;
    isLoading: boolean;
    data: Product[];
  };
}

export interface ProductsActions {
  setFetchStart: () => void;
  setFetchEnd: (products: Product[]) => void;
  setFetchError: (error: string) => void;
  fetchProducts: () => Promise<void>;
}

export interface ProductsSlice extends ProductsState {
  productsActions: ProductsActions;
}
