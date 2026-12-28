import { createContext } from 'react';

import type { ThemeContextValue } from '@/context/theme/types';

export const ThemeContext = createContext<ThemeContextValue | null>(null);
