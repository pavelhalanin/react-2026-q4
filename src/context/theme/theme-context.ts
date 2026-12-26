import type { ThemeContextValue } from '@/context/theme/types';
import { createContext } from 'react';

export const ThemeContext = createContext<ThemeContextValue | null>(null);
