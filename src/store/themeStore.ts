// ========================================
// AGREON — Theme Store (Zustand)
// ========================================
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ThemeMode } from '@/types';

interface ThemeState {
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: 'light',
      toggleTheme: () =>
        set((state) => {
          const next = state.theme === 'dark' ? 'light' : 'dark';
          applyTheme(next);
          return { theme: next };
        }),
      setTheme: (theme) => {
        applyTheme(theme);
        set({ theme });
      },
    }),
    {
      name: 'agreon-theme',
    }
  )
);

function applyTheme(theme: ThemeMode) {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
}

// Initialize theme on load
const savedTheme = (() => {
  try {
    const stored = localStorage.getItem('agreon-theme');
    if (stored) {
      const parsed = JSON.parse(stored);
          return parsed?.state?.theme || 'light';
    }
  } catch { /* ignore */ }
  return 'light';
})();
applyTheme(savedTheme);
