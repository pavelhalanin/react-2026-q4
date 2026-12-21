import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Error404Page } from './Error404Page';
import { MemoryRouter } from 'react-router-dom';

describe('Error404Page', () => {
  it('should render the "Error 404 page" text', () => {
    render(
      <MemoryRouter>
        <Error404Page />
      </MemoryRouter>,
    );
    expect(screen.getByText('Error 404 page')).toBeInTheDocument();
  });
});
