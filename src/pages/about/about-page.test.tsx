import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AboutPage } from '@/pages/about/about-page';

describe('AboutPage', () => {
  it('renders page content', () => {
    render(<AboutPage />);

    expect(screen.getByText('about page')).toBeInTheDocument();
  });
});
