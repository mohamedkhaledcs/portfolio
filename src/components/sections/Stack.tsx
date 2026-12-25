"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/animations/gsap";
import { stack } from "@/data/skills";
import { site } from "@/data/site";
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
          <p className="mb-4 text-[11px] tracking-[0.28em] text-white/55 uppercase">
            05 | Stack
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-[#f2f2f2]">
            Technologies I work with.
          </h2>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/60">
            Tools I reach for when turning ideas into interfaces. Frontend first,
            with a solid backend foundation.
          </p>

          <div
            data-stack-portrait
            className="relative mt-12 hidden max-w-[240px] lg:block"
          >
            <div className="absolute -inset-3 -rotate-3 rounded-2xl border border-white/8 bg-white/[0.02]" />
            <div className="group relative aspect-[4/5] rotate-2 overflow-hidden rounded-2xl border border-white/12 bg-[#0c0c0c] shadow-[0_30px_70px_rgba(0,0,0,0.45)] transition-transform duration-500 hover:rotate-0">
              <Image
                src="/images/portraits/stack-glasses.png"
                alt={`${site.name} wearing glasses`}
                fill
                sizes="240px"
                quality={80}
                className="object-cover object-[50%_20%] transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070707]/70 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-[10px] tracking-[0.2em] text-white/55 uppercase">
                  Personality
                </p>
                <p className="mt-1 font-[family-name:var(--font-hand)] text-lg text-[#f5d76e]/90">
                  Tools shape ideas.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-10">
          {stack.map((group) => (
            <div key={group.label}>
              <p className="mb-4 text-[11px] tracking-[0.22em] text-white/55 uppercase">
                {group.label}
              </p>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {group.items.map((item) => (
                  <li
                    key={item}
                    data-stack-item
                    className="group relative overflow-hidden rounded-xl border border-white/12 bg-white/[0.025] px-4 py-4 transition-[transform,border-color,background,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#7dd3fc]/35 hover:bg-white/[0.045] hover:shadow-[0_0_30px_rgba(125,211,252,0.08)]"
                  >
                    <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#7dd3fc]/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <span className="text-sm font-medium text-[#ececec]">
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
