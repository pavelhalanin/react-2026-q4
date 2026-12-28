import type { mockProduct } from '@/store/slices/products/__mocks__/mock-product.mock';
import { useProductsStore } from '@/store/slices/products/use-products-store';

export const mockSetProductsState = (
  overrides: Partial<{
    isLoading: boolean;
    error: string | null;
    data: ReturnType<typeof mockProduct>[];
  }>,
) => {
  useProductsStore.setState({
    products: {
      isLoading: false,
      error: null,
      data: [],
      ...overrides,
    },
  });
};
