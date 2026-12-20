import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CharactersPagination } from './CharactersPagination';

vi.mock('./CharactersPrevPageButton/CharactersPrevPageButton', () => ({
  CharactersPrevPageButton: () => <div data-testid="prev-button" />,
}));

vi.mock('./CharactersPaginationLink/CharactersPaginationLink', () => ({
  CharactersPaginationLink: ({ lastPage }: { lastPage: number }) => (
    <div data-testid="pagination-link" data-last-page={lastPage} />
  ),
}));

vi.mock('./CharactersNextPageButton/CharactersNextPageButton', () => ({
  CharactersNextPageButton: ({ lastPage }: { lastPage: number }) => (
    <div data-testid="next-button" data-last-page={lastPage} />
  ),
}));

const renderWithRouter = (ui: React.ReactElement) => {
  return render(<MemoryRouter>{ui}</MemoryRouter>);
};

describe('CharactersPagination', () => {
  it('renders prev button, pagination links and next button', () => {
    renderWithRouter(<CharactersPagination />);

    expect(screen.getByTestId('prev-button')).toBeInTheDocument();
    expect(screen.getByTestId('pagination-link')).toBeInTheDocument();
    expect(screen.getByTestId('next-button')).toBeInTheDocument();
  });

  it('passes lastPage = 42 to pagination links and next button', () => {
    renderWithRouter(<CharactersPagination />);

    expect(screen.getByTestId('pagination-link')).toHaveAttribute('data-last-page', '42');
    expect(screen.getByTestId('next-button')).toHaveAttribute('data-last-page', '42');
  });
});
