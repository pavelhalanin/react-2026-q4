import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { mockPartialProductWithCartInfo } from '@/components/products/product-element/__mocks__/mock-partial-product-with-cart-info.mock';
import { ProductElement } from '@/components/products/product-element/product-element';
import { mockProduct } from '@/store/slices/products/__mocks__/mock-product.mock';
import type { ProductWithCartInfo } from '@/utils/api/products/types';

vi.mock('@/components/products/product-element/product-counter/product-counter', () => ({
  ProductCounter: ({ data }: { data: ProductWithCartInfo }) => (
    <div data-testid="product-counter" data-count={data.count} />
  ),
}));

vi.mock('@/components/products/product-element/product-price/product-price', () => ({
  ProductPrice: ({ cost }: { cost: number }) => <div data-testid="product-price">{cost}</div>,
}));

vi.mock('@/components/products/product-element/product-rating/product-rating', () => ({
  ProductRating: ({ rating }: { rating: number }) => (
    <div data-testid="product-rating">{rating}</div>
  ),
}));

describe('ProductElement', () => {
  it('renders product title', () => {
    const data = mockPartialProductWithCartInfo();
    render(<ProductElement data={data} />);

    expect(screen.getByText(data.product.title)).toBeInTheDocument();
  });

  it('renders ProductCounter with the same data', () => {
    const data = mockPartialProductWithCartInfo({ count: 3 });
    render(<ProductElement data={data} />);

    const counter = screen.getByTestId('product-counter');
    expect(counter).toHaveAttribute('data-count', '3');
  });

  it('renders ProductRating with product rating rate', () => {
    const product = { ...mockProduct(1), rating: { rate: 4.5, count: 10 } };
    render(<ProductElement data={{ product, count: 0 }} />);

    expect(screen.getByTestId('product-rating')).toHaveTextContent('4.5');
  });

  it('renders ProductPrice with product price', () => {
    const product = { ...mockProduct(1), price: 19.99 };
    render(<ProductElement data={{ product, count: 0 }} />);

    expect(screen.getByTestId('product-price')).toHaveTextContent('19.99');
  });
});
