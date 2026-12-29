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

      const cards = gsap.utils.toArray<HTMLElement>("[data-exp-card]");

      // The entrance: each card rises, tips back and comes into focus.
      gsap.from(cards, {
        y: 72,
        opacity: 0,
        rotateX: 9,
        transformPerspective: 900,
        filter: "blur(8px)",
        duration: 1,
        stagger: 0.13,
        ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 72%" },
      });

      // The hairline on each card draws itself, left to right.
      gsap.from("[data-exp-line]", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.1,
        stagger: 0.13,
        ease: "power3.inOut",
        scrollTrigger: { trigger: ref.current, start: "top 72%" },
      });

      // A quiet thread that ties one card to the next as the section scrolls.
      gsap.fromTo(
        "[data-exp-thread]",
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: "top center",
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 60%",
            end: "bottom 70%",
            scrub: 0.6,
          },
        },
      );
    },
    { scope: ref, dependencies: [reduced] },
  );

  const lift = (card: HTMLElement, on: boolean) => {
    if (reduced) return;
    gsap.to(card, {
      y: on ? -8 : 0,
      scale: on ? 1.012 : 1,
      duration: 0.55,
      ease: on ? "power3.out" : "power2.out",
      overwrite: "auto",
    });
    const inner = card.querySelectorAll<HTMLElement>("[data-exp-inner]");
    if (inner.length) {
      gsap.to(inner, {
        y: on ? -2 : 0,
        duration: 0.5,
        stagger: on ? 0.04 : 0,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  };

  const track = (event: React.PointerEvent<HTMLElement>) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
    card.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height) * 100}%`);
  };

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

        <div className="relative">
          <span
            data-exp-thread
            aria-hidden
            className="pointer-events-none absolute top-2 bottom-2 left-0 hidden w-px bg-[linear-gradient(to_bottom,transparent,rgba(125,211,252,0.35),transparent)] md:block"
          />

          <div className="grid gap-4 md:grid-cols-2 md:gap-5">
            {experience.map((item, index) => (
              <article
                key={item.id}
                data-exp-card
                onPointerMove={track}
                onPointerEnter={(event) => lift(event.currentTarget, true)}
                onPointerLeave={(event) => lift(event.currentTarget, false)}
                style={
                  {
                    "--mx": "50%",
                    "--my": "0%",
                  } as React.CSSProperties
                }
                className={`group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 will-change-transform transition-[border-color,background,box-shadow] duration-500 hover:border-[#7dd3fc]/35 hover:bg-white/[0.045] hover:shadow-[0_24px_60px_rgba(0,0,0,0.45)] ${
                  item.rounds?.some((round) => round.detail) ? "md:col-span-2" : ""
                }`}
              >
                <span
                  aria-hidden
                  data-exp-glow
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(420px circle at var(--mx) var(--my), rgba(125,211,252,0.10), transparent 60%)",
                  }}
                />

                <span
                  aria-hidden
                  data-exp-line
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,rgba(125,211,252,0.75),rgba(125,211,252,0.05))] opacity-60"
                />

                <span
                  aria-hidden
                  className="pointer-events-none absolute right-5 bottom-4 font-[family-name:var(--font-display)] text-[44px] leading-none font-semibold text-white/[0.05] transition-colors duration-500 group-hover:text-[#7dd3fc]/20"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div
                  data-exp-inner
                  className="relative mb-5 flex items-center justify-between gap-3"
                >
                  <span className="text-[11px] tracking-[0.2em] text-white/45 uppercase">
                    {item.period}
                  </span>
                  <span className="rounded-full border border-white/12 px-2.5 py-1 text-[10px] tracking-[0.14em] text-white/55 uppercase transition-[border-color,color,background] duration-500 group-hover:border-[#7dd3fc]/45 group-hover:bg-[#7dd3fc]/10 group-hover:text-[#bfe9ff]">
                    {item.kind}
                  </span>
                </div>

                <div data-exp-inner className="relative">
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
                          <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#7dd3fc]/60 transition-transform duration-500 group-hover:scale-150" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.rounds?.some((round) => round.detail) && (
                    <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                      {item.rounds.map((round, i) => (
                        <li
                          key={`${round.label}-${i}`}
                          style={{ transitionDelay: `${i * 45}ms` }}
                          className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.02] px-3 py-2.5 transition-[border-color,background,transform] duration-500 group-hover:translate-x-0.5 group-hover:border-[#7dd3fc]/25 group-hover:bg-white/[0.05]"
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
                </div>

                <ul className="relative mt-auto flex flex-wrap gap-2 pt-6">
                  {item.topics.map((topic, i) => (
                    <li
                      key={topic}
                      style={{ transitionDelay: `${i * 40}ms` }}
                      className="rounded-full border border-white/12 px-2.5 py-1 text-[10px] tracking-[0.12em] text-white/55 uppercase transition-[border-color,color,transform,background] duration-500 group-hover:-translate-y-0.5 group-hover:border-[#7dd3fc]/30 group-hover:bg-[#7dd3fc]/5 group-hover:text-white/80"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
