import { create } from 'zustand';

interface ThemeState {
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (isDark: boolean) => void;
}

const getInitialTheme = (): boolean => {
  const stored = localStorage.getItem('theme');
  if (stored) {
    return stored === 'dark';
  }
  return true;
};

export const useThemeStore = create<ThemeState>((set) => ({
  isDark: getInitialTheme(),
  
  toggleTheme: () => set((state) => {
    const newIsDark = !state.isDark;
    localStorage.setItem('theme', newIsDark ? 'dark' : 'light');
    if (newIsDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    return { isDark: newIsDark };
  }),

  setTheme: (isDark) => set(() => {
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    return { isDark };
  })
}));

if (getInitialTheme()) {
  document.documentElement.classList.add('dark');
}
