import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import styles from '@/components/header/header.module.css';
import { mockRenderHeader } from '@/components/header/__mocks__/mock-render-header.mock';

vi.mock('@/context/theme/use-theme-context', () => ({
  useThemeContext: () => ({
    theme: 'light',
    toggleTheme: vi.fn(),
  }),
}));

describe('Header', () => {
  it('applies active class to the current route link', () => {
    mockRenderHeader('/products');

    expect(screen.getByRole('link', { name: 'Products' })).toHaveClass(styles.active);
  });
});
