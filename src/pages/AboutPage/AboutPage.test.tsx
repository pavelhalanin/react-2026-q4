import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { AboutPage } from './AboutPage';

describe('AboutPage', () => {
  it('should render the "About page" text', () => {
    render(<AboutPage />);
    expect(screen.getByText('About page')).toBeInTheDocument();
  });
});
