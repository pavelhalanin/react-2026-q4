import { useEffect, useState, type FC, type PropsWithChildren } from 'react';

import { ThemeContext } from '@/context/theme/theme-context';
import type { Theme } from '@/context/theme/types';

export const THEME_STORAGE_KEY = 'theme';

const isTheme = (value: string | null): value is Theme => value === 'light' || value === 'dark';

const getInitialTheme = (): Theme => {
  const stored = localStorage.getItem(THEME_STORAGE_KEY);

  return isTheme(stored) ? stored : 'light';
};

export const ThemeContextProvider: FC<PropsWithChildren> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  const setThemeState = (newTheme: Theme) => {
    setTheme(() => newTheme);
  };

  return (
    <ThemeContext.Provider value={{ themeState: theme, setThemeState }}>
      {children}
    </ThemeContext.Provider>
  );
};
