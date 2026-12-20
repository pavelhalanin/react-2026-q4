import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { CharacterCloseDetailsButton } from './CharacterCloseDetailsButton';
import { getCurrentPage } from '../../../core/pagination/getCurrentPage';
import { getCharactersHref } from '../../../core/pagination/getCharactersHref';

vi.mock('../../../core/pagination/getCurrentPage', () => ({
  getCurrentPage: vi.fn(),
}));

vi.mock('../../../core/pagination/getCharactersHref', () => ({
  getCharactersHref: vi.fn(),
}));

const mockedGetCurrentPage = vi.mocked(getCurrentPage);
const mockedGetCharactersHref = vi.mocked(getCharactersHref);

const renderWithRouter = (initialEntries: string[] = ['/characters/2/1']) => {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <Routes>
        <Route path="/characters/:page/:id" element={<CharacterCloseDetailsButton />} />
        <Route path="/characters/:page" element={<div>Characters List</div>} />
      </Routes>
    </MemoryRouter>,
  );
};

describe('CharacterCloseDetailsButton', () => {
  it('navigates to characters list on button click', async () => {
    const user = userEvent.setup();
    mockedGetCurrentPage.mockReturnValue(2);
    mockedGetCharactersHref.mockReturnValue('/characters/2');

    renderWithRouter(['/characters/2/1']);

    await user.click(screen.getByRole('button', { name: 'x' }));

    expect(screen.getByText('Characters List')).toBeInTheDocument();
  });
});
