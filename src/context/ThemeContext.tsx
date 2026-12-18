import React, { createContext, useContext, useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

interface ThemeContextValue {
  isNight: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  isNight: false,
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isNight, setIsNight] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return localStorage.getItem('viya-theme') === 'night';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isNight) {
      root.classList.add('dark');
      try {
        localStorage.setItem('viya-theme', 'night');
      } catch {}
    } else {
      root.classList.remove('dark');
      try {
        localStorage.setItem('viya-theme', 'sun');
      } catch {}
    }
  }, [isNight]);

  const toggleTheme = () => setIsNight((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ isNight, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeToggle({
  compact = false,
  inverted = false,
  solar = false,
}: {
  compact?: boolean;
  inverted?: boolean;
  solar?: boolean;
}) {
  const { isNight, toggleTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isNight ? 'Switch to Sun Mode (Light Blue)' : 'Switch to Night Mode (Dark Blue)'}
      title={isNight ? 'Switch to Sun Mode' : 'Switch to Night Mode'}
      className={`group/theme inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
        solar && !inverted
          ? `${compact ? 'viya-solar-icon-btn' : 'viya-solar-btn-subtle'} min-h-[40px] rounded-xl border viya-border bg-[var(--viya-card)] text-[var(--viya-heading)] hover:border-[#D9A441]`
          : `min-h-[38px] rounded-lg border transition-all duration-200 ${
              inverted
                ? 'border-white/25 bg-white/10 text-white hover:bg-white/20 backdrop-blur-md'
                : 'viya-border bg-[var(--viya-card)] text-[var(--viya-heading)] hover:border-[var(--viya-primary)] hover:text-[var(--viya-primary)]'
            }`
      }`}
    >
      {isNight ? (
        <>
          <Sun
            className={`h-4 w-4 shrink-0 ${
              solar
                ? 'text-[#F3D18B] transition-transform duration-300 group-hover/theme:rotate-45'
                : 'text-sky-300'
            }`}
          />
          {!compact && <span>Sun Mode</span>}
        </>
      ) : (
        <>
          <Moon
            className={`h-4 w-4 shrink-0 ${
              solar
                ? 'text-[#B88224] transition-transform duration-300 group-hover/theme:-rotate-12'
                : 'text-[#176EAD]'
            }`}
          />
          {!compact && <span>Night Mode</span>}
        </>
      )}
    </button>
  );
}
