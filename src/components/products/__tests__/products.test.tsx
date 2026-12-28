import { render, screen } from '@testing-library/react';
import type { PropsWithChildren } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { mockSetProductsState } from '@/components/products/__mocks__/mock-set-products-state.mock';
import { Products } from '@/components/products/products';
import { mockProduct } from '@/store/slices/products/__mocks__/mock-product.mock';

vi.mock('@/components/products/product-elements/product-elements', () => ({
  ProductElements: () => <div data-testid="product-elements" />,
}));

vi.mock('@/components/alert/danger-alert/danger-alert', () => ({
  DangerAlert: ({ children }: PropsWithChildren) => (
    <div data-testid="danger-alert">{children}</div>
  ),
}));

vi.mock('@/components/alert/info-alert/info-alert', () => ({
  InfoAlert: ({ children }: PropsWithChildren) => <div data-testid="info-alert">{children}</div>,
}));

describe('Products', () => {
  it('renders DangerAlert with error message when error is set', () => {
    mockSetProductsState({ error: 'Something went wrong' });

    render(<Products />);

    const alert = screen.getByTestId('danger-alert');
    expect(alert).toBeInTheDocument();
    expect(alert).toHaveTextContent('Something went wrong');
  });

  it('renders InfoAlert with Loading when isLoading is true', () => {
    mockSetProductsState({ isLoading: true });

    render(<Products />);

    const alert = screen.getByTestId('info-alert');
    expect(alert).toBeInTheDocument();
    expect(alert).toHaveTextContent('Loading');
  });

  it('renders InfoAlert with empty message when data is empty', () => {
    mockSetProductsState({ data: [] });

    render(<Products />);

    const alert = screen.getByTestId('info-alert');
    expect(alert).toBeInTheDocument();
    expect(alert).toHaveTextContent('Epmty products array');
  });

  it('renders ProductElements when data has products', () => {
    mockSetProductsState({ data: [mockProduct(1), mockProduct(2)] });

    render(<Products />);

    expect(screen.getByTestId('product-elements')).toBeInTheDocument();
  });
});
