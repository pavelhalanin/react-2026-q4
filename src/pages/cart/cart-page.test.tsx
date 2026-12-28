import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';

import { CartPage } from '@/pages/cart/cart-page';
import { mockCartItem } from '@/store/slices/cart/__mocks__/mock-cart-item.mock';
import { useCartStore } from '@/store/slices/cart/use-cart-store';

describe('CartPage', () => {
  beforeEach(() => {
    localStorage.clear();
    useCartStore.setState({ cart: [] });
  });

  it('renders table headers with an empty cart', () => {
    render(<CartPage />);

    expect(screen.getByRole('columnheader', { name: '#' })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: 'Name' })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: 'Price' })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: 'Count' })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: 'Sum' })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: 'Remove' })).toBeInTheDocument();

    expect(screen.queryAllByRole('row')).toHaveLength(1);
  });

  it('renders a cart item with count and sum', () => {
    useCartStore.setState({ cart: [{ ...mockCartItem(1), count: 2 }] });

    render(<CartPage />);

    const row = screen.getByRole('row', { name: /test-title/u });
    expect(row).toHaveTextContent('10');
    expect(row).toHaveTextContent('2');
    expect(row).toHaveTextContent('20.00');
  });

  it('increases count with the + button', async () => {
    useCartStore.setState({ cart: [{ ...mockCartItem(1), count: 2 }] });
    const user = userEvent.setup();

    render(<CartPage />);

    await user.click(screen.getByRole('button', { name: '+' }));

    expect(useCartStore.getState().cart[0].count).toBe(3);
    expect(screen.getByRole('row', { name: /test-title/u })).toHaveTextContent('30.00');
  });

  it('decreases count with the - button', async () => {
    useCartStore.setState({ cart: [{ ...mockCartItem(1), count: 2 }] });
    const user = userEvent.setup();

    render(<CartPage />);

    await user.click(screen.getByRole('button', { name: '-' }));

    expect(useCartStore.getState().cart[0].count).toBe(1);
    expect(screen.getByRole('row', { name: /test-title/u })).toHaveTextContent('10.00');
  });

  it('removes a cart item with the Remove button', async () => {
    useCartStore.setState({ cart: [{ ...mockCartItem(1), count: 2 }] });
    const user = userEvent.setup();

    render(<CartPage />);

    await user.click(screen.getByRole('button', { name: 'Remove' }));

    expect(useCartStore.getState().cart).toHaveLength(0);
    expect(screen.queryAllByRole('row')).toHaveLength(1);
  });
});
