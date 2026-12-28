import { useThemeContext } from '@/context/theme/use-theme-context';
import { MoonSvg } from '@/icons/moon';
import { SunSvg } from '@/icons/sun';
import { useEffect } from 'react';
import styles from './theme-toggle.module.css';

export const ThemeToggle = () => {
  const { themeState, setThemeState } = useThemeContext();

  useEffect(() => {
    document.body.dataset.theme = String(themeState);
  }, [themeState]);

  return (
    <div className={styles.wrapper}>
      <button
        className="btn btn-sm btn-primary"
        disabled={themeState === 'light'}
        onClick={() => setThemeState('light')}
      >
        <SunSvg /> Light
      </button>
      <button
        className="btn btn-sm btn-primary"
        disabled={themeState === 'dark'}
        onClick={() => setThemeState('dark')}
      >
        <MoonSvg /> Dark
      </button>
    </div>
  );
};
