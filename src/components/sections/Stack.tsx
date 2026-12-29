"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/animations/gsap";
import { buildNotes, stack } from "@/data/skills";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

export function Stack() {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from("[data-stack-item]", {
        y: 24,
        opacity: 0,
        duration: 0.55,
        stagger: 0.04,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 70%",
        },
      });

      gsap.from("[data-stack-portrait]", {
        y: 36,
        rotate: -4,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 65%",
        },
      });

      gsap.to("[data-stack-portrait]", {
        yPercent: -6,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: ref, dependencies: [reduced] },
  );

  return (
    <section
      id="stack"
      ref={ref}
      className="relative z-10 px-5 py-28 md:px-8 md:py-36"
    >
      <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div>
          <p className="mb-4 text-[11px] tracking-[0.28em] text-[var(--fg-55)] uppercase">
            05 | Stack
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-[var(--fg)]">
            Technologies I work with.
          </h2>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-[var(--fg-60)]">
            Tools I reach for when turning ideas into interfaces. Frontend first,
            with a solid backend foundation.
          </p>

          <div
            data-stack-portrait
            className="relative mt-12 hidden max-w-[280px] lg:block"
          >
            <div className="absolute -inset-3 -rotate-3 rounded-2xl border border-[var(--line-8)] bg-white/[0.02]" />
            <div className="relative rotate-1 rounded-2xl border border-[var(--line-12)] bg-[var(--surface)] p-5 shadow-[0_30px_70px_var(--shadow-mid)]">
              <p className="text-[10px] tracking-[0.24em] text-[var(--fg-45)] uppercase">
                Current focus
              </p>
              <p className="mt-3 font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-[var(--fg)]">
                {buildNotes.building}
              </p>
              <p className="mt-2 text-sm text-[var(--fg-55)]">
                {buildNotes.learning}
              </p>
              <div className="mt-5 h-px w-full bg-[var(--fill-10)]" />
              <p className="mt-4 font-[family-name:var(--font-hand)] text-lg text-[var(--hand)]/90">
                Tools shape ideas.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-10">
          {stack.map((group) => (
            <div key={group.label}>
              <p className="mb-4 text-[11px] tracking-[0.22em] text-[var(--fg-55)] uppercase">
                {group.label}
              </p>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {group.items.map((item) => (
                  <li
                    key={item}
                    data-stack-item
                    className="group relative overflow-hidden rounded-xl border border-[var(--line-12)] bg-[var(--fill-4)] px-4 py-4 transition-[transform,border-color,background,box-shadow] duration-300 hover:-translate-y-1 hover:border-[var(--accent)]/35 hover:bg-[var(--fill-5)] hover:shadow-[0_0_30px_var(--accent-8)]"
                  >
                    <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="text-sm font-medium text-[var(--fg-90)]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
