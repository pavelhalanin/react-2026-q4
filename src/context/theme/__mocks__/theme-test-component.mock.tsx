import { useThemeContext } from '@/context/theme/use-theme-context';

export const ThemeTestComponent = () => {
  const { themeState, setThemeState } = useThemeContext();
  return (
    <div>
      <span data-testid="theme">{themeState}</span>
      <button onClick={() => setThemeState('dark')}>set dark</button>
      <button onClick={() => setThemeState('light')}>set light</button>
    </div>
  );
};
