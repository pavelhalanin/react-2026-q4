import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { CharactersPrevPageButton } from './CharactersPrevPageButton';
import { getPrevPage } from '../../../core/pagination/getPrevPage';
import { getCurrentPage } from '../../../core/pagination/getCurrentPage';
import { getCharactersHref } from '../../../core/pagination/getCharactersHref';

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

const mockedGetPrevPage = vi.mocked(getPrevPage);
const mockedGetCurrentPage = vi.mocked(getCurrentPage);
const mockedGetCharactersHref = vi.mocked(getCharactersHref);

const renderWithRouter = (ui: React.ReactElement, initialEntries: string[] = ['/characters/2']) =>
  render(
    <MemoryRouter initialEntries={initialEntries}>
      <Routes>
        <Route path="/characters/:page" element={ui} />
        <Route path="/characters/:page/:details" element={ui} />
      </Routes>
    </MemoryRouter>,
  );

describe('CharactersPrevPageButton', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockedGetCurrentPage.mockReturnValue(2);
    mockedGetPrevPage.mockReturnValue(1);
    mockedGetCharactersHref.mockReturnValue('/characters/1');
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
    mockedGetCurrentPage.mockReturnValue(1);

    renderWithRouter(<CharactersPrevPageButton />);

    expect(screen.getByRole('button', { name: 'Prev' })).toBeDisabled();
  });

  it('navigates to the previous page on click', async () => {
    const user = userEvent.setup();
    renderWithRouter(<CharactersPrevPageButton />);

    await user.click(screen.getByRole('button', { name: 'Prev' }));

    expect(mockNavigate).toHaveBeenCalledWith('/characters/1');
  });

  it('passes page, details and search as an object to getCharactersHref', async () => {
    const user = userEvent.setup();
    renderWithRouter(<CharactersPrevPageButton />, ['/characters/2/42']);

    await user.click(screen.getByRole('button', { name: 'Prev' }));

    expect(mockedGetCharactersHref).toHaveBeenCalledWith({
      page: 1,
      details: 42,
      search: '',
    });
  });

  it('passes NaN details and empty search when details param is absent', async () => {
    const user = userEvent.setup();
    renderWithRouter(<CharactersPrevPageButton />, ['/characters/2']);

    await user.click(screen.getByRole('button', { name: 'Prev' }));

    const call = mockedGetCharactersHref.mock.calls[0][0];
    expect(call.page).toBe(1);
    expect(Number.isNaN(call.details)).toBe(true);
    expect(call.search).toBe('');
  });

  it('passes search query param to getCharactersHref', async () => {
    const user = userEvent.setup();
    renderWithRouter(<CharactersPrevPageButton />, ['/characters/2?search=rick']);

    await user.click(screen.getByRole('button', { name: 'Prev' }));

    expect(mockedGetCharactersHref).toHaveBeenCalledWith({
      page: 1,
      details: NaN,
      search: 'rick',
    });
  });

  it('calls getPrevPage with the current page', () => {
    renderWithRouter(<CharactersPrevPageButton />, ['/characters/2']);

    expect(mockedGetPrevPage).toHaveBeenCalledWith(2);
  });
});
