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

      // The thread reads the section's own geometry, so it fills on the way
      // down and gives the light back on the way up, whatever drives the scroll.
      const section = ref.current;
      const fill = section?.querySelector<HTMLElement>("[data-exp-fill]");
      const head = section?.querySelector<HTMLElement>("[data-exp-head]");
      const items = gsap.utils.toArray<HTMLElement>("[data-exp-card]");

      const clamp = (value: number, min: number, max: number) =>
        Math.min(max, Math.max(min, value));

      let frame = 0;
      const paint = () => {
        frame = 0;
        if (!section) return;
        const rect = section.getBoundingClientRect();
        const vh = window.innerHeight;
        const start = vh * 0.82;
        const end = vh * 0.55 - rect.height;
        const span = start - end || 1;
        const progress = clamp((start - rect.top) / span, 0, 1);

        if (fill) fill.style.transform = `scaleY(${progress})`;
        if (head) {
          head.style.top = `${progress * 100}%`;
          head.style.opacity = progress > 0.004 && progress < 0.996 ? "1" : "0";
        }

        items.forEach((card) => {
          const box = card.getBoundingClientRect();
          const live = box.top < vh * 0.86 && box.bottom > vh * 0.24;
          const next = live ? "true" : "false";
          if (card.dataset.live !== next) card.dataset.live = next;
        });
      };

      const schedule = () => {
        if (frame) return;
        frame = requestAnimationFrame(paint);
      };

      paint();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      window.addEventListener("load", schedule);

      return () => {
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        window.removeEventListener("load", schedule);
        if (frame) cancelAnimationFrame(frame);
      };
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
          <p className="mb-4 text-[11px] tracking-[0.28em] text-[var(--fg-55)] uppercase">
            04 | Experience
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-[var(--fg)]">
            Where I lead, teach and ship.
          </h2>
          <p className="mt-4 font-[family-name:var(--font-hand)] text-lg text-[var(--hand)]/85">
            Leading · Teaching · Building
          </p>
        </div>

        <div className="relative md:pl-9">
          <div
            aria-hidden
            className="pointer-events-none absolute top-1 bottom-1 left-0 hidden w-px md:block"
          >
            <span className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,var(--line-20),transparent)]" />
            <span
              data-exp-fill
              className="absolute inset-x-0 top-0 h-full origin-top bg-[linear-gradient(to_bottom,var(--accent),var(--accent-45))]"
              style={{ transform: "scaleY(0)" }}
            />
            <span
              data-exp-head
              className="absolute left-1/2 h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)] opacity-0 shadow-[0_0_14px_var(--accent-75)]"
              style={{ top: "0%" }}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2 md:gap-5">
            {experience.map((item, index) => (
              <div
                key={item.id}
                className={`relative ${item.parts ? "md:col-span-2" : ""}`}
              >
              <article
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
                className={`group relative flex flex-col overflow-hidden rounded-2xl border border-[var(--line-10)] bg-[var(--fill-4)] p-6 will-change-transform transition-[border-color,background,box-shadow] duration-700 hover:border-[var(--accent)]/35 hover:bg-[var(--fill-5)] hover:shadow-[0_24px_60px_var(--shadow-mid)] data-[live=true]:border-[var(--accent)]/22 data-[live=true]:bg-[var(--fill-5)] data-[live=true]:shadow-[0_24px_60px_var(--shadow-mid)] ${
                  item.rounds?.some((round) => round.detail) ? "md:col-span-2" : ""
                } h-full`}
              >
                <span
                  aria-hidden
                  data-exp-glow
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(420px circle at var(--mx) var(--my), var(--accent-10), transparent 60%)",
                  }}
                />

                <span
                  aria-hidden
                  data-exp-line
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,var(--accent-75),var(--accent-5))] opacity-25 transition-opacity duration-700 group-hover:opacity-70 group-data-[live=true]:opacity-70"
                />

                <span
                  aria-hidden
                  className="pointer-events-none absolute right-5 bottom-4 font-[family-name:var(--font-display)] text-[44px] leading-none font-semibold text-[var(--fg-8)] transition-colors duration-700 group-hover:text-[var(--accent)]/20 group-data-[live=true]:text-[var(--accent)]/15"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div
                  data-exp-inner
                  className="relative mb-5 flex items-center justify-between gap-3"
                >
                  <span className="text-[11px] tracking-[0.2em] text-[var(--fg-45)] uppercase">
                    {item.period}
                  </span>
                  <span className="rounded-full border border-[var(--line-12)] px-2.5 py-1 text-[10px] tracking-[0.14em] text-[var(--fg-55)] uppercase transition-[border-color,color,background] duration-500 group-hover:border-[var(--accent)]/45 group-hover:bg-[var(--accent)]/10 group-hover:text-[var(--accent-soft)]">
                    {item.kind}
                  </span>
                </div>

                <div data-exp-inner className="relative">
                  <p className="text-[11px] tracking-[0.18em] text-[var(--fg-55)] uppercase">
                    {item.organization}
                  </p>
                  <h3 className="mt-2 text-xl font-medium tracking-tight text-[var(--fg)]">
                    {item.role}
                  </h3>
                  <p className="mt-3 max-w-lg text-[14px] leading-relaxed text-[var(--fg-58)]">
                    {item.description}
                  </p>

                  {item.points.length > 0 && (
                    <ul className="mt-4 space-y-1.5">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[var(--fg-50)]"
                        >
                          <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]/60 transition-transform duration-500 group-hover:scale-150" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}

                  {item.parts && (
                    <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {item.parts.map((part, i) => (
                        <li
                          key={part.label}
                          style={{ transitionDelay: `${i * 50}ms` }}
                          className={`relative overflow-hidden rounded-xl border px-3 py-3 transition-[border-color,background,transform] duration-500 group-hover:-translate-y-0.5 ${
                            part.mine
                              ? "border-[var(--accent)]/40 bg-[var(--accent)]/8"
                              : "border-[var(--line-10)] bg-[var(--fill-4)] group-hover:border-[var(--accent)]/25"
                          }`}
                        >
                          <span className="flex items-center gap-1.5 text-[10px] tracking-[0.18em] uppercase">
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                part.mine ? "bg-[var(--accent)]" : "bg-[var(--fg-25)]"
                              }`}
                            />
                            <span
                              className={
                                part.mine ? "text-[var(--accent-soft)]" : "text-[var(--fg-45)]"
                              }
                            >
                              {part.label}
                            </span>
                          </span>
                          <span className="mt-1.5 block text-[13px] leading-snug text-[var(--fg-85)]">
                            {part.detail}
                          </span>
                          {part.mine && (
                            <span className="mt-2 inline-block rounded-full border border-[var(--accent)]/35 px-2 py-0.5 text-[9px] tracking-[0.16em] text-[var(--accent-soft)] uppercase">
                              Mine
                            </span>
                          )}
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
                          className="flex items-center justify-between gap-2 rounded-xl border border-[var(--line-10)] bg-[var(--fill-4)] px-3 py-2.5 transition-[border-color,background,transform] duration-500 group-hover:translate-x-0.5 group-hover:border-[var(--accent)]/25 group-hover:bg-[var(--fill-8)]"
                        >
                          <span className="text-[12px] tracking-[0.06em] text-[var(--fg-90)]">
                            {round.label}
                          </span>
                          {round.detail && (
                            <span className="text-[10px] tracking-[0.14em] text-[var(--fg-40)] uppercase">
                              {round.detail}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <ul className="relative mt-auto flex flex-wrap gap-2 pt-6 pr-14">
                  {item.topics.map((topic, i) => (
                    <li
                      key={topic}
                      style={{ transitionDelay: `${i * 40}ms` }}
                      className="rounded-full border border-[var(--line-12)] px-2.5 py-1 text-[10px] tracking-[0.12em] text-[var(--fg-55)] uppercase transition-[border-color,color,transform,background] duration-500 group-hover:-translate-y-0.5 group-hover:border-[var(--accent)]/30 group-hover:bg-[var(--accent)]/5 group-hover:text-[var(--fg-80)]"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
              </article>

                {item.parts && (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute bottom-0 left-1/2 hidden -translate-x-1/2 translate-y-1/2 md:flex md:h-11 md:w-11 md:items-center md:justify-center"
                  >
                    <span className="absolute h-11 w-11 rounded-full border border-[var(--accent)]/35 bg-[var(--bg)] shadow-[0_0_30px_var(--accent-25)]" />
                    <span className="absolute h-1.5 w-1.5 rounded-full bg-[var(--accent)] shadow-[0_0_12px_var(--accent-75)]" />
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
