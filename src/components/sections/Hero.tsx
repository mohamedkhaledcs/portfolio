"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP } from "@/animations/gsap";
import { site } from "@/data/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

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
          { clipPath: "inset(12% 18% 12% 18%)", opacity: 0, duration: 1.1 },
          "-=0.85",
        )
        .from(
          "[data-hero-frame]",
          { scale: 1.12, opacity: 0, duration: 1.2 },
          "-=0.9",
        )
        .from(
          "[data-hero-float]",
          { y: 24, opacity: 0, duration: 0.7, stagger: 0.1 },
          "-=0.6",
        );

      const section = sectionRef.current;
      if (!section) return;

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

      const tilt = section.querySelector<HTMLElement>("[data-hero-tilt]");
      const glare = section.querySelector<HTMLElement>("[data-hero-glare]");

      const onMove = (e: MouseEvent) => {
        const rect = section.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        floats.forEach((el) => {
          const depth = Number(el.dataset.depth || 1);
          gsap.to(el, {
            x: x * 14 * depth,
            duration: 0.9,
            ease: "power2.out",
            overwrite: "auto",
          });
        });

        if (tilt) {
          gsap.to(tilt, {
            rotateY: x * 14,
            rotateX: -y * 10,
            transformPerspective: 1200,
            duration: 0.7,
            ease: "power2.out",
            overwrite: "auto",
          });
        }

        if (glare) {
          const gx = ((e.clientX - rect.left) / rect.width) * 100;
          const gy = ((e.clientY - rect.top) / rect.height) * 100;
          glare.style.setProperty("--glare-x", `${gx}%`);
          glare.style.setProperty("--glare-y", `${gy}%`);
          gsap.to(glare, { opacity: 1, duration: 0.4, overwrite: "auto" });
        }
      };

      const onLeave = () => {
        if (tilt) {
          gsap.to(tilt, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.9,
            ease: "power3.out",
          });
        }
        if (glare) {
          gsap.to(glare, { opacity: 0, duration: 0.5 });
        }
      };

      section.addEventListener("mousemove", onMove);
      section.addEventListener("mouseleave", onLeave);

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
        section.removeEventListener("mouseleave", onLeave);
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
            data-hero-tilt
            className="relative h-full w-full [transform-style:preserve-3d] will-change-transform"
          >
            <div
              data-hero-photo
              className="relative h-full w-full overflow-hidden rounded-[1.8rem] border border-white/12 bg-[#0c0c0c] shadow-[0_40px_120px_rgba(0,0,0,0.65)] will-change-transform"
            >
              <Image
                src="/images/mohamed/hero.webp"
                alt={`${site.name}, frontend developer`}
                fill
                priority
                sizes="(max-width: 768px) 85vw, 460px"
                quality={86}
                className="object-cover object-[50%_20%]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070707]/70 via-transparent to-black/10" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_25%_15%,rgba(255,255,255,0.10),transparent_55%)]" />
              <div
                data-hero-glare
                className="pointer-events-none absolute inset-0 opacity-0 mix-blend-soft-light"
                style={{
                  background:
                    "radial-gradient(340px circle at var(--glare-x, 50%) var(--glare-y, 40%), rgba(255,255,255,0.5), transparent 65%)",
                }}
              />
            </div>
            <div
              data-hero-frame
              className="pointer-events-none absolute -inset-3 rounded-[2.2rem] border border-white/10"
            />
          </div>

          <div
            data-hero-float
            data-depth="1.25"
            className="absolute bottom-[-6%] left-1 z-30 w-[42%] rotate-[-7deg] rounded-xl border border-white/14 bg-[#0d0d0d] p-1.5 shadow-[0_26px_60px_rgba(0,0,0,0.6)] md:-left-12 md:w-[38%]"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image
                src="/images/mohamed/wide.webp"
                alt={`${site.name} at an event`}
                fill
                sizes="220px"
                quality={78}
                className="object-cover object-[50%_38%]"
              />
            </div>
            <p className="px-1.5 pt-1.5 pb-0.5 font-[family-name:var(--font-hand)] text-[11px] text-[#f5d76e]/85">
              2026
            </p>
          </div>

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
