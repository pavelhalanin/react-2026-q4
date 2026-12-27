import type { Product } from '@/utils/api/products/types';

export const mockProduct = (productId: number): Product => {
  const product: Product = {
    id: productId,
    title: 'test-title',
    price: 10,
    description: 'test-description',
    category: 'test-category',
    image: 'test-image',
    rating: { rate: 5, count: 1 },
  };
  return product;
};
