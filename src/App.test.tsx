import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { App } from './App';

vi.mock('./route/AppRouterProvider/AppRouterProvider', () => ({
  default: () => <div data-testid="app-router-provider" />,
}));

describe('App', () => {
  it('renders AppRouterProvider', () => {
    render(<App />);
    expect(screen.getByTestId('app-router-provider')).toBeInTheDocument();
  });
});
