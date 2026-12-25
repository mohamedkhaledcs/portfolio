"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/animations/gsap";
import { useCursor, type CursorType } from "@/hooks/useCursor";
import { useIsTouch, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/cn";

const LABELS: Partial<Record<CursorType, string>> = {
  view: "VIEW",
  open: "OPEN",
  close: "CLOSE",
  image: "IMAGE",
  drag: "DRAG",
};

export function CustomCursor() {
  const { cursor, label, setCursor, resetCursor } = useCursor();
  const isTouch = useIsTouch();
  const reduced = usePrefersReducedMotion();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (isTouch || reduced) return;

    document.documentElement.classList.add("has-custom-cursor");

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        gsap.set(dotRef.current, { x: e.clientX, y: e.clientY });
      }
    };

    const onOver = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.(
        "[data-cursor]",
      ) as HTMLElement | null;
      if (!el) return;
      const type = (el.dataset.cursor || "link") as CursorType;
      setCursor(type, el.dataset.cursorLabel || LABELS[type] || "");
    };

    const onOut = (e: MouseEvent) => {
      const from = e.target as HTMLElement | null;
      const to = e.relatedTarget as HTMLElement | null;
      const leaving = from?.closest?.("[data-cursor]");
      const entering = to?.closest?.("[data-cursor]");
      if (leaving && !entering) resetCursor();
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    const tick = () => {
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.18;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.18;
      if (ringRef.current) {
        gsap.set(ringRef.current, {
          x: ringPos.current.x,
          y: ringPos.current.y,
        });
      }
    };

    gsap.ticker.add(tick);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      gsap.ticker.remove(tick);
    };
  }, [isTouch, reduced, resetCursor, setCursor]);

  if (isTouch || reduced) return null;

  const isLarge =
    cursor === "view" ||
    cursor === "open" ||
    cursor === "close" ||
    cursor === "drag" ||
    cursor === "image";
  const showLabel = isLarge;
  const displayLabel = label || LABELS[cursor] || "";

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[9999] hidden md:block"
      aria-hidden
    >
      <div
        ref={dotRef}
        className={cn(
          "fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f2f2f2] transition-[width,height,opacity,background] duration-200",
          cursor === "hidden" && "opacity-0",
          isLarge ? "h-1.5 w-1.5 opacity-70" : "h-1.5 w-1.5",
          cursor === "text" && "h-5 w-0.5 rounded-sm opacity-90",
        )}
      />
      <div
        ref={ringRef}
        className={cn(
          "fixed top-0 left-0 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#f2f2f2]/45 transition-[width,height,border-color,background,opacity] duration-300",
          cursor === "default" && "h-8 w-8",
          cursor === "link" && "h-11 w-11 border-[#f2f2f2]/60",
          cursor === "button" &&
            "h-12 w-12 border-[#7dd3fc]/55 bg-[#7dd3fc]/08",
          cursor === "text" && "h-0 w-0 opacity-0",
          cursor === "hidden" && "opacity-0",
          cursor === "close" &&
            "h-20 w-20 border-[#f2f2f2]/30 bg-[#f2f2f2]/95 text-[11px] font-semibold tracking-[0.2em] text-[#0a0a0a]",
          isLarge &&
            cursor !== "close" &&
            "h-20 w-20 border-[#f2f2f2]/30 bg-[#f2f2f2]/95 text-[11px] font-semibold tracking-[0.2em] text-[#0a0a0a]",
        )}
      >
        {showLabel ? displayLabel : null}
      </div>
    </div>
  );
}
