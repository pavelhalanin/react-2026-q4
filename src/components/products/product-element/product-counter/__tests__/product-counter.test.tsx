import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { mockProductWithCartInfo } from '@/components/products/product-element/product-counter/__mocks__/mock-product-with-cart-info.mock';
import { ProductCounter } from '@/components/products/product-element/product-counter/product-counter';

const mockMinusCount = vi.fn();
const mockPlusCount = vi.fn();
const mockRemoveItem = vi.fn();

vi.mock('@/store/slices/cart/hook', () => ({
  useCartActions: () => ({
    minusCount: mockMinusCount,
    plusCount: mockPlusCount,
    removeItem: mockRemoveItem,
  }),
}));

describe('ProductCounter', () => {
  beforeEach(() => {
    mockMinusCount.mockReset();
    mockPlusCount.mockReset();
    mockRemoveItem.mockReset();
  });

  it('renders Add button and no Remove button', () => {
    render(<ProductCounter data={mockProductWithCartInfo(0)} />);

    expect(screen.getByRole('button', { name: 'Add' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Remove' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '-' })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '+' })).not.toBeInTheDocument();
  });

  it('calls plusCount with product on Add click', async () => {
    const data = mockProductWithCartInfo(0);
    const user = userEvent.setup();
    render(<ProductCounter data={data} />);

    await user.click(screen.getByRole('button', { name: 'Add' }));

    expect(mockPlusCount).toHaveBeenCalledTimes(1);
    expect(mockPlusCount).toHaveBeenCalledWith(data.product);
  });

  it('renders Remove button, minus button, plus button and count', () => {
    render(<ProductCounter data={mockProductWithCartInfo(3)} />);

    expect(screen.getByRole('button', { name: 'Remove' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '-' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '+' })).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('calls minusCount with product on minus click', async () => {
    const data = mockProductWithCartInfo(3);
    const user = userEvent.setup();
    render(<ProductCounter data={data} />);

    await user.click(screen.getByRole('button', { name: '-' }));

    expect(mockMinusCount).toHaveBeenCalledTimes(1);
    expect(mockMinusCount).toHaveBeenCalledWith(data.product);
  });

  it('calls plusCount with product on plus click', async () => {
    const data = mockProductWithCartInfo(3);
    const user = userEvent.setup();
    render(<ProductCounter data={data} />);

    await user.click(screen.getByRole('button', { name: '+' }));

    expect(mockPlusCount).toHaveBeenCalledTimes(1);
    expect(mockPlusCount).toHaveBeenCalledWith(data.product);
  });

  it('calls removeItem with product id when count is 1', async () => {
    const data = mockProductWithCartInfo(1, 7);
    const user = userEvent.setup();
    render(<ProductCounter data={data} />);

    await user.click(screen.getByRole('button', { name: 'Remove' }));

    expect(mockRemoveItem).toHaveBeenCalledWith(7);
  });
});
