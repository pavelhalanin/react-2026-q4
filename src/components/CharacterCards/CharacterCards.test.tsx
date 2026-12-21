import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CharacterCards } from './CharacterCards';
import { useCharactersState } from '../../state/characters/useCharactersState';
import type { CharacterDto } from '../../core/api/characters/Character.dto';

vi.mock('../../state/characters/useCharactersState');

vi.mock('./CharacterCard/CharacterCard', () => ({
  CharacterCard: ({ data }: { data: CharacterDto }) => (
    <div data-testid="character-card">{data.name}</div>
  ),
}));

vi.mock('../Alert/DangerAlert/DangerAlert', () => ({
  DangerAlert: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="danger-alert">{children}</div>
  ),
}));

vi.mock('../Alert/InfoAlert/InfoAlert', () => ({
  InfoAlert: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="info-alert">{children}</div>
  ),
}));

const mockedUseCharactersState = vi.mocked(useCharactersState);

const createCharacter = (overrides: Partial<CharacterDto> = {}): CharacterDto => ({
  id: 'id-1',
  name: 'Test Character',
  status: 'Alive',
  species: 'Test Species',
  type: '',
  gender: 'unknown',
  origin: { name: 'Test Origin', dimension: null },
  location: { name: 'Test Location' },
  image: 'https://example.com/test.jpg',
  ...overrides,
});

const createCharactersState = (overrides: Record<string, unknown> = {}) => ({
  characters: {
    currentPage: 1,
    error: null as string | null,
    isLoading: false,
    data: {
      data: {
        characters: {
          info: {
            count: 2,
            pages: 5,
            next: 2,
            prev: null,
          },
          results: [
            createCharacter({ id: '1', name: 'First' }),
            createCharacter({ id: '2', name: 'Second' }),
          ],
        },
      },
    },
    ...overrides,
  },
  ...overrides,
});

const renderComponent = () =>
  render(
    <MemoryRouter>
      <CharacterCards />
    </MemoryRouter>,
  );

describe('CharacterCards', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders error alert when error is present', () => {
    mockedUseCharactersState.mockReturnValue(
      createCharactersState({ error: 'Something went wrong' }) as never,
    );

    renderComponent();

    const alert = screen.getByTestId('danger-alert');
    expect(alert).toBeInTheDocument();
    expect(alert).toHaveTextContent('Something went wrong');
  });

  it('renders loading alert when isLoading is true', () => {
    mockedUseCharactersState.mockReturnValue(
      createCharactersState({ isLoading: true, currentPage: 3 }) as never,
    );

    renderComponent();

    const alert = screen.getByTestId('info-alert');
    expect(alert).toBeInTheDocument();
    expect(alert).toHaveTextContent('Loading 3 page');
  });

  it('renders current page info', () => {
    mockedUseCharactersState.mockReturnValue(createCharactersState({ currentPage: 2 }) as never);

    renderComponent();

    expect(screen.getByText(/Current page: 2 of 5/u)).toBeInTheDocument();
  });

  it('renders "nothing found" alert when results array is empty', () => {
    mockedUseCharactersState.mockReturnValue({
      characters: {
        currentPage: 1,
        error: null,
        isLoading: false,
        data: {
          data: {
            characters: {
              info: { count: 0, pages: 0, next: null, prev: null },
              results: [],
            },
          },
        },
      },
    } as never);

    renderComponent();

    const alert = screen.getByTestId('info-alert');
    expect(alert).toBeInTheDocument();
    expect(alert).toHaveTextContent('Nothing found for the entered query');
  });
});
