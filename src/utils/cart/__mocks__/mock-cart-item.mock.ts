import type { Cart } from '@/store/slices/cart/types';

interface mockCartItemProps {
  id: number;
  count: number;
  price: number;
}

export const mockCartItem = (props: mockCartItemProps): Cart => {
  const { id, count, price } = props;
  const now = Date.now();

  return {
    id,
    count,
    createdAt: now,
    updatedAt: now,
    data: {
      id,
      title: 'test-title',
      price,
      description: 'test-description',
      category: 'test-category',
      image: 'test-image',
      rating: { rate: 4.5, count: 10 },
    },
  };
};
