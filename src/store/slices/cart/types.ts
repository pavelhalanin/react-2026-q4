import type { Product } from '@/utils/api/products/types';

export interface Cart {
  id: number;
  count: number;
  createdAt: number;
  updatedAt: number;
  data: Product;
}

export interface CartState {
  cart: Cart[];
}

export interface CartActions {
  minusCount: (product: Product) => void;
  plusCount: (product: Product) => void;
  removeItem: (productId: number) => void;
}

export interface CartSlice extends CartState {
  cartActions: CartActions;
}

export type CartSliceGet = () => CartSlice;

export type CartSliceSet = (partial: (prev: CartSlice) => CartSlice) => void;
