
'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setThemeMode: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'light',
  toggleTheme: () => {},
  setThemeMode: () => {},
});

export function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setTheme] = useState<Theme>('light');
  const [mounted, setMounted] = useState(false);

  /* =========================================
     APPLY THEME TO HTML
  ========================================= */
  const applyTheme = (newTheme: Theme) => {
    document.documentElement.setAttribute(
      'data-theme',
      newTheme
    );

    document.documentElement.style.colorScheme =
      newTheme;

    document.body.style.background =
      newTheme === 'dark'
        ? '#0B1120'
        : '#F0F7FF';

    localStorage.setItem('sdc-theme', newTheme);
  };

  /* =========================================
     INITIAL LOAD
  ========================================= */
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(
        'sdc-theme'
      ) as Theme | null;

      const prefersDark = window.matchMedia(
        '(prefers-color-scheme: dark)'
      ).matches;

      const initialTheme: Theme =
        savedTheme || (prefersDark ? 'dark' : 'light');

      setTheme(initialTheme);

      applyTheme(initialTheme);
    } catch (error) {
      console.error(
        'Theme initialization failed:',
        error
      );
    } finally {
      setMounted(true);
    }
  }, []);

  /* =========================================
     SYSTEM THEME CHANGE LISTENER
  ========================================= */
  useEffect(() => {
    const media = window.matchMedia(
      '(prefers-color-scheme: dark)'
    );

    const listener = (e: MediaQueryListEvent) => {
      const savedTheme = localStorage.getItem(
        'sdc-theme'
      );

      // only auto-switch if user never selected manually
      if (!savedTheme) {
        const nextTheme: Theme = e.matches
          ? 'dark'
          : 'light';

        setTheme(nextTheme);

        applyTheme(nextTheme);
      }
    };

    media.addEventListener('change', listener);

    return () => {
      media.removeEventListener('change', listener);
    };
  }, []);

  /* =========================================
     MULTI TAB SYNC
  ========================================= */
  useEffect(() => {
    const syncTheme = (e: StorageEvent) => {
      if (e.key === 'sdc-theme') {
        const nextTheme =
          (e.newValue as Theme) || 'light';

        setTheme(nextTheme);

        applyTheme(nextTheme);
      }
    };

    window.addEventListener('storage', syncTheme);

    return () => {
      window.removeEventListener(
        'storage',
        syncTheme
      );
    };
  }, []);

  /* =========================================
     MANUAL SET
  ========================================= */
  const setThemeMode = (newTheme: Theme) => {
    setTheme(newTheme);

    applyTheme(newTheme);
  };

  /* =========================================
     TOGGLE
  ========================================= */
  const toggleTheme = () => {
    setTheme((prev) => {
      const next =
        prev === 'light' ? 'dark' : 'light';

      applyTheme(next);

      return next;
    });
  };

  /* =========================================
     PREVENT HYDRATION FLASH
  ========================================= */
  if (!mounted) return null;

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        setThemeMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

