import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import RootOutletLayout from './RootOutletLayout';

vi.mock('../../../components/Header/Header', () => ({
  Header: () => <div data-testid="header" />,
}));

const renderWithRouter = (ui: React.ReactElement) => {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <Routes>
        <Route path="/" element={ui}>
          <Route index element={<div data-testid="child-route" />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
};

describe('RootOutletLayout', () => {
  it('renders the Header', () => {
    renderWithRouter(<RootOutletLayout />);
    expect(screen.getByTestId('header')).toBeInTheDocument();
  });

  it('renders the Outlet content', () => {
    renderWithRouter(<RootOutletLayout />);
    expect(screen.getByTestId('child-route')).toBeInTheDocument();
  });

  it('renders Header and Outlet content together', () => {
    renderWithRouter(<RootOutletLayout />);
    expect(screen.getByTestId('header')).toBeInTheDocument();
    expect(screen.getByTestId('child-route')).toBeInTheDocument();
  });
});
