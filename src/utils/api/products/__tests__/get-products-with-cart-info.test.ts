import { describe, expect, it } from 'vitest';

import { mockCartItem } from '@/store/slices/cart/__mocks__/mock-cart-item.mock';
import { mockProduct } from '@/store/slices/products/__mocks__/mock-product.mock';
import { getProductsWithCartInfo } from '@/utils/api/products/get-products-with-cart-info';

describe('getProductsWithCartInfo', () => {
  it('returns count 0 when cart is empty', () => {
    const products = [mockProduct(1), mockProduct(2)];

    const result = getProductsWithCartInfo(products, []);

    expect(result).toEqual([
      { product: mockProduct(1), count: 0 },
      { product: mockProduct(2), count: 0 },
    ]);
  });

  it('returns matching count for product in cart', () => {
    const products = [mockProduct(1), mockProduct(2)];
    const cart = [{ ...mockCartItem(1), count: 5 }];

    const result = getProductsWithCartInfo(products, cart);

    expect(result).toEqual([
      { product: mockProduct(1), count: 5 },
      { product: mockProduct(2), count: 0 },
    ]);
  });
});
