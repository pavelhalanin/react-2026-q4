import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ProductsPage } from '@/pages/products/products-page';

vi.mock('@/components/products/products', () => ({
  Products: () => <div data-testid="products" />,
}));

const mockFetchProducts = vi.fn();

vi.mock('@/store/slices/products/hook', () => ({
  useProductsActions: () => ({
    fetchProducts: mockFetchProducts,
  }),
}));

describe('ProductsPage', () => {
  beforeEach(() => {
    mockFetchProducts.mockReset();
  });

  it('renders Products component', () => {
    render(<ProductsPage />);

    expect(screen.getByTestId('products')).toBeInTheDocument();
  });

  it('calls fetchProducts on mount', () => {
    render(<ProductsPage />);

    expect(mockFetchProducts).toHaveBeenCalledTimes(1);
  });
});
