import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { CartPage } from '@/pages/cart/cart-page';

describe('CartPage', () => {
  it('renders page content', () => {
    render(<CartPage />);

    expect(screen.getByText('cart page')).toBeInTheDocument();
  });
});
