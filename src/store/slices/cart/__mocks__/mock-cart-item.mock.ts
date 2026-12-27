import { mockProduct } from '@/store/slices/products/__mocks__/mock-product.mock';
import type { Cart } from '@/store/slices/cart/types';

export const mockCartItem = (id: number): Cart => ({
  id,
  count: 1,
  createdAt: 1,
  updatedAt: 1,
  data: mockProduct(id),
});
