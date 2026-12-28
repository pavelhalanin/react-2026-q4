import type { Cart } from '@/store/slices/cart/types';

export const calcCartCountItems = (cart: Cart[]) => {
  return cart.reduce((accumulator, value) => accumulator + value.count, 0);
};
