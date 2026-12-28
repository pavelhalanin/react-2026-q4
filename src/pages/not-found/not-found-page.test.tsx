import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { NotFoundPage } from '@/pages/not-found/not-found-page';
import { MemoryRouter } from 'react-router-dom';

describe('NotFoundPage', () => {
  it('renders page content', () => {
    render(
      <MemoryRouter>
        <NotFoundPage />
      </MemoryRouter>,
    );

    expect(screen.getByText('Error 404')).toBeInTheDocument();
  });
});
