import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ProductRating } from '@/components/products/product-element/product-rating/product-rating';

describe('ProductRating', () => {
  it('renders rating with two decimals', () => {
    render(<ProductRating rating={4.5} />);

    expect(screen.getByText('4.50')).toBeInTheDocument();
  });

  it('renders integer rating with two decimals', () => {
    render(<ProductRating rating={5} />);

    expect(screen.getByText('5.00')).toBeInTheDocument();
  });

  it('rounds to two decimals', () => {
    render(<ProductRating rating={4.567} />);

    expect(screen.getByText('4.57')).toBeInTheDocument();
  });

  it('renders zero rating', () => {
    render(<ProductRating rating={0} />);

    expect(screen.getByText('0.00')).toBeInTheDocument();
  });

  it('renders a star icon', () => {
    const { container } = render(<ProductRating rating={4.5} />);

    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('coerces string-like numbers via Number()', () => {
    render(<ProductRating rating={'3.2' as unknown as number} />);

    expect(screen.getByText('3.20')).toBeInTheDocument();
  });
});
