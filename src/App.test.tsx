import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { App } from './App';
import type { ReactNode } from 'react';

vi.mock('./components/Search/Search', () => ({
  Search: (): ReactNode => <div data-testid="search">Search</div>,
}));

vi.mock('./components/ErrorBoundary/ErrorBoundary', () => ({
  default: ({ children }: { children: ReactNode }): ReactNode => (
    <div data-testid="error-boundary">{children}</div>
  ),
}));

describe('App', () => {
  it('renders the Search component', () => {
    render(<App />);

    expect(screen.getByTestId('search')).toBeInTheDocument();
  });
});
