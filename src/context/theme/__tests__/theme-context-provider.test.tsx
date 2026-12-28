import { render, screen, act } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';

import { ThemeTestComponent } from '@/context/theme/__mocks__/theme-test-component.mock';
import { ThemeContextProvider, THEME_STORAGE_KEY } from '@/context/theme/theme-context-provider';

describe('ThemeContextProvider', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('setThemeState changes the theme', () => {
    render(
      <ThemeContextProvider>
        <ThemeTestComponent />
      </ThemeContextProvider>,
    );

    act(() => {
      screen.getByText('set dark').click();
    });
    expect(screen.getByTestId('theme')).toHaveTextContent('dark');

    act(() => {
      screen.getByText('set light').click();
    });
    expect(screen.getByTestId('theme')).toHaveTextContent('light');
  });

  it('restores the theme from localStorage', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark');

    render(
      <ThemeContextProvider>
        <ThemeTestComponent />
      </ThemeContextProvider>,
    );

    expect(screen.getByTestId('theme')).toHaveTextContent('dark');
  });

  it('falls back to light for an invalid stored theme', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'blue');

    render(
      <ThemeContextProvider>
        <ThemeTestComponent />
      </ThemeContextProvider>,
    );

    expect(screen.getByTestId('theme')).toHaveTextContent('light');
  });

  it('persists the theme to localStorage', () => {
    render(
      <ThemeContextProvider>
        <ThemeTestComponent />
      </ThemeContextProvider>,
    );

    act(() => {
      screen.getByText('set dark').click();
    });

    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
  });
});
