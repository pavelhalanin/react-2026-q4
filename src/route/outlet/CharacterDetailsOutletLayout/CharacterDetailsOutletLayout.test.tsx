import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import CharacterDetailsOutletLayout from './CharacterDetailsOutletLayout';

const renderWithRouter = (initialEntry: string) => {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/characters/:page/:details" element={<CharacterDetailsOutletLayout />} />
      </Routes>
    </MemoryRouter>,
  );
};

describe('CharacterDetailsOutletLayout', () => {
  it('renders the details param from the URL', () => {
    renderWithRouter('/characters/1/7');
    expect(screen.getByText('details=(7)')).toBeInTheDocument();
  });
});
