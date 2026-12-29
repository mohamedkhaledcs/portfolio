"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/animations/gsap";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced || !barRef.current) return;

    const bar = barRef.current;
    const state = { value: 0 };

    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const next = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      gsap.to(state, {
        value: next,
        duration: 0.45,
        ease: "power2.out",
        overwrite: true,
        onUpdate: () => {
          bar.style.transform = `scaleX(${state.value})`;
        },
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-transparent"
      aria-hidden
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[var(--accent)]/70 via-[var(--accent)]/45 to-transparent"
      />
    </div>
  );
}
