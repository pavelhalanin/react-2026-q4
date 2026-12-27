import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ProductsPage } from '@/pages/products/products-page';

describe('ProductsPage', () => {
  it('renders page content', () => {
    render(<ProductsPage />);

    expect(screen.getByText('products page')).toBeInTheDocument();
  });
});
