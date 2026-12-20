import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { CharactersNextPageButton } from './CharactersNextPageButton';

const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

vi.mock('../../../core/pagination/getCurrentPage', () => ({
  getCurrentPage: vi.fn(),
}));

vi.mock('../../../core/pagination/getCharactersHref', () => ({
  getCharactersHref: vi.fn(),
}));

vi.mock('../../../core/pagination/getNextPage', () => ({
  getNextPage: vi.fn(),
}));

import { getCurrentPage } from '../../../core/pagination/getCurrentPage';
import { getCharactersHref } from '../../../core/pagination/getCharactersHref';
import { getNextPage } from '../../../core/pagination/getNextPage';

const renderWithRouter = (ui: React.ReactElement, initialEntries = ['/characters/1']) => {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <Routes>
        <Route path="/characters/:page" element={ui} />
        <Route path="/characters/:page/:details" element={ui} />
      </Routes>
    </MemoryRouter>,
  );
};

describe('CharactersNextPageButton', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(getCurrentPage).mockReturnValue(1);
    vi.mocked(getNextPage).mockReturnValue(2);
    vi.mocked(getCharactersHref).mockReturnValue('/characters/2');
  });

  it('renders nothing when lastPage is not an integer', () => {
    const { container } = renderWithRouter(<CharactersNextPageButton lastPage={1.5} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('renders nothing when lastPage is less than 1', () => {
    const { container } = renderWithRouter(<CharactersNextPageButton lastPage={0} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('renders the Next button', () => {
    renderWithRouter(<CharactersNextPageButton lastPage={5} />);
    expect(screen.getByRole('button', { name: 'Next' })).toBeInTheDocument();
  });

  it('keeps the Next button enabled when a next page exists', () => {
    renderWithRouter(<CharactersNextPageButton lastPage={5} />);
    expect(screen.getByRole('button', { name: 'Next' })).not.toBeDisabled();
  });

  it('disables the Next button on the last page', () => {
    vi.mocked(getCurrentPage).mockReturnValue(5);
    renderWithRouter(<CharactersNextPageButton lastPage={5} />);
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
  });

  it('navigates to the next page on click', () => {
    renderWithRouter(<CharactersNextPageButton lastPage={5} />);
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(mockNavigate).toHaveBeenCalledWith('/characters/2');
  });
});
