export type Theme = 'light' | 'dark';

export interface ThemeContextValue {
  themeState: Theme;
  setThemeState: (newTheme: Theme) => void;
}
