import type { CartSliceGet, CartSliceSet } from '@/store/slices/cart/types';

export const methodCartRemoveItem = (productId: number, get: CartSliceGet, set: CartSliceSet) => {
  const filtredArray = get().cart.filter((e) => e.id !== productId);

  set((prev) => ({ ...prev, cart: filtredArray }));
};
