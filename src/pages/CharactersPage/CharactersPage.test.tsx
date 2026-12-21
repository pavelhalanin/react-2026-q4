import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { CharactersPage } from './CharactersPage';
import { useCharactersState } from '../../state/characters/useCharactersState';
import { fetchCharacters } from '../../core/api/characters/fetchCharacters/fetchCharacters';
import { getCurrentPage } from '../../core/pagination/getCurrentPage';
import { getCharactersHref } from '../../core/pagination/getCharactersHref';
import { useSearch } from '../../hook/useSearch/useSearch';
import type { FetchCharacterResponseDto } from '../../core/api/characters/Character.dto';

vi.mock('../../state/characters/useCharactersState', () => ({
  useCharactersState: vi.fn(),
}));

vi.mock('../../core/api/characters/fetchCharacters/fetchCharacters', () => ({
  fetchCharacters: vi.fn(),
}));

vi.mock('../../core/pagination/getCurrentPage', () => ({
  getCurrentPage: vi.fn(),
}));

vi.mock('../../core/pagination/getCharactersHref', () => ({
  getCharactersHref: vi.fn(),
}));

vi.mock('../../hook/useSearch/useSearch', () => ({
  useSearch: vi.fn(),
}));

vi.mock('../../components/CharacterPageContent/CharacterPageContent', () => ({
  CharacterPageContent: ({ lastPage }: { lastPage: number }) => (
    <div data-testid="page-content" data-last-page={lastPage} />
  ),
}));

const mockedUseCharactersState = vi.mocked(useCharactersState);
const mockedFetchCharacters = vi.mocked(fetchCharacters);
const mockedGetCurrentPage = vi.mocked(getCurrentPage);
const mockedGetCharactersHref = vi.mocked(getCharactersHref);
const mockedUseSearch = vi.mocked(useSearch);

const patchCharacters = vi.fn();
const setSearch = vi.fn();

const mockUseSearch = (search = '') => {
  mockedUseSearch.mockReturnValue({ search, setSearch });
};

const createFetchResponse = (pages = 1): FetchCharacterResponseDto =>
  ({
    data: {
      characters: {
        info: { count: 1, pages, next: null, prev: null },
        results: [],
      },
    },
  }) as FetchCharacterResponseDto;

const renderWithRouter = (initialEntries: string[] = ['/characters/1']) =>
  render(
    <MemoryRouter initialEntries={initialEntries}>
      <Routes>
        <Route path="/characters/:page" element={<CharactersPage />} />
        <Route path="/characters/:page/:details" element={<CharactersPage />} />
      </Routes>
    </MemoryRouter>,
  );

describe('CharactersPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockedUseCharactersState.mockReturnValue({ patchCharacters } as never);
    mockedGetCurrentPage.mockImplementation((p) => {
      const n = Number(p);
      return Number.isInteger(n) && n > 0 ? n : 1;
    });
    mockedGetCharactersHref.mockImplementation((params) => {
      const detailsPart = params.details === undefined ? '' : `/${params.details}`;
      const searchPart = params.search ? `?search=${params.search}` : '';
      return `/characters/${params.page ?? 1}${detailsPart}${searchPart}`;
    });
    mockedFetchCharacters.mockResolvedValue(createFetchResponse());
    mockUseSearch('');
  });

  it('calls fetchCharacters with page, empty search and AbortSignal on mount', async () => {
    renderWithRouter(['/characters/3']);

    await waitFor(() => expect(mockedFetchCharacters).toHaveBeenCalled());

    const [page, search, signal] = mockedFetchCharacters.mock.calls[0];
    expect(page).toBe(3);
    expect(search).toBe('');
    expect(signal).toBeInstanceOf(AbortSignal);
  });

  it('calls fetchCharacters with search from useSearch', async () => {
    mockUseSearch('rick');

    renderWithRouter(['/characters/1']);

    await waitFor(() => expect(mockedFetchCharacters).toHaveBeenCalled());

    const [page, search] = mockedFetchCharacters.mock.calls[0];
    expect(page).toBe(1);
    expect(search).toBe('rick');
  });

  it('patches state with loading and then data on successful fetch', async () => {
    const response = createFetchResponse(5);
    mockedFetchCharacters.mockResolvedValue(response);

    renderWithRouter(['/characters/1']);

    await waitFor(() =>
      expect(patchCharacters).toHaveBeenCalledWith({
        error: null,
        isLoading: false,
        currentPage: 1,
        data: response,
      }),
    );
    expect(patchCharacters).toHaveBeenCalledWith(
      expect.objectContaining({ isLoading: true, currentPage: 1, error: null }),
    );
  });

  it('patches state with error on failed fetch', async () => {
    mockedFetchCharacters.mockRejectedValue(new Error('test fetch error'));

    renderWithRouter(['/characters/1']);

    await waitFor(() =>
      expect(patchCharacters).toHaveBeenCalledWith(
        expect.objectContaining({
          error: 'Error: test fetch error',
          isLoading: false,
          currentPage: 1,
        }),
      ),
    );
  });

  it('does not patch error on AbortError', async () => {
    mockedFetchCharacters.mockRejectedValue(new DOMException('Aborted', 'AbortError'));

    renderWithRouter(['/characters/1']);

    await waitFor(() => expect(mockedFetchCharacters).toHaveBeenCalled());

    expect(patchCharacters).not.toHaveBeenCalledWith(
      expect.objectContaining({ error: expect.anything() }),
    );
  });

  it('aborts the fetch on unmount', async () => {
    const { unmount } = renderWithRouter(['/characters/1']);
    await waitFor(() => expect(mockedFetchCharacters).toHaveBeenCalled());

    const signal = mockedFetchCharacters.mock.calls[0][2];
    expect(signal.aborted).toBe(false);

    unmount();
    expect(signal.aborted).toBe(true);
  });

  it('redirects preserving details param', () => {
    mockedGetCurrentPage.mockReturnValue(1);
    mockedGetCharactersHref.mockReturnValue('/characters/1/42');

    renderWithRouter(['/characters/-100/42']);

    expect(mockedGetCharactersHref).toHaveBeenCalledWith({
      page: 1,
      details: 42,
      search: '',
    });
  });

  it('redirects with search param', () => {
    mockUseSearch('rick');
    mockedGetCurrentPage.mockReturnValue(1);
    mockedGetCharactersHref.mockReturnValue('/characters/1?search=rick');

    renderWithRouter(['/characters/-100']);

    expect(mockedGetCharactersHref).toHaveBeenCalledWith({
      page: 1,
      details: NaN,
      search: 'rick',
    });
  });

  it('renders CharacterPageContent with lastPage from response', async () => {
    mockedFetchCharacters.mockResolvedValue(createFetchResponse(7));

    renderWithRouter(['/characters/1']);

    await waitFor(() =>
      expect(screen.getByTestId('page-content')).toHaveAttribute('data-last-page', '7'),
    );
  });

  it('renders CharacterPageContent with default lastPage 1 before fetch resolves', () => {
    mockedFetchCharacters.mockReturnValue(new Promise(() => {}));

    renderWithRouter(['/characters/1']);

    expect(screen.getByTestId('page-content')).toHaveAttribute('data-last-page', '1');
  });
});
