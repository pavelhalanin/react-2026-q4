import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { CharacterCard } from './CharacterCard';
import { useSearch, type useSearchReturn } from '../../../hook/useSearch/useSearch';
import type { CharacterDto } from '../../../core/api/characters/Character.dto';

vi.mock('../../../hook/useSearch/useSearch', () => ({
  useSearch: vi.fn(),
}));

const mockedUseSearch = vi.mocked(useSearch);

const createMockCharacter = (overrides: Partial<CharacterDto> = {}): CharacterDto => ({
  id: '1',
  name: 'Test',
  status: 'Alive',
  species: 'Test',
  type: '',
  gender: 'unknown',
  origin: {
    name: 'Test',
    dimension: null,
  },
  location: {
    name: 'Test',
  },
  image: 'https://example.com/test.jpg',
  ...overrides,
});

const renderWithRouter = (ui: React.ReactElement, initialEntries: string[] = ['/characters/2']) =>
  render(
    <MemoryRouter initialEntries={initialEntries}>
      <Routes>
        <Route path="/characters/:page" element={ui} />
        <Route path="/characters/:page/:id" element={<div>Character Details</div>} />
      </Routes>
    </MemoryRouter>,
  );

describe('CharacterCard', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockedUseSearch.mockReturnValue({ search: '' } as useSearchReturn);
  });

  it('renders link with page 1 when page param is invalid', () => {
    const character = createMockCharacter({ id: '123' });

    renderWithRouter(<CharacterCard data={character} />, ['/characters/invalid']);

    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/characters/1/123?search=');
  });

  it('renders link with search query when search is present', () => {
    mockedUseSearch.mockReturnValue({ search: 'rick' } as useSearchReturn);
    const character = createMockCharacter({ id: '123' });

    renderWithRouter(<CharacterCard data={character} />, ['/characters/2']);

    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/characters/2/123?search=rick');
  });

  it('navigates to character details page on click', async () => {
    const user = userEvent.setup();
    const character = createMockCharacter({ id: '7' });

    renderWithRouter(<CharacterCard data={character} />, ['/characters/3']);

    const link = screen.getByRole('link');
    await user.click(link);

    expect(screen.getByText('Character Details')).toBeInTheDocument();
  });
});
