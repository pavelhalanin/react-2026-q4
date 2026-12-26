import { describe, it, expect } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { ThemeContextProvider } from '@/context/theme/theme-context-provider';
import { ThemeTestComponent } from '@/context/theme/__mocks__/theme-test-component.mock';

describe('ThemeContextProvider', () => {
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
});
