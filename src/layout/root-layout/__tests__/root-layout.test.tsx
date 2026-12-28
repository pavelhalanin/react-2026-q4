import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import { mockRenderLayout } from '@/layout/root-layout/__mocks__/mock-render-layout.mock';

vi.mock('@/components/header/header', () => ({
  Header: () => <header data-testid="header" />,
}));

vi.mock('@/components/products/product-statistics/product-statistics', () => ({
  ProductStatistics: () => <div data-testid="product-statistics" />,
}));

describe('RootLayout', () => {
  it('renders Header', () => {
    mockRenderLayout();

    expect(screen.getByTestId('header')).toBeInTheDocument();
  });

  it('renders Outlet content', () => {
    mockRenderLayout();

    expect(screen.getByTestId('child')).toBeInTheDocument();
  });

  it('renders footer with ProductStatistics on /products route', () => {
    mockRenderLayout({ initialEntries: ['/products'] });

    expect(screen.getByTestId('product-statistics')).toBeInTheDocument();
  });
});
