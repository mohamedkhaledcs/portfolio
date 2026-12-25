"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type CursorType =
  | "default"
  | "link"
  | "button"
  | "view"
  | "open"
  | "close"
  | "image"
  | "drag"
  | "text"
  | "hidden";

type CursorContextValue = {
  cursor: CursorType;
  label: string;
  setCursor: (type: CursorType, label?: string) => void;
  resetCursor: () => void;
};

const CursorContext = createContext<CursorContextValue | null>(null);

export function CursorProvider({ children }: { children: ReactNode }) {
  const [cursor, setCursorState] = useState<CursorType>("default");
  const [label, setLabel] = useState("");

  const setCursor = useCallback((type: CursorType, nextLabel = "") => {
    setCursorState(type);
    setLabel(nextLabel);
  }, []);

  const resetCursor = useCallback(() => {
    setCursorState("default");
    setLabel("");
  }, []);

  const value = useMemo(
    () => ({ cursor, label, setCursor, resetCursor }),
    [cursor, label, setCursor, resetCursor],
  );

  return (
    <CursorContext.Provider value={value}>{children}</CursorContext.Provider>
  );
}

export function useCursor() {
  const ctx = useContext(CursorContext);
  if (!ctx) {
    throw new Error("useCursor must be used within CursorProvider");
  }
  return ctx;
}
