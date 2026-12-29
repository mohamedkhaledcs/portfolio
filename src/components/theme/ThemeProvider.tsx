"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

type Theme = "dark" | "light";

const STORAGE_KEY = "mk-theme";

type ThemeContextValue = {
  theme: Theme;
  setTheme: (next: Theme, origin?: HTMLElement | null) => void;
  toggle: (origin?: HTMLElement | null) => void;
};

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  setTheme: () => {},
  toggle: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

type DocWithTransitions = Document & {
  startViewTransition?: (cb: () => void) => { finished: Promise<void> };
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("dark");
  const themeRef = useRef<Theme>("dark");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const initial: Theme = stored === "light" ? "light" : "dark";
    themeRef.current = initial;
    setThemeState(initial);
    document.documentElement.dataset.theme = initial;
  }, []);

  const setTheme = useCallback((next: Theme, origin?: HTMLElement | null) => {
    if (themeRef.current === next) return;

    const root = document.documentElement;

    if (origin) {
      const rect = origin.getBoundingClientRect();
      const x = ((rect.left + rect.width / 2) / window.innerWidth) * 100;
      const y = ((rect.top + rect.height / 2) / window.innerHeight) * 100;
      root.style.setProperty("--theme-x", `${x.toFixed(2)}%`);
      root.style.setProperty("--theme-y", `${y.toFixed(2)}%`);
    } else {
      root.style.setProperty("--theme-x", "50%");
      root.style.setProperty("--theme-y", "0%");
    }

    const commit = () => {
      themeRef.current = next;
      root.dataset.theme = next;
      setThemeState(next);
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* private mode: the choice just does not persist */
      }
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as DocWithTransitions;

    if (!reduced && typeof doc.startViewTransition === "function") {
      doc.startViewTransition(commit);
      return;
    }

    commit();
    if (!reduced) {
      root.classList.add("theme-flash");
      window.setTimeout(() => root.classList.remove("theme-flash"), 460);
    }
  }, []);

  const toggle = useCallback(
    (origin?: HTMLElement | null) => {
      setTheme(themeRef.current === "dark" ? "light" : "dark", origin);
    },
    [setTheme],
  );

  const value = useMemo(
    () => ({ theme, setTheme, toggle }),
    [theme, setTheme, toggle],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
