import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ThemeToggle } from '@/components/theme-toggle/theme-toggle';
import { useThemeContext } from '@/context/theme/use-theme-context';

const mockSetThemeState = vi.fn();

vi.mock('@/context/theme/use-theme-context', () => ({
  useThemeContext: vi.fn(),
}));

const mockedUseThemeContext = vi.mocked(useThemeContext);

describe('ThemeToggle', () => {
  beforeEach(() => {
    mockSetThemeState.mockReset();
    mockedUseThemeContext.mockReturnValue({
      themeState: 'light',
      setThemeState: mockSetThemeState,
    } as ReturnType<typeof useThemeContext>);
  });

  it('renders both buttons', () => {
    render(<ThemeToggle />);

    expect(screen.getByRole('button', { name: /light/iu })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /dark/iu })).toBeInTheDocument();
  });

  it('calls setThemeState("light") on Light click', async () => {
    mockedUseThemeContext.mockReturnValue({
      themeState: 'dark',
      setThemeState: mockSetThemeState,
    } as ReturnType<typeof useThemeContext>);
    const user = userEvent.setup();
    render(<ThemeToggle />);

    await user.click(screen.getByRole('button', { name: /light/iu }));

    expect(mockSetThemeState).toHaveBeenCalledTimes(1);
    expect(mockSetThemeState).toHaveBeenCalledWith('light');
  });

  it('calls setThemeState("dark") on Dark click', async () => {
    const user = userEvent.setup();
    render(<ThemeToggle />);

    await user.click(screen.getByRole('button', { name: /dark/iu }));

    expect(mockSetThemeState).toHaveBeenCalledTimes(1);
    expect(mockSetThemeState).toHaveBeenCalledWith('dark');
  });
});
