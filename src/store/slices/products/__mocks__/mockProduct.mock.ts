import type { Product } from '@/utils/api/products/types';

export const mockProduct: Product = {
  id: 1,
  title: 'test-title',
  price: 10,
  description: 'test-description',
  category: 'test-category',
  image: 'test-image',
  rating: { rate: 5, count: 1 },
};
