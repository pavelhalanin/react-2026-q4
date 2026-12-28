import { screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';

import { mockRenderAppAt } from '@/__mocks__/mock-render-app-at.mock';

vi.mock('./layout/root-layout/root-layout', async () => {
  const { Outlet } = await import('react-router-dom');
  return {
    RootLayout: () => (
      <div data-testid="root-layout">
        <Outlet />
      </div>
    ),
  };
});

vi.mock('./pages/about/about-page', () => ({
  AboutPage: () => <div data-testid="about-page" />,
}));

vi.mock('./pages/products/products-page', () => ({
  ProductsPage: () => <div data-testid="products-page" />,
}));

vi.mock('./pages/cart/cart-page', () => ({
  CartPage: () => <div data-testid="cart-page" />,
}));

vi.mock('./pages/not-found/not-found-page', () => ({
  NotFoundPage: () => <div data-testid="not-found-page" />,
}));

describe('App', () => {
  it('redirects from "/" to "/products"', () => {
    mockRenderAppAt('#/');

    expect(screen.getByTestId('products-page')).toBeInTheDocument();
  });

  it('renders AboutPage on "/about"', () => {
    mockRenderAppAt('#/about');

    expect(screen.getByTestId('about-page')).toBeInTheDocument();
  });

  it('renders ProductsPage on "/products"', () => {
    mockRenderAppAt('#/products');

    expect(screen.getByTestId('products-page')).toBeInTheDocument();
  });

  it('renders CartPage on "/cart"', () => {
    mockRenderAppAt('#/cart');

    expect(screen.getByTestId('cart-page')).toBeInTheDocument();
  });

  it('renders NotFoundPage on unknown route', () => {
    mockRenderAppAt('#/unknown');

    expect(screen.getByTestId('not-found-page')).toBeInTheDocument();
  });
});
