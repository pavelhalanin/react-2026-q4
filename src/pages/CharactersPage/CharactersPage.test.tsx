import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { CharactersPage } from './CharactersPage';

vi.mock('../../core/pagination/getCurrentPage', () => ({
  getCurrentPage: vi.fn(),
}));

vi.mock('../../core/pagination/getCharactersHref', () => ({
  getCharactersHref: vi.fn(),
}));

vi.mock('../../components/CharactersPagination/CharactersPagination', () => ({
  CharactersPagination: () => <div data-testid="characters-pagination" />,
}));

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    Navigate: ({ to, replace }: { to: string; replace?: boolean }) => (
      <div data-testid="navigate" data-to={to} data-replace={String(replace)} />
    ),
  };
});

import { getCurrentPage } from '../../core/pagination/getCurrentPage';
import { getCharactersHref } from '../../core/pagination/getCharactersHref';

const renderWithRouter = (initialEntry: string) => {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/characters/:page" element={<CharactersPage />}>
          <Route path="/characters/:page/:details" element={<div data-testid="outlet-child" />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
};

describe('CharactersPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(getCurrentPage).mockReturnValue(1);
    vi.mocked(getCharactersHref).mockReturnValue('/characters/1');
  });

  it('renders the page and details params', () => {
    renderWithRouter('/characters/1');
    expect(screen.getByText('page=(1) details=()')).toBeInTheDocument();
  });

  it('renders the details param when present', () => {
    renderWithRouter('/characters/1/42');
    expect(screen.getByText('page=(1) details=(42)')).toBeInTheDocument();
  });

  it('renders CharactersPagination', () => {
    renderWithRouter('/characters/1');
    expect(screen.getByTestId('characters-pagination')).toBeInTheDocument();
  });

  it('renders the Outlet child when details is present', () => {
    renderWithRouter('/characters/1/42');
    expect(screen.getByTestId('outlet-child')).toBeInTheDocument();
  });

  it('passes details as a number to getCharactersHref on redirect', () => {
    vi.mocked(getCurrentPage).mockReturnValue(1);
    vi.mocked(getCharactersHref).mockReturnValue('/characters/1/42');

    renderWithRouter('/characters/-100/42');

    expect(getCharactersHref).toHaveBeenCalledWith(1, 42);
  });
});
