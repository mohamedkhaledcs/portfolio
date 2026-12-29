"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/animations/gsap";
import { journey } from "@/data/journey";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

export function Journey() {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;

      gsap.from("[data-journey-heading]", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: { trigger: ref.current, start: "top 70%" },
      });

      gsap.from("[data-journey-line]", {
        scaleY: 0,
        transformOrigin: "top",
        ease: "none",
        scrollTrigger: {
          trigger: "[data-journey-track]",
          start: "top 70%",
          end: "bottom 30%",
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-journey-item]").forEach((item) => {
        gsap.from(item, {
          x: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 80%",
          },
        });
      });
    },
    { scope: ref, dependencies: [reduced] },
  );

  return (
    <section
      id="journey"
      ref={ref}
      className="relative z-10 px-5 py-28 md:px-8 md:py-36"
    >
      <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="relative">
          <div data-journey-heading>
            <p className="mb-4 text-[11px] tracking-[0.28em] text-[var(--fg-55)] uppercase">
              06 | Journey
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-[var(--fg)]">
              A continuous learning story.
            </h2>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-[var(--fg-60)]">
              Not a resume timeline, just the path that shaped how I build.
            </p>
          </div>

          <div className="relative mt-12 hidden max-w-sm lg:block">
            <div className="rounded-2xl border border-[var(--line-10)] bg-white/[0.03] p-6 backdrop-blur-sm">
              <p className="text-[10px] tracking-[0.24em] text-[var(--fg-45)] uppercase">
                Right now
              </p>
              <ul className="mt-4 space-y-3 text-sm text-[var(--fg-70)]">
                <li className="flex items-baseline justify-between gap-4">
                  <span className="text-[var(--fg-45)]">Building</span>
                  <span className="text-right text-[var(--fg-90)]">
                    Frontend projects
                  </span>
                </li>
                <li className="flex items-baseline justify-between gap-4">
                  <span className="text-[var(--fg-45)]">Learning</span>
                  <span className="text-right text-[var(--fg-90)]">
                    Next.js and motion
                  </span>
                </li>
                <li className="flex items-baseline justify-between gap-4">
                  <span className="text-[var(--fg-45)]">Open to</span>
                  <span className="text-right text-[var(--fg-90)]">
                    Frontend roles
                  </span>
                </li>
                <li className="flex items-baseline justify-between gap-4">
                  <span className="text-[var(--fg-45)]">Based in</span>
                  <span className="text-right text-[var(--fg-90)]">
                    Obour, Egypt
                  </span>
                </li>
              </ul>
            </div>
            <p className="absolute -right-3 -bottom-6 rotate-[-6deg] font-[family-name:var(--font-hand)] text-lg text-[var(--hand)]/80">
              Progress, not perfection.
            </p>
          </div>
        </div>

        <div data-journey-track className="relative pl-6 md:pl-8">
          <div className="absolute top-2 bottom-2 left-[7px] w-px bg-[var(--fill-10)] md:left-[9px]" />
          <div
            data-journey-line
            className="absolute top-2 bottom-2 left-[7px] w-px origin-top bg-[linear-gradient(to_bottom,var(--accent),var(--accent-15))] md:left-[9px]"
          />

          <ol className="space-y-10 md:space-y-12">
            {journey.map((item, index) => (
              <li
                key={item.id}
                data-journey-item
                className="relative grid gap-2 md:grid-cols-[140px_1fr] md:gap-8"
              >
                <div className="absolute top-1.5 -left-[21px] h-2.5 w-2.5 rounded-full border border-[var(--accent)]/70 bg-[var(--bg)] md:-left-[23px]" />
                <p className="font-[family-name:var(--font-display)] text-sm tracking-[0.12em] text-[var(--accent)]/80 uppercase">
                  {item.period}
                </p>
                <div>
                  <h3 className="text-xl font-medium tracking-tight text-[var(--fg)] md:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-lg text-[14px] leading-relaxed text-[var(--fg-58)]">
                    {item.summary}
                  </p>
                  {index === journey.length - 1 && (
                    <span className="mt-3 inline-block rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/08 px-3 py-1 text-[10px] tracking-[0.16em] text-[var(--accent)] uppercase">
                      Current
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
