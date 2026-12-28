import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { ProductElements } from '@/components/products/product-elements/product-elements';
import { mockProduct } from '@/store/slices/products/__mocks__/mock-product.mock';
import { useProductsStore } from '@/store/slices/products/use-products-store';

vi.mock('@/components/products/product-element/product-element', () => ({
  ProductElement: ({ data }: { data: { product: { id: number }; count: number } }) => (
    <div data-testid={`product-${data.product.id}`} data-count={data.count} />
  ),
}));

describe('ProductElements', () => {
  it('renders empty container when no products', () => {
    useProductsStore.setState({
      products: {
        isLoading: false,
        error: null,
        data: [],
      },
    });

    render(<ProductElements />);

    expect(screen.queryByTestId(/^product-/u)).not.toBeInTheDocument();
  });

  it('renders one ProductElement per product', () => {
    useProductsStore.setState({
      products: {
        isLoading: false,
        error: null,
        data: [mockProduct(1), mockProduct(2), mockProduct(3)],
      },
    });

    render(<ProductElements />);

    expect(screen.getByTestId('product-1')).toBeInTheDocument();
    expect(screen.getByTestId('product-2')).toBeInTheDocument();
    expect(screen.getByTestId('product-3')).toBeInTheDocument();
  });
});
