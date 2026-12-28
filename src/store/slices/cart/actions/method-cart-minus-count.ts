import type { CartSliceGet, CartSliceSet } from '@/store/slices/cart/types';
import type { Product } from '@/utils/api/products/types';
import { countMinus } from '@/utils/cart/count-minus';

export const methodCartMinusCount = (product: Product, get: CartSliceGet, set: CartSliceSet) => {
  const array = get().cart;
  const productId = product.id;
  if (!array.some((e) => e.id === productId)) return;

  const newArray = array.map((e) =>
    e.id === productId
      ? {
          ...e,
          count: countMinus(e.count),
          updatedAt: Date.now(),
          data: product,
        }
      : e,
  );
  set((prev) => ({ ...prev, cart: newArray }));
};
