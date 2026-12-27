import type { Product } from '@/utils/api/products/types';
import type { Cart, CartSliceGet, CartSliceSet } from '@/store/slices/cart/types';
import { countPlus } from '@/utils/cart/count-plus';

export const methodCartPlusCount = (product: Product, get: CartSliceGet, set: CartSliceSet) => {
  const array = get().cart;
  const productId = product.id;
  const updateTime = Date.now();

  const isExists = array.some((e) => e.id === productId);

  const arrayWithElement: Cart[] = isExists
    ? array
    : [
        ...array,
        {
          id: productId,
          count: 0,
          data: product,
          createdAt: updateTime,
          updatedAt: updateTime,
        },
      ];

  const newArray = arrayWithElement.map((e) =>
    e.id === productId
      ? {
          ...e,
          count: countPlus(e.count),
          updatedAt: updateTime,
          data: product,
        }
      : e,
  );

  set((prev) => ({ ...prev, cart: newArray }));
};
