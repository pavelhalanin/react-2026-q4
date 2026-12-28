import type { Cart } from '@/store/slices/cart/types';
import { mockProduct } from '@/store/slices/products/__mocks__/mock-product.mock';

export const mockCartItem = (id: number): Cart => ({
  id,
  count: 1,
  createdAt: 1,
  updatedAt: 1,
  data: mockProduct(id),
});
