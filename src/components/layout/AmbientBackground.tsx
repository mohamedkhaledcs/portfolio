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
      <div className="absolute inset-0 bg-[#070707]" />

      <div
        data-layer
        data-depth="0.3"
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse at center, black 20%, transparent 75%)",
        }}
      />

      <div
        data-layer
        data-depth="0.6"
        className="absolute -top-24 left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(56,120,180,0.14),transparent_65%)] blur-3xl"
      />

      <div
        data-layer
        data-depth="0.9"
        className="absolute top-[18%] right-[8%] hidden w-56 overflow-hidden rounded-xl border border-white/10 bg-[#0c0c0c]/80 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-sm md:block"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
          <span className="text-[10px] tracking-[0.16em] text-white/50 uppercase">
            Interface
          </span>
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7dd3fc]/55 opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#7dd3fc]/80" />
          </span>
        </div>
        <div className="space-y-2 p-3 font-mono text-[10px] text-white/40">
          <div>const focus = &quot;frontend&quot;;</div>
          <div>build(ideas → interfaces);</div>
          <div className="text-[#7dd3fc]/70">await craft();</div>
        </div>
      </div>

      <div
        data-layer
        data-depth="1.05"
        className="group pointer-events-none absolute bottom-[8%] left-[2%] hidden w-[210px] -rotate-6 opacity-80 overflow-hidden rounded-xl border border-white/12 bg-[#0d0d0d]/90 shadow-[0_24px_60px_rgba(0,0,0,0.5)] backdrop-blur-md 2xl:block"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-3.5 py-2.5">
          <span className="text-[10px] tracking-[0.2em] text-white/55 uppercase">
            Build Notes
          </span>
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#7dd3fc]/50 opacity-50" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#7dd3fc]" />
          </span>
        </div>
        <div className="space-y-3 px-3.5 py-3.5">
          <div>
            <p className="text-[9px] tracking-[0.18em] text-white/45 uppercase">
              Current Focus
            </p>
            <p className="mt-1 text-[12px] text-[#ececec]">{buildNotes.focus}</p>
          </div>
          <div>
            <p className="text-[9px] tracking-[0.18em] text-white/45 uppercase">
              Building
            </p>
            <p className="mt-1 text-[12px] text-[#e4e4e4]">
              {buildNotes.building}
            </p>
          </div>
          <div>
            <p className="text-[9px] tracking-[0.18em] text-white/45 uppercase">
              Learning
            </p>
            <p className="mt-1 text-[12px] text-[#e4e4e4]">
              {buildNotes.learning}
            </p>
          </div>
          <div className="h-px w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[68%] rounded-full bg-[linear-gradient(90deg,#7dd3fc88,#7dd3fc)]" />
          </div>
        </div>
      </div>

      <div
        data-layer
        data-depth="0.5"
        className="absolute right-[18%] bottom-[12%] h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.045),transparent_70%)] blur-2xl"
      />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(7,7,7,0.65)_100%)]" />
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
