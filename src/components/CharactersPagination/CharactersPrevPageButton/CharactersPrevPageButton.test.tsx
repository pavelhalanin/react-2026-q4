import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { CharactersPrevPageButton } from './CharactersPrevPageButton';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

vi.mock('../../../core/pagination/getPrevPage', () => ({
  getPrevPage: vi.fn(),
}));

vi.mock('../../../core/pagination/getCurrentPage', () => ({
  getCurrentPage: vi.fn(),
}));

vi.mock('../../../core/pagination/getCharactersHref', () => ({
  getCharactersHref: vi.fn(),
}));

import { getPrevPage } from '../../../core/pagination/getPrevPage';
import { getCurrentPage } from '../../../core/pagination/getCurrentPage';
import { getCharactersHref } from '../../../core/pagination/getCharactersHref';

const renderWithRouter = (ui: React.ReactElement, initialEntries = ['/characters/2']) => {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <Routes>
        <Route path="/characters/:page" element={ui} />
        <Route path="/characters/:page/:details" element={ui} />
      </Routes>
    </MemoryRouter>,
  );
};

describe('CharactersPrevPageButton', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(getCurrentPage).mockReturnValue(2);
    vi.mocked(getPrevPage).mockReturnValue(1);
    vi.mocked(getCharactersHref).mockReturnValue('/characters/1');
  });

  it('renders the Prev button', () => {
    renderWithRouter(<CharactersPrevPageButton />);
    expect(screen.getByRole('button', { name: 'Prev' })).toBeInTheDocument();
  });

  it('keeps the Prev button enabled when a previous page exists', () => {
    renderWithRouter(<CharactersPrevPageButton />);
    expect(screen.getByRole('button', { name: 'Prev' })).not.toBeDisabled();
  });

  it('disables the Prev button on the first page', () => {
    vi.mocked(getCurrentPage).mockReturnValue(1);
    renderWithRouter(<CharactersPrevPageButton />);
    expect(screen.getByRole('button', { name: 'Prev' })).toBeDisabled();
  });

  it('navigates to the previous page on click', () => {
    renderWithRouter(<CharactersPrevPageButton />);
    fireEvent.click(screen.getByRole('button', { name: 'Prev' }));
    expect(mockNavigate).toHaveBeenCalledWith('/characters/1');
  });

  it('passes the details param as a number to getCharactersHref', () => {
    renderWithRouter(<CharactersPrevPageButton />, ['/characters/2/42']);
    fireEvent.click(screen.getByRole('button', { name: 'Prev' }));
    expect(getCharactersHref).toHaveBeenCalledWith(1, 42);
  });
});
