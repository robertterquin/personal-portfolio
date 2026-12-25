import { useState, useLayoutEffect, useCallback } from 'react';
import type { Theme } from '../types';

const THEME_STORAGE_KEY = 'rt_theme';
const THEME_COLORS: Record<Theme, string> = {
  night: '#070606',
  day: '#f4f0e8',
};

function readSavedTheme(): Theme {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === 'day' ? 'day' : 'night';
  } catch {
    return 'night';
  }
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readSavedTheme);

  // Layout effect so the class lands inside the toggler's flushSync, before the view transition snapshots.
  useLayoutEffect(() => {
    document.documentElement.classList.toggle('theme-day', theme === 'day');
    document.documentElement.classList.toggle('theme-night', theme === 'night');
    document
      .querySelector<HTMLMetaElement>('meta[name="theme-color"]')
      ?.setAttribute('content', THEME_COLORS[theme]);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted WebViews or private browsing modes.
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'night' ? 'day' : 'night'));
  }, []);

  return { theme, toggleTheme };
}
