import { mockCartItem } from '@/utils/cart/__mocks__/mock-cart-item.mock';
import { calcCartSum } from '@/utils/cart/calc-cart-sum';

describe('calcCartSum', () => {
  it('should return 0 for an empty cart', () => {
    expect(calcCartSum([])).toBe(0);
  });

  it('should return the total price for a single item', () => {
    const cart = [mockCartItem({ id: 1, count: 3, price: 100.25 })];
    expect(calcCartSum(cart)).toBe(300.75);
  });

  it('should sum the total price of multiple items', () => {
    const cart = [
      mockCartItem({ id: 1, count: 2, price: 100.6 }),
      mockCartItem({ id: 2, count: 3, price: 50.25 }),
      mockCartItem({ id: 3, count: 1, price: 200.25 }),
    ];

    expect(calcCartSum(cart)).toBe(552.2);
  });
});
