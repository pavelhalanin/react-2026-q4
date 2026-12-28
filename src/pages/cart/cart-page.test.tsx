import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { CartPage } from '@/pages/cart/cart-page';

describe('CartPage', () => {
  it('renders page content', () => {
    render(<CartPage />);

    expect(screen.getByText('cart page')).toBeInTheDocument();
  });
});
