import type { Cart } from '@/store/slices/cart/types';

export const calcCartSum = (cart: Cart[]) => {
  return cart.reduce((accumulator, value) => accumulator + value.count * value.data.price, 0);
};
