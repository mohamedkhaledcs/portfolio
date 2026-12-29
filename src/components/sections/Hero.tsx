"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP } from "@/animations/gsap";
import { site } from "@/data/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const [photoOpen, setPhotoOpen] = useState(false);

  useGSAP(
    () => {
      if (reduced) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-hero-kicker]", { y: 24, opacity: 0, duration: 0.7 })
        .from(
          "[data-hero-title] span",
          { y: 80, opacity: 0, duration: 0.9, stagger: 0.08 },
          "-=0.35",
        )
        .from(
          "[data-hero-role]",
          { y: 28, opacity: 0, duration: 0.7 },
          "-=0.5",
        )
        .from("[data-hero-sub]", { y: 20, opacity: 0, duration: 0.6 }, "-=0.45")
        .from("[data-hero-cta]", { y: 16, opacity: 0, duration: 0.55 }, "-=0.3")
        .from(
          "[data-hero-visual]",
          { opacity: 0, duration: 0.8 },
          "-=0.85",
        )
        .from(
          "[data-hero-float]",
          { y: 24, opacity: 0, duration: 0.7, stagger: 0.1 },
          "-=0.6",
        );

      const section = sectionRef.current;
      if (!section) return;

      const reveal = gsap.timeline({ delay: 1.55 });
      reveal
        .fromTo(
          "[data-hero-curtain]",
          { yPercent: 0 },
          {
            yPercent: 101,
            duration: 0.95,
            ease: "power3.inOut",
            stagger: 0.065,
          },
        )
        .from(
          "[data-hero-kenburns]",
          { scale: 1.16, duration: 1.7, ease: "power2.out" },
          "-=0.6",
        )
        .fromTo(
          "[data-hero-frame]",
          { scale: 1.1, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.1, ease: "power3.out" },
          "-=1.3",
        );

      gsap.fromTo(
        "[data-hero-kenburns]",
        { scale: 1.02, xPercent: 0.6, yPercent: -0.6 },
        {
          scale: 1.09,
          xPercent: -1.4,
          yPercent: 1.4,
          duration: 18,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
          delay: 3.2,
          immediateRender: false,
        },
      );

      gsap.fromTo(
        "[data-hero-sweep]",
        { xPercent: -140, opacity: 0 },
        {
          xPercent: 240,
          opacity: 1,
          duration: 2,
          ease: "power2.inOut",
          repeat: -1,
          repeatDelay: 6.5,
          delay: 3,
          immediateRender: false,
        },
      );



      const floats = gsap.utils.toArray<HTMLElement>("[data-hero-float]");
      floats.forEach((el, i) => {
        const depth = Number(el.dataset.depth || 1);
        gsap.to(el, {
          y: (i % 2 === 0 ? 1 : -1) * 8 * depth,
          duration: 3.4 + i * 0.35,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      });

      const onMove = (e: MouseEvent) => {
        const rect = section.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        floats.forEach((el) => {
          const depth = Number(el.dataset.depth || 1);
          gsap.to(el, {
            x: x * 14 * depth,
            duration: 0.9,
            ease: "power2.out",
            overwrite: "auto",
          });
        });
      };

      section.addEventListener("mousemove", onMove);

      // The photo stays with you: it drifts and settles instead of fading out.
      gsap.fromTo(
        "[data-hero-photo]",
        { yPercent: 0, scale: 1 },
        {
          yPercent: -8,
          scale: 1.04,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        },
      );

      gsap.fromTo(
        "[data-hero-glow]",
        { opacity: 0.55 },
        {
          opacity: 0.9,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 1,
          },
        },
      );

      return () => {
        section.removeEventListener("mousemove", onMove);
      };
    },
    { scope: sectionRef, dependencies: [reduced] },
  );

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-end overflow-hidden pt-24 pb-10 md:items-center md:pb-0"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] items-center gap-10 px-5 md:grid-cols-[1.05fr_0.95fr] md:gap-6 md:px-8">
        <div className="relative z-20 max-w-xl">
          <p
            data-hero-kicker
            className="mb-5 text-[11px] tracking-[0.28em] text-white/55 uppercase"
          >
            01 | Hero
          </p>

          <h1
            data-hero-title
            className="font-[family-name:var(--font-display)] text-[clamp(2.8rem,8vw,6.5rem)] leading-[0.9] font-semibold tracking-[-0.04em] text-[#f4f4f4]"
          >
            <span className="block">{site.name.split(" ")[0]}</span>
            <span className="block text-white/90">
              {site.name.split(" ")[1]}
            </span>
          </h1>

          <p
            data-hero-role
            className="mt-5 font-[family-name:var(--font-display)] text-[clamp(1.05rem,2.6vw,2.15rem)] font-medium tracking-[-0.02em] text-[#d8d8d8]"
          >
            FRONTEND{" "}
            <span className="inline max-[360px]:block">DEVELOPER</span>
          </p>

          <p
            data-hero-sub
            className="mt-5 max-w-md text-[15px] leading-relaxed text-white/60"
          >
            {site.tagline}
          </p>

          <div data-hero-cta className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton href="#work">Explore Work</MagneticButton>
            <a
              href="#about"
              className="inline-flex items-center gap-1 text-[12px] tracking-[0.16em] text-white/55 uppercase transition-colors hover:text-white/85"
            >
              About me <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="mt-12 flex gap-8 border-t border-white/10 pt-6 text-[11px] tracking-[0.16em] text-white/50 uppercase">
            <div>
              <div className="mb-1 text-white/75">2027</div>
              Graduation
            </div>
            <div>
              <div className="mb-1 text-white/75">CS</div>
              Student
            </div>
            <div>
              <div className="mb-1 text-white/75">8</div>
              Projects
            </div>
          </div>
        </div>

        <div
          data-hero-visual
          className="relative mx-auto aspect-[3/4] w-full max-w-[340px] md:aspect-[4/5] md:max-w-none"
        >
          <div
            data-hero-glow
            className="pointer-events-none absolute -inset-6 rounded-[2.6rem] bg-[radial-gradient(ellipse_at_60%_25%,rgba(125,211,252,0.22),transparent_62%)] blur-2xl"
            aria-hidden
          />

          <div
            data-hero-float
            data-depth="0.7"
            className="absolute top-[10%] left-[-4%] z-20 hidden rounded-xl border border-white/12 bg-[#0c0c0c]/85 px-3 py-2 font-mono text-[10px] text-white/55 backdrop-blur-md md:block"
          >
            {`const developer = {`}
            <br />
            {`  focus: "Frontend"`}
            <br />
            {`}`}
          </div>

          <div
            data-hero-float
            data-depth="1.1"
            className="absolute top-[6%] right-[2%] z-20 rotate-3 rounded-lg border border-white/12 bg-white/[0.045] px-3 py-2 text-[10px] tracking-[0.14em] text-white/55 uppercase backdrop-blur-sm"
          >
            React · Next.js · Craft
          </div>

          <div
            data-hero-photo
            role="button"
            tabIndex={0}
            aria-pressed={photoOpen}
            aria-label={
              photoOpen
                ? "Close the photo details"
                : "Open the photo details"
            }
            onClick={() => setPhotoOpen((value) => !value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setPhotoOpen((value) => !value);
              }
            }}
            className="group/photo relative h-full w-full cursor-pointer overflow-hidden rounded-[1.8rem] border border-white/12 bg-[#0c0c0c] shadow-[0_40px_120px_rgba(0,0,0,0.65)] transition-[border-color,box-shadow] duration-500 will-change-transform hover:border-white/25 focus-visible:border-white/40"
          >
            <div data-hero-kenburns className="absolute inset-0 will-change-transform">
              <Image
                src="/images/mohamed/hero.webp"
                alt={`${site.name}, frontend developer`}
                fill
                priority
                sizes="(max-width: 768px) 85vw, 460px"
                quality={86}
                className="object-cover object-[50%_18%] transition-transform duration-[1200ms] ease-out group-hover/photo:scale-[1.045]"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070707]/70 via-transparent to-black/10" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_25%_15%,rgba(255,255,255,0.10),transparent_55%)]" />

            <div
              data-hero-curtains
              className={`pointer-events-none absolute inset-0 z-10 flex ${reduced ? "hidden" : ""}`}
              aria-hidden
            >
              {Array.from({ length: 7 }).map((_, i) => (
                <span
                  key={i}
                  data-hero-curtain
                  className="h-full flex-1 bg-[#080808]"
                />
              ))}
            </div>

            <div
              className={`pointer-events-none absolute inset-0 z-20 bg-[#050505] transition-opacity duration-500 ${
                photoOpen ? "opacity-55" : "opacity-0"
              }`}
              aria-hidden
            />

            <div
              className={`pointer-events-none absolute inset-x-0 bottom-0 z-30 p-4 transition-all duration-500 ease-out md:p-5 ${
                photoOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-5 opacity-0"
              }`}
            >
              <div className="rounded-xl border border-white/15 bg-[#0a0a0a]/88 p-4 backdrop-blur-md">
                <p className="text-[10px] tracking-[0.22em] text-[#7dd3fc]/85 uppercase">
                  Frontend Developer
                </p>
                <p className="mt-1.5 font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-[#f4f4f4]">
                  Open to frontend roles
                </p>
                <p className="mt-1 text-[12px] text-white/55">
                  React, Next.js, TypeScript · Obour, Egypt
                </p>
              </div>
            </div>

            <div
              className={`pointer-events-none absolute bottom-4 left-4 z-30 hidden rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-[10px] tracking-[0.16em] text-white/70 uppercase backdrop-blur-sm transition-opacity duration-300 md:block ${
                photoOpen ? "opacity-0" : "opacity-100"
              }`}
              aria-hidden
            >
              Click for details
            </div>

            <div
              data-hero-sweep
              className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[55%] opacity-0"
              style={{
                background:
                  "linear-gradient(100deg, transparent 0%, rgba(255,255,255,0.14) 45%, rgba(255,255,255,0.02) 62%, transparent 100%)",
              }}
              aria-hidden
            />
          </div>

          <div
            data-hero-frame
            className="pointer-events-none absolute -inset-3 rounded-[2.2rem] border border-white/10"
          />

          <p
            data-hero-float
            data-depth="0.9"
            className="pointer-events-none absolute right-[6%] bottom-[10%] z-20 -rotate-2 font-[family-name:var(--font-hand)] text-lg text-[#f5d76e]/90 md:text-xl"
          >
            Turn ideas into interfaces
          </p>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#070707] to-transparent" />
    </section>
  );
}
