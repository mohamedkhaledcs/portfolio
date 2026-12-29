"use client";

import { useEffect, useState } from "react";
import { gsap } from "@/animations/gsap";
import { site } from "@/data/site";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

export function PageLoader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) {
      onDone();
      return;
    }

    const obj = { value: 0 };
    const tween = gsap.to(obj, {
      value: 100,
      duration: 1.35,
      ease: "power2.inOut",
      onUpdate: () => setProgress(Math.round(obj.value)),
      onComplete: () => {
        gsap.to("#page-loader", {
          opacity: 0,
          duration: 0.55,
          ease: "power2.inOut",
          onComplete: onDone,
        });
      },
    });

    return () => {
      tween.kill();
    };
  }, [onDone, reduced]);

  if (reduced) return null;

  return (
    <div
      id="page-loader"
      className="fixed inset-0 z-[10001] flex flex-col items-center justify-center bg-[var(--bg)]"
    >
      <p className="mb-8 text-[11px] tracking-[0.35em] text-[var(--fg-45)] uppercase">
        {site.name}
      </p>
      <div className="relative mb-6 h-14 w-14">
        <div className="absolute inset-0 animate-spin rounded-full border border-[var(--line-10)] border-t-[var(--accent)]/70" />
      </div>
      <p className="font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[var(--fg)] tabular-nums">
        {String(progress).padStart(2, "0")}
        <span className="text-lg text-[var(--fg-40)]">%</span>
      </p>
      <p className="mt-4 text-[11px] tracking-[0.2em] text-[var(--fg-35)] uppercase">
        Turning ideas into interfaces
      </p>
    </div>
  );
}
