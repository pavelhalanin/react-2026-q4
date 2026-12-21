import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { useSearch } from './useSearch';
import { getCharactersHref } from '../../core/pagination/getCharactersHref';

vi.mock('../../core/pagination/getCharactersHref', () => ({
  getCharactersHref: vi.fn(),
}));

const mockedGetCharactersHref = vi.mocked(getCharactersHref);

const TestConsumer = () => {
  const { search, setSearch } = useSearch();

  return (
    <div>
      <span data-testid="search">{search}</span>
      <button data-testid="set-rick" onClick={() => setSearch('rick')}>
        set rick
      </button>
      <button data-testid="set-empty" onClick={() => setSearch('')}>
        set empty
      </button>
    </div>
  );
};

const renderWithRouter = (initialEntries: string[] = ['/characters/1']) =>
  render(
    <MemoryRouter initialEntries={initialEntries}>
      <Routes>
        <Route path="/characters/:page" element={<TestConsumer />} />
        <Route path="/characters/:page/:details" element={<TestConsumer />} />
      </Routes>
    </MemoryRouter>,
  );

describe('useSearch', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockedGetCharactersHref.mockImplementation((params) => {
      const detailsPart = params.details === undefined ? '' : `/${params.details}`;
      const searchPart = params.search ? `?search=${params.search}` : '';
      return `/characters/${params.page ?? 1}${detailsPart}${searchPart}`;
    });
  });

  it('returns empty search when query param is absent', () => {
    renderWithRouter(['/characters/1']);

    expect(screen.getByTestId('search')).toHaveTextContent('');
  });

  it('returns search value from query param', () => {
    renderWithRouter(['/characters/1?search=rick']);

    expect(screen.getByTestId('search')).toHaveTextContent('rick');
  });

  it('calls getCharactersHref with page 1, details and search on setSearch', async () => {
    const user = userEvent.setup();
    renderWithRouter(['/characters/5']);

    await user.click(screen.getByTestId('set-rick'));

    expect(mockedGetCharactersHref).toHaveBeenCalledWith({
      page: 1,
      details: NaN,
      search: 'rick',
    });
  });

  it('passes details as number when details param is present', async () => {
    const user = userEvent.setup();
    renderWithRouter(['/characters/5/42']);

    await user.click(screen.getByTestId('set-rick'));

    expect(mockedGetCharactersHref).toHaveBeenCalledWith({
      page: 1,
      details: 42,
      search: 'rick',
    });
  });

  it('passes empty search when setSearch is called with empty string', async () => {
    const user = userEvent.setup();
    renderWithRouter(['/characters/1?search=rick']);

    await user.click(screen.getByTestId('set-empty'));

    expect(mockedGetCharactersHref).toHaveBeenCalledWith({
      page: 1,
      details: NaN,
      search: '',
    });
  });

  it('navigates to href returned by getCharactersHref', async () => {
    const user = userEvent.setup();
    mockedGetCharactersHref.mockReturnValue('/characters/1?search=rick');

    renderWithRouter(['/characters/5']);

    await user.click(screen.getByTestId('set-rick'));

    expect(mockedGetCharactersHref).toHaveBeenCalledTimes(1);
    // После навигации search должен обновиться
    expect(screen.getByTestId('search')).toHaveTextContent('rick');
  });

  it('always resets page to 1 on setSearch regardless of current page', async () => {
    const user = userEvent.setup();
    renderWithRouter(['/characters/99/7']);

    await user.click(screen.getByTestId('set-rick'));

    expect(mockedGetCharactersHref).toHaveBeenCalledWith({
      page: 1,
      details: 7,
      search: 'rick',
    });
  });
});
