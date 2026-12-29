"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";
import { cn } from "@/lib/cn";

const KNOB = 24;
const PAD = 3;

/**
 * Optical, not mathematical, centring. The crescent's bounding box is not its
 * centre of mass: the bite sits top right, so a box-centred moon reads as
 * leaning down-left. Both icons are 13px, the moon gets a 0.6px nudge right and
 * up, and the strokes are matched (2.05 sun, 2.1 moon) so neither reads heavier.
 * The dim icons sit at px-8.5 so they land exactly where the knob icon sits.
 */
function SunGlyph({ className }: { className?: string }) {
  return <Sun size={13} strokeWidth={2.05} className={className} />;
}

function MoonGlyph({ className }: { className?: string }) {
  return (
    <Moon
      size={13}
      strokeWidth={2.1}
      className={className}
      style={{ transform: "translate(0.6px, -0.6px)" }}
    />
  );
}

/**
 * A slider, not two buttons: the knob is dragged left for light and right for
 * dark, and the icon under the knob is the mode you are in. One tap toggles it,
 * arrow keys pick a side, and the new mode arrives as a circle from the knob.
 */
export function ThemeSwitch({
  className,
  label,
}: {
  className?: string;
  label?: string;
}) {
  const { theme, setTheme, toggle } = useTheme();
  const trackRef = useRef<HTMLButtonElement>(null);
  const [drag, setDrag] = useState<number | null>(null);
  const [maxX, setMaxX] = useState(34);
  const dragState = useRef({ startX: 0, startOffset: 0, moved: false });
  const isDark = theme === "dark";

  useEffect(() => {
    const measure = () => {
      const el = trackRef.current;
      if (!el) return;
      setMaxX(Math.max(0, el.clientWidth - KNOB - PAD * 2));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const restingX = isDark ? maxX : 0;
  const knobX = drag ?? restingX;

  const onPointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;
    el.setPointerCapture(event.pointerId);
    dragState.current = {
      startX: event.clientX,
      startOffset: restingX,
      moved: false,
    };
    setDrag(restingX);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (drag === null) return;
    const delta = event.clientX - dragState.current.startX;
    if (Math.abs(delta) > 3) dragState.current.moved = true;
    const next = Math.min(maxX, Math.max(0, dragState.current.startOffset + delta));
    setDrag(next);
  };

  const endDrag = useCallback(
    (event: React.PointerEvent<HTMLButtonElement>) => {
      if (drag === null) return;
      const el = trackRef.current;
      if (el?.hasPointerCapture(event.pointerId)) {
        el.releasePointerCapture(event.pointerId);
      }
      const target = drag > maxX / 2 ? "dark" : "light";
      setDrag(null);
      if (dragState.current.moved) {
        setTheme(target, trackRef.current);
      }
    },
    [drag, maxX, setTheme],
  );

  const onClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (dragState.current.moved) {
      dragState.current.moved = false;
      return;
    }
    toggle(event.currentTarget);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setTheme("light", trackRef.current);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setTheme("dark", trackRef.current);
    } else if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      toggle(trackRef.current);
    }
  };

  return (
    <button
      ref={trackRef}
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={label ?? "Dark mode"}
      data-theme-switch
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onClick={onClick}
      onKeyDown={onKeyDown}
      className={cn(
        "relative inline-flex h-[30px] w-[62px] shrink-0 cursor-grab touch-none items-center rounded-full",
        "border border-[var(--line-12)] bg-[var(--fill-8)]",
        "transition-[background,border-color,box-shadow] duration-300",
        "hover:border-[var(--line-25)] active:cursor-grabbing",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]",
        className,
      )}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-between px-[8.5px] text-[var(--fg-35)]"
      >
        <SunGlyph className={cn("transition-colors", !isDark && "text-[var(--accent)]")} />
        <MoonGlyph className={cn("transition-colors", isDark && "text-[var(--accent)]")} />
      </span>

      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute top-1/2 z-10 flex items-center justify-center rounded-full",
          "bg-[var(--knob)] text-[var(--accent)]",
          "shadow-[0_2px_8px_var(--shadow-mid)]",
          drag === null && "transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
        )}
        style={{
          width: KNOB,
          height: KNOB,
          left: PAD,
          transform: `translate(${knobX}px, -50%)`,
        }}
      >
        {isDark ? <MoonGlyph /> : <SunGlyph />}
      </span>
    </button>
  );
}
