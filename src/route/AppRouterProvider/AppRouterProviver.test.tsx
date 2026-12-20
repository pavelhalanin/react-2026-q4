import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import AppRouterProvider from './AppRouterProvider';

const { mockRouter } = vi.hoisted(() => ({ mockRouter: { routes: [] } }));

vi.mock('../router/router', () => ({
  router: mockRouter,
}));

vi.mock('../../state/characters/useCharactersState', () => ({
  CharactersStateProvider: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="characters-state-provider">{children}</div>
  ),
}));

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    RouterProvider: ({ router }: { router: unknown }) => (
      <div data-testid="router-provider" data-router={String(router === mockRouter)} />
    ),
  };
});

describe('AppRouterProvider', () => {
  it('renders CharactersStateProvider', () => {
    render(<AppRouterProvider />);
    expect(screen.getByTestId('characters-state-provider')).toBeInTheDocument();
  });

  it('renders RouterProvider inside CharactersStateProvider', () => {
    render(<AppRouterProvider />);
    const stateProvider = screen.getByTestId('characters-state-provider');
    const routerProvider = screen.getByTestId('router-provider');

    expect(stateProvider).toContainElement(routerProvider);
  });

  it('passes the router instance to RouterProvider', () => {
    render(<AppRouterProvider />);
    expect(screen.getByTestId('router-provider')).toHaveAttribute('data-router', 'true');
  });
});
