import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { CharactersPaginationLink } from './CharactersPaginationLink';

vi.mock('../../../core/pagination/getPaginationArray', () => ({
  getPaginationArray: vi.fn(),
}));

vi.mock('../../../core/pagination/getCurrentPage', () => ({
  getCurrentPage: vi.fn(),
}));

import { getPaginationArray } from '../../../core/pagination/getPaginationArray';
import { getCurrentPage } from '../../../core/pagination/getCurrentPage';

const renderWithRouter = (ui: React.ReactElement, initialEntries = ['/characters/2']) => {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <Routes>
        <Route path="/characters/:page" element={ui} />
      </Routes>
    </MemoryRouter>,
  );
};

describe('CharactersPaginationLink', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(getCurrentPage).mockReturnValue(2);
    vi.mocked(getPaginationArray).mockReturnValue([1, 2, 3]);
  });

  it('builds hrefs pointing to /characters/:page', () => {
    renderWithRouter(<CharactersPaginationLink lastPage={3} />);
    expect(screen.getByRole('link', { name: '1' })).toHaveAttribute('href', '/characters/1');
    expect(screen.getByRole('link', { name: '2' })).toHaveAttribute('href', '/characters/2');
    expect(screen.getByRole('link', { name: '3' })).toHaveAttribute('href', '/characters/3');
  });

  it('marks the current page link as active', () => {
    renderWithRouter(<CharactersPaginationLink lastPage={3} />);
    const activeLink = screen.getByRole('link', { name: '2' });
    expect(activeLink.className).toContain('pagination__a--active-page');
  });

  it('does not mark other page links as active', () => {
    renderWithRouter(<CharactersPaginationLink lastPage={3} />);
    expect(screen.getByRole('link', { name: '1' }).className).toBe('');
    expect(screen.getByRole('link', { name: '3' }).className).toBe('');
  });

  it('passes lastPage and currentPage to getPaginationArray', () => {
    renderWithRouter(<CharactersPaginationLink lastPage={7} />);
    expect(getPaginationArray).toHaveBeenCalledWith(7, 2);
  });
});
