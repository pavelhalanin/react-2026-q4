import { useShallow } from 'zustand/shallow';

import { productsActionsSelector, prouctsAllSelectors } from '@/store/slices/products/selectors';
import type { ProductsSlice } from '@/store/slices/products/types';
import { useProductsStore } from '@/store/slices/products/use-products-store';

export const useProductsAll = (): {
  isLoading: ProductsSlice['products']['isLoading'];
  error: ProductsSlice['products']['error'];
  data: ProductsSlice['products']['data'];
} => useProductsStore(useShallow(prouctsAllSelectors));

export const useProductsActions = (): ProductsSlice['productsActions'] =>
  useProductsStore(productsActionsSelector);
