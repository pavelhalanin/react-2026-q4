import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { CharactersPage } from './CharactersPage';
import { useCharactersState } from '../../state/characters/useCharactersState';
import { fetchCharacters } from '../../core/api/characters/fetchCharacters/fetchCharacters';
import { getCurrentPage } from '../../core/pagination/getCurrentPage';
import { getCharactersHref } from '../../core/pagination/getCharactersHref';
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

vi.mock('../../components/CharactersPagination/CharactersPagination', () => ({
  CharactersPagination: () => <div data-testid="pagination" />,
}));

vi.mock('../../components/CharacterCards/CharacterCards', () => ({
  CharacterCards: () => <div data-testid="cards" />,
}));

const mockedUseCharactersState = vi.mocked(useCharactersState);
const mockedFetchCharacters = vi.mocked(fetchCharacters);
const mockedGetCurrentPage = vi.mocked(getCurrentPage);
const mockedGetCharactersHref = vi.mocked(getCharactersHref);

const patchCharacters = vi.fn();

const createFetchResponse = (): FetchCharacterResponseDto =>
  ({
    data: {
      characters: {
        info: { count: 1, pages: 1, next: null, prev: null },
        results: [],
      },
    },
  }) as FetchCharacterResponseDto;

const renderWithRouter = (initialEntries: string[] = ['/characters/1']) =>
  render(
    <MemoryRouter initialEntries={initialEntries}>
      <Routes>
        <Route path="/characters/:page" element={<CharactersPage />}>
          <Route path="/characters/:page/:details" element={<div>Details</div>} />
        </Route>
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
    mockedGetCharactersHref.mockImplementation((page, details) =>
      details ? `/characters/${page}/${details}` : `/characters/${page}`,
    );
    mockedFetchCharacters.mockResolvedValue(createFetchResponse());
  });

  it('patches state with data on successful fetch', async () => {
    const response = createFetchResponse();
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

    const signal = mockedFetchCharacters.mock.calls[0][1];
    expect(signal.aborted).toBe(false);

    unmount();
    expect(signal.aborted).toBe(true);
  });

  it('redirects preserving details param', () => {
    mockedGetCurrentPage.mockReturnValue(1);
    mockedGetCharactersHref.mockReturnValue('/characters/1/42');

    renderWithRouter(['/characters/-100/42']);

    expect(mockedGetCharactersHref).toHaveBeenCalledWith(1, 42);
  });

  it('renders pagination, cards and outlet when page is valid', () => {
    renderWithRouter(['/characters/1']);

    expect(screen.getByTestId('pagination')).toBeInTheDocument();
    expect(screen.getByTestId('cards')).toBeInTheDocument();
  });

  it('renders details outlet when details param present', () => {
    renderWithRouter(['/characters/1/42']);

    expect(screen.getByText('Details')).toBeInTheDocument();
  });

  it('marks cards and details blocks as open when details is present', () => {
    const { container } = renderWithRouter(['/characters/1/42']);

    const blocks = container.querySelectorAll('[data-open]');
    expect(blocks.length).toBe(2);
  });

  it('does not mark blocks as open when details is absent', () => {
    const { container } = renderWithRouter(['/characters/1']);

    expect(container.querySelectorAll('[data-open]')).toHaveLength(0);
  });
});
