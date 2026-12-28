import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { AboutPage } from '@/pages/about/about-page';

describe('AboutPage', () => {
  it('renders page content', () => {
    render(<AboutPage />);

    expect(screen.getByText('About page')).toBeInTheDocument();
  });
});
