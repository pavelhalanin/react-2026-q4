import type { Cart } from '@/store/slices/cart/types';
import type { Product, ProductWithCartInfo } from '@/utils/api/products/types';

export const getProductsWithCartInfo = (
  products: Product[],
  cart: Cart[],
): ProductWithCartInfo[] => {
  return products.map((e) => {
    let count = 0;
    for (let i = 0; i < cart.length; i++) {
      if (cart[i].id === e.id) {
        count = cart[i].count;
        break;
      }
    }
    return {
      product: e,
      count,
    };
  });
};
