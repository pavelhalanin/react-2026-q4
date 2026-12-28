import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ProductPrice } from '@/components/products/product-element/product-price/product-price';

describe('ProductPrice', () => {
  it('renders price with two decimals and dollar sign', () => {
    render(<ProductPrice cost={10} />);

    expect(screen.getByText('$10.00')).toBeInTheDocument();
  });

  it('renders fractional price rounded to two decimals', () => {
    render(<ProductPrice cost={10.5} />);

    expect(screen.getByText('$10.50')).toBeInTheDocument();
  });
});
