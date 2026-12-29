"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/animations/gsap";
import { journey } from "@/data/journey";
import { csFoundations } from "@/data/skills";
import { site } from "@/data/site";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

export function About() {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from("[data-about-reveal]", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 70%",
        },
      });

      gsap.fromTo(
        "[data-about-img]",
        { clipPath: "inset(8% 8% 8% 8%)", scale: 1.08 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 72%",
          },
        },
      );

      gsap.to("[data-about-img] img", {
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
      id="about"
      ref={ref}
      className="relative z-10 px-5 py-28 md:px-8 md:py-36"
    >
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div data-about-reveal className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-6 rounded-full bg-[radial-gradient(circle,var(--ambient-glow),transparent_70%)] blur-2xl" />
          <div
            data-about-img
            className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-[var(--line-10)] bg-[var(--surface)]"
          >
            <Image
              src="/images/mohamed/about.webp"
              alt={`${site.name} portrait`}
              fill
              sizes="(max-width: 1024px) 90vw, 380px"
              quality={84}
              className="object-cover object-[50%_28%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)]/75 via-transparent to-black/10" />
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-soft-light"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
              }}
            />
          </div>
          <p className="absolute -right-2 bottom-10 rotate-[-8deg] font-[family-name:var(--font-hand)] text-lg text-[var(--hand)]/85 md:text-xl">
            Same curiosity, deeper perspective.
          </p>
        </div>

        <div>
          <p
            data-about-reveal
            className="mb-4 text-[11px] tracking-[0.28em] text-[var(--fg-55)] uppercase"
          >
            03 | About
          </p>
          <h2
            data-about-reveal
            className="max-w-xl font-[family-name:var(--font-display)] text-[clamp(2rem,4.5vw,3.6rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-[var(--fg)]"
          >
            A CS student who builds for the web.
          </h2>
          <div
            data-about-reveal
            className="mt-6 max-w-xl space-y-4 text-[15px] leading-relaxed text-[var(--fg-60)]"
          >
            <p>
              I&apos;m {site.name}, a Computer Science student in Obour who
              builds for the web. I like interfaces that stay quiet, pages that
              load fast, and code that someone else can read six months later.
            </p>
            <p>
              I&apos;ve shipped client work with Next.js and Supabase, and spent
              time on the backend with C# and .NET. That mix is why I think about
              the whole flow, not only the screen.
            </p>
          </div>

          <div
            data-about-reveal
            className="mt-10 rounded-2xl border border-[var(--line-12)] bg-white/[0.03] p-5 backdrop-blur-sm md:p-6"
          >
            <p className="mb-4 text-[11px] tracking-[0.22em] text-[var(--fg-55)] uppercase">
              CS Foundation
            </p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {csFoundations.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm text-[var(--fg-90)]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]/75" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div data-about-reveal className="mt-6 rounded-2xl border border-[var(--line-12)] bg-white/[0.02] p-5 md:p-6">
            <p className="mb-5 text-[11px] tracking-[0.22em] text-[var(--fg-55)] uppercase">
              The path so far
            </p>
            <ol className="space-y-4">
              {journey.map((item) => (
                <li
                  key={item.id}
                  className="grid gap-1 sm:grid-cols-[92px_1fr] sm:gap-4"
                >
                  <span className="text-[10px] tracking-[0.16em] text-[var(--accent)]/75 uppercase">
                    {item.period}
                  </span>
                  <span>
                    <span className="text-sm font-medium text-[var(--fg-90)]">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-[13px] leading-relaxed text-[var(--fg-50)]">
                      {item.summary}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
