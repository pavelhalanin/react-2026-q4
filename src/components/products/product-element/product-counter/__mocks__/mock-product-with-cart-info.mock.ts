import { mockProduct } from '@/store/slices/products/__mocks__/mock-product.mock';
import type { ProductWithCartInfo } from '@/utils/api/products/types';

export const mockProductWithCartInfo = (count: number, id = 1): ProductWithCartInfo => ({
  product: mockProduct(id),
  count,
});
