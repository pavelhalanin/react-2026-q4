import { renderHook } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';

import { useThemeContext } from '@/context/theme/use-theme-context';

describe('useThemeContext', () => {
  it('throws an error outside ThemeContextProvider', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => renderHook(() => useThemeContext())).toThrow(
      'useThemeContext must be used within ThemeContextProvider',
    );

    spy.mockRestore();
  });
});
