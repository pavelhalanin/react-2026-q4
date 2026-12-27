import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { NotFoundPage } from '@/pages/not-found/not-found-page';

describe('NotFoundPage', () => {
  it('renders page content', () => {
    render(<NotFoundPage />);

    expect(screen.getByText('not found page')).toBeInTheDocument();
  });
});
