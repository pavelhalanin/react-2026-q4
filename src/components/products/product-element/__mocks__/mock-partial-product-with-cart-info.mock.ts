import { mockProduct } from '@/store/slices/products/__mocks__/mock-product.mock';
import type { ProductWithCartInfo } from '@/utils/api/products/types';

export const mockPartialProductWithCartInfo = (
  overrides: Partial<ProductWithCartInfo> = {},
): ProductWithCartInfo => ({
  product: mockProduct(1),
  count: 0,
  ...overrides,
});
