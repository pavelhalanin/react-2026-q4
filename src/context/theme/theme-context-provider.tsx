import { useState, type FC, type PropsWithChildren } from 'react';

import { ThemeContext } from '@/context/theme/theme-context';
import type { Theme } from '@/context/theme/types';

export const ThemeContextProvider: FC<PropsWithChildren> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>('light');

  const setThemeState = (newTheme: Theme) => {
    setTheme(() => newTheme);
  };

  return (
    <ThemeContext.Provider value={{ themeState: theme, setThemeState }}>
      {children}
    </ThemeContext.Provider>
  );
};
