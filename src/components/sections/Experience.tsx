"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/animations/gsap";
import { experience } from "@/data/experience";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

export function Experience() {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from("[data-exp-card]", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 70%",
        },
      });
    },
    { scope: ref, dependencies: [reduced] },
  );

  return (
    <section
      id="experience"
      ref={ref}
      className="relative z-10 px-5 py-28 md:px-8 md:py-36"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-12 max-w-xl">
          <p className="mb-4 text-[11px] tracking-[0.28em] text-white/55 uppercase">
            04 | Experience
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-[#f2f2f2]">
            Where I lead, teach and ship.
          </h2>
          <p className="mt-4 font-[family-name:var(--font-hand)] text-lg text-[#f5d76e]/85">
            Leading · Teaching · Building
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          {experience.map((item) => (
            <article
              key={item.id}
              data-exp-card
              className={`group flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-[border-color,background,transform] duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.035] ${
                item.rounds?.some((round) => round.detail) ? "md:col-span-2" : ""
              }`}
            >
              <div className="mb-5 flex items-center justify-between gap-3">
                <span className="text-[11px] tracking-[0.2em] text-white/45 uppercase">
                  {item.period}
                </span>
                <span className="rounded-full border border-white/12 px-2.5 py-1 text-[10px] tracking-[0.14em] text-white/55 uppercase transition-colors group-hover:border-[#7dd3fc]/35 group-hover:text-[#7dd3fc]/80">
                  {item.kind}
                </span>
              </div>

              <p className="text-[11px] tracking-[0.18em] text-white/55 uppercase">
                {item.organization}
              </p>
              <h3 className="mt-2 text-xl font-medium tracking-tight text-[#f2f2f2]">
                {item.role}
              </h3>
              <p className="mt-3 max-w-lg text-[14px] leading-relaxed text-white/58">
                {item.description}
              </p>

              {item.points.length > 0 && (
                <ul className="mt-4 space-y-1.5">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-[13px] leading-relaxed text-white/50"
                    >
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#7dd3fc]/60" />
                      {point}
                    </li>
                  ))}
                </ul>
              )}

              {item.rounds?.some((round) => round.detail) && (
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {item.rounds.map((round) => (
                    <li
                      key={round.label}
                      className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2.5"
                    >
                      <span className="text-[12px] tracking-[0.06em] text-[#ececec]">
                        {round.label}
                      </span>
                      {round.detail && (
                        <span className="text-[10px] tracking-[0.14em] text-white/40 uppercase">
                          {round.detail}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              )}

              <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                {item.topics.map((topic) => (
                  <li
                    key={topic}
                    className="rounded-full border border-white/12 px-2.5 py-1 text-[10px] tracking-[0.12em] text-white/55 uppercase"
                  >
                    {topic}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
