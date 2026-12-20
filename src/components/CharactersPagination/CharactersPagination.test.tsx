import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import type { ReactElement } from 'react';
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

const renderWithRouter = (ui: ReactElement) => {
  return render(<MemoryRouter>{ui}</MemoryRouter>);
};

describe('CharactersPagination', () => {
  it('renders prev button, pagination link and next button', () => {
    renderWithRouter(<CharactersPagination lastPage={42} />);

    expect(screen.getByTestId('prev-button')).toBeInTheDocument();
    expect(screen.getByTestId('pagination-link')).toBeInTheDocument();
    expect(screen.getByTestId('next-button')).toBeInTheDocument();
  });

  it('passes lastPage to pagination link and next button', () => {
    renderWithRouter(<CharactersPagination lastPage={42} />);

    expect(screen.getByTestId('pagination-link')).toHaveAttribute('data-last-page', '42');
    expect(screen.getByTestId('next-button')).toHaveAttribute('data-last-page', '42');
  });

  it('renders nothing when lastPage is less than 1', () => {
    const { container } = renderWithRouter(<CharactersPagination lastPage={0} />);

    expect(container).toBeEmptyDOMElement();
    expect(screen.queryByTestId('prev-button')).not.toBeInTheDocument();
    expect(screen.queryByTestId('pagination-link')).not.toBeInTheDocument();
    expect(screen.queryByTestId('next-button')).not.toBeInTheDocument();
  });
});
