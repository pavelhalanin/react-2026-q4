import { useContext } from 'react';

import { ThemeContext } from '@/context/theme/theme-context';
import type { ThemeContextValue } from '@/context/theme/types';

export const useThemeContext = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useThemeContext must be used within ThemeContextProvider');
  return context;
};
