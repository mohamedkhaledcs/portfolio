"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/animations/gsap";
import { buildNotes } from "@/data/skills";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

export function AmbientBackground() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const root = rootRef.current;
    if (!root) return;

    const layers = root.querySelectorAll<HTMLElement>("[data-layer]");

    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      layers.forEach((layer) => {
        const depth = Number(layer.dataset.depth || 1);
        gsap.to(layer, {
          x: x * 16 * depth,
          y: y * 10 * depth,
          rotateY: x * 2 * depth,
          duration: 1.15,
          ease: "power2.out",
          overwrite: "auto",
        });
      });
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [reduced]);

  return (
    <div
      ref={rootRef}
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden
    >
      <div className="absolute inset-0 bg-[var(--bg)]" />
      <div className="absolute inset-0 bg-[image:var(--page-wash)]" />

      <div
        data-layer
        data-depth="0.3"
        className="absolute inset-0 opacity-[0.55]"
        style={{
          backgroundImage:
            "linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse at center, black 20%, transparent 75%)",
        }}
      />

      <div
        data-layer
        data-depth="0.6"
        className="absolute -top-24 left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,var(--ambient-glow),transparent_65%)] blur-3xl"
      />

      <div
        data-layer
        data-depth="0.45"
        className="absolute -bottom-48 -left-40 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,var(--ambient-glow-2),transparent_70%)] blur-3xl"
      />

    </div>
  );
}
