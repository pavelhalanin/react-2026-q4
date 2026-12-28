import { render, screen } from '@testing-library/react';

import { mockCart } from '@/components/products/product-statistics/__mocks__/mock-cart.mock';
import { ProductStatistics } from '@/components/products/product-statistics/product-statistics';
import { mockCartItem } from '@/utils/cart/__mocks__/mock-cart-item.mock';

vi.mock('@/store/slices/cart/hook', () => ({
  useCart: vi.fn(),
}));

describe('ProductStatistics', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render 0 items and $0.00 for an empty cart', () => {
    mockCart([]);

    render(<ProductStatistics />);

    expect(screen.getByText('Count items: 0')).toBeInTheDocument();
    expect(screen.getByText('Cost: $0.00')).toBeInTheDocument();
  });

  it('should render the total count and cost for multiple items', () => {
    mockCart([
      mockCartItem({ id: 1, count: 2, price: 100.6 }),
      mockCartItem({ id: 2, count: 3, price: 50.25 }),
      mockCartItem({ id: 3, count: 1, price: 200.25 }),
    ]);

    render(<ProductStatistics />);

    expect(screen.getByText('Count items: 6')).toBeInTheDocument();
    expect(screen.getByText('Cost: $552.20')).toBeInTheDocument();
  });
});
