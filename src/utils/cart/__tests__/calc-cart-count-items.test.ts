import { mockCartItem } from '@/utils/cart/__mocks__/mock-cart-item.mock';
import { calcCartCountItems } from '@/utils/cart/calc-cart-count-items';

describe('calcCartCountItems', () => {
  it('should return 0 for an empty cart', () => {
    expect(calcCartCountItems([])).toBe(0);
  });

  it('should sum the count of multiple products', () => {
    const cart = [
      mockCartItem({ id: 1, count: 2, price: 10.5 }),
      mockCartItem({ id: 2, count: 5, price: 10.5 }),
      mockCartItem({ id: 3, count: 1, price: 10.5 }),
    ];
    expect(calcCartCountItems(cart)).toBe(8);
  });
});
