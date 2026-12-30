"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP } from "@/animations/gsap";
import { site } from "@/data/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useIsTouch, usePrefersReducedMotion } from "@/hooks/useMediaQuery";

const SPOT_REST = 0;
const SPOT_OPEN = 1400;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const duotoneRef = useRef<HTMLDivElement>(null);
  const shockRef = useRef<HTMLDivElement>(null);
  const exitRef = useRef({ x: 50, y: 42 });

  const reduced = usePrefersReducedMotion();
  const isTouch = useIsTouch();

  const [hovered, setHovered] = useState(false);
  const [locked, setLocked] = useState(false);

  const active = hovered || locked;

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
        .from("[data-hero-role]", { y: 28, opacity: 0, duration: 0.7 }, "-=0.5")
        .from("[data-hero-sub]", { y: 20, opacity: 0, duration: 0.6 }, "-=0.45")
        .from("[data-hero-cta]", { y: 16, opacity: 0, duration: 0.55 }, "-=0.3")
        .from("[data-hero-visual]", { opacity: 0, duration: 0.8 }, "-=0.85")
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
          scale: 1.08,
          xPercent: -1.2,
          yPercent: 1.2,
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

  // Touch devices have no pointer, so the spotlight drifts on its own.
  useGSAP(
    () => {
      if (reduced || !isTouch) return;
      const node = duotoneRef.current;
      if (!node) return;

      const orbit = { angle: -35 };
      const tween = gsap.to(orbit, {
        angle: 325,
        duration: 16,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        onUpdate: () => {
          const x = 50 + Math.cos((orbit.angle * Math.PI) / 180) * 26;
          const y = 46 + Math.sin((orbit.angle * Math.PI) / 180) * 20;
          node.style.setProperty("--mx", `${x}%`);
          node.style.setProperty("--my", `${y}%`);
        },
      });

      return () => {
        tween.kill();
      };
    },
    { scope: photoRef, dependencies: [reduced, isTouch] },
  );

  const setSpot = (radius: number) => {
    const node = duotoneRef.current;
    if (!node) return;
    gsap.to(node, {
      "--spot-r": `${radius}px`,
      duration: 0.9,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || isTouch) return;
    const node = photoRef.current;
    const tilt = tiltRef.current;
    const duo = duotoneRef.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    exitRef.current = { x: px * 100, y: py * 100 };

    if (duo) {
      duo.style.setProperty("--mx", `${px * 100}%`);
      duo.style.setProperty("--my", `${py * 100}%`);
    }

    if (tilt) {
      gsap.to(tilt, {
        rotateY: (px - 0.5) * 16,
        rotateX: -(py - 0.5) * 12,
        duration: 0.55,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  };

  const onPointerEnter = () => {
    if (reduced) return;
    setHovered(true);
    setSpot(240);
    const tilt = tiltRef.current;
    if (tilt) {
      gsap.to(tilt, { scale: 1.015, duration: 0.6, ease: "power2.out" });
    }
  };

  const resetPhoto = (exit?: { x: number; y: number }) => {
    setHovered(false);
    setLocked(false);

    const tilt = tiltRef.current;
    if (tilt) {
      gsap.to(tilt, {
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        duration: 0.8,
        ease: "power3.out",
      });
    }

    // The light leaves from the point where the pointer actually went out,
    // so it never looks like it switched off in the middle of the photo.
    const duo = duotoneRef.current;
    if (duo) {
      const point = exit ?? exitRef.current;
      duo.style.setProperty("--mx", `${point.x}%`);
      duo.style.setProperty("--my", `${point.y}%`);
      gsap.to(duo, {
        "--spot-r": `${SPOT_REST}px`,
        duration: 0.55,
        ease: "power2.inOut",
        overwrite: "auto",
      });
    }
  };

  const onPointerLeave = (event: React.PointerEvent<HTMLDivElement>) => {
    const node = photoRef.current;
    if (!node) {
      resetPhoto();
      return;
    }
    const rect = node.getBoundingClientRect();
    const exit = {
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    };
    exitRef.current = exit;
    resetPhoto(exit);
  };

  const onPhotoClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const next = !locked;
    setLocked(next);
    setSpot(next ? SPOT_OPEN : 240);

    const tilt = tiltRef.current;
    if (tilt && !reduced) {
      gsap.to(tilt, {
        rotateX: 0,
        rotateY: 0,
        scale: next ? 1.03 : 1.015,
        duration: 0.7,
        ease: "power3.out",
      });
    }

    const shock = shockRef.current;
    const node = photoRef.current;
    if (shock && node && !reduced) {
      const rect = node.getBoundingClientRect();
      gsap.set(shock, {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        scale: 0.15,
        opacity: 0.85,
      });
      gsap.to(shock, {
        scale: 2.6,
        opacity: 0,
        duration: 0.9,
        ease: "power2.out",
      });
    }
  };

  const onPhotoKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      const next = !locked;
      setLocked(next);
      setSpot(next ? SPOT_OPEN : SPOT_REST);
    }
  };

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
            className="mb-5 text-[11px] tracking-[0.28em] text-[var(--fg-55)] uppercase"
          >
            01 | Hero
          </p>

          <h1
            data-hero-title
            className="font-[family-name:var(--font-display)] text-[clamp(2.8rem,8vw,6.5rem)] leading-[0.9] font-semibold tracking-[-0.04em] text-[var(--fg-strong)]"
          >
            <span className="block">{site.name.split(" ")[0]}</span>
            <span className="block text-[var(--fg-90)]">
              {site.name.split(" ")[1]}
            </span>
          </h1>

          <p
            data-hero-role
            className="mt-5 font-[family-name:var(--font-display)] text-[clamp(1.05rem,2.6vw,2.15rem)] font-medium tracking-[-0.02em] text-[var(--fg-85)]"
          >
            FRONTEND{" "}
            <span className="inline max-[360px]:block">DEVELOPER</span>
          </p>

          <p
            data-hero-sub
            className="mt-5 max-w-md text-[15px] leading-relaxed text-[var(--fg-60)]"
          >
            {site.tagline}
          </p>

          <div data-hero-cta className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton href="#work">Explore Work</MagneticButton>
            <a
              href="#about"
              className="group/about inline-flex items-center gap-1.5 rounded-full border border-[var(--line-15)] px-4 py-2.5 text-[11px] tracking-[0.16em] text-[var(--fg-65)] uppercase transition-[color,background,border-color,box-shadow] duration-300 hover:border-[var(--accent)]/50 hover:bg-[var(--accent)]/10 hover:text-[var(--accent)] hover:shadow-[0_6px_18px_var(--shadow-mid)] focus-visible:border-[var(--accent)]/50 focus-visible:bg-[var(--accent)]/10 focus-visible:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              About me
              <ArrowUpRight
                size={13}
                aria-hidden
                className="transition-transform duration-300 group-hover/about:-translate-y-px group-hover/about:translate-x-px"
              />
            </a>
          </div>

          <div className="mt-12 flex gap-8 border-t border-[var(--line-10)] pt-6 text-[11px] tracking-[0.16em] text-[var(--fg-50)] uppercase">
            <div>
              <div className="mb-1 text-[var(--fg-75)]">2027</div>
              Graduation
            </div>
            <div>
              <div className="mb-1 text-[var(--fg-75)]">CS</div>
              Student
            </div>
            <div>
              <div className="mb-1 text-[var(--fg-75)]">8</div>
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
            className="pointer-events-none absolute -inset-6 rounded-[2.6rem] bg-[radial-gradient(ellipse_at_60%_25%,var(--accent-22),transparent_62%)] blur-2xl"
            aria-hidden
          />

          <div
            data-hero-float
            data-depth="0.7"
            className={`pointer-events-none absolute top-[10%] left-[-4%] z-20 hidden rounded-xl border border-[var(--line-12)] bg-[var(--surface)]/85 px-3 py-2 font-mono text-[10px] text-[var(--fg-55)] backdrop-blur-md transition-opacity duration-500 md:block ${locked ? "opacity-0" : "opacity-100"}`}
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
            className={`pointer-events-none absolute top-[6%] right-[2%] z-20 rotate-3 rounded-lg border border-[var(--line-12)] bg-[var(--fill-5)] px-3 py-2 text-[10px] tracking-[0.14em] text-[var(--fg-55)] uppercase backdrop-blur-sm transition-opacity duration-500 ${locked ? "opacity-0" : "opacity-100"}`}
          >
            React · Next.js · Craft
          </div>

          <div
            ref={photoRef}
            data-hero-photo
            role="button"
            tabIndex={0}
            aria-pressed={locked}
            aria-label={locked ? "Reset the photo" : "Reveal the photo"}
            onClick={onPhotoClick}
            onKeyDown={onPhotoKeyDown}
            onPointerEnter={onPointerEnter}
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
            style={{ perspective: "1100px" }}
            className="relative h-full w-full cursor-pointer overflow-hidden rounded-[1.8rem] border border-[var(--line-12)] bg-[var(--surface)] shadow-[0_40px_120px_var(--shadow-strong)] transition-[border-color] duration-500 will-change-transform hover:border-[var(--line-25)] focus-visible:border-[var(--line-40)]"
          >
            <div
              ref={tiltRef}
              className="absolute inset-0 [transform-style:preserve-3d] will-change-transform"
            >
              <div data-hero-kenburns className="absolute inset-0">
                <Image
                  src="/images/mohamed/hero.webp"
                  alt={`${site.name}, frontend developer`}
                  fill
                  priority
                  sizes="(max-width: 768px) 85vw, 460px"
                  quality={86}
                  className="object-cover object-[50%_18%]"
                />
              </div>

              <div
                ref={duotoneRef}
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  "--mx": "50%",
                  "--my": "42%",
                  "--spot-r": "0px",
                  WebkitMaskImage:
                    "radial-gradient(circle var(--spot-r) at var(--mx) var(--my), #000 0%, var(--shadow-mid) 46%, transparent 74%)",
                  maskImage:
                    "radial-gradient(circle var(--spot-r) at var(--mx) var(--my), #000 0%, var(--shadow-mid) 46%, transparent 74%)",
                } as React.CSSProperties}
              >
                <Image
                  src="/images/mohamed/hero.webp"
                  alt=""
                  fill
                  sizes="(max-width: 768px) 85vw, 460px"
                  quality={80}
                  className="object-cover object-[50%_18%]"
                  style={{
                    filter: "var(--duotone-filter)",
                  }}
                />
              </div>

              <div
                ref={shockRef}
                aria-hidden
                className="pointer-events-none absolute top-0 left-0 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--accent)]/70 opacity-0"
              />
            </div>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--bg)]/70 via-transparent to-black/10" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_25%_15%,var(--hair),transparent_55%)]" />

            <div
              data-hero-curtains
              className={`pointer-events-none absolute inset-0 z-10 flex ${reduced ? "hidden" : ""}`}
              aria-hidden
            >
              {Array.from({ length: 7 }).map((_, i) => (
                <span
                  key={i}
                  data-hero-curtain
                  className="h-full flex-1 bg-[var(--bg-2)]"
                />
              ))}
            </div>

            <div
              data-hero-sweep
              className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[55%] opacity-0"
              style={{
                background:
                  "linear-gradient(100deg, transparent 0%, var(--hair-strong) 45%, var(--hair-soft) 62%, transparent 100%)",
              }}
              aria-hidden
            />

            <div
              className={`pointer-events-none absolute bottom-4 left-4 z-30 rounded-full border border-[var(--line-20)] bg-[var(--surface)]/80 px-3 py-1.5 text-[10px] tracking-[0.16em] uppercase backdrop-blur-sm transition-all duration-500 ${
                active ? "opacity-0" : "opacity-100"
              } ${isTouch ? "text-[var(--fg-55)]" : "hidden md:block text-[var(--fg-70)]"}`}
              aria-hidden
            >
              Click the photo
            </div>

            <div
              className={`absolute inset-x-3 top-3 z-30 rounded-2xl border border-[var(--line-15)] bg-[var(--surface-3)]/80 p-4 backdrop-blur-md transition-all duration-500 ${
                locked
                  ? "translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-3 opacity-0"
              }`}
              onClick={(event) => event.stopPropagation()}
            >
              <p className="text-[10px] tracking-[0.22em] text-[var(--accent)] uppercase">
                Open to work
              </p>
              <p className="mt-2 font-[family-name:var(--font-display)] text-[15px] leading-snug font-medium text-[var(--fg)]">
                Frontend developer, looking for the next team or project.
              </p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-[var(--fg-60)]">
                A company, a freelance job, or a business that needs something
                built. If you have an idea, I would like to hear it.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${site.email}`}
                  onClick={(event) => event.stopPropagation()}
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--line-25)] bg-[var(--fill-10)] px-3 py-1.5 text-[11px] tracking-[0.12em] text-[var(--fg)] uppercase transition-[background,border-color,box-shadow] duration-300 hover:bg-[var(--fill-20)] focus-visible:bg-[var(--fill-20)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  Email me
                </a>
                <a
                  href={site.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(event) => event.stopPropagation()}
                  className="group/link inline-flex items-center gap-1.5 rounded-full border border-[var(--line-15)] px-3 py-1.5 text-[11px] tracking-[0.12em] text-[var(--fg-65)] uppercase transition-[color,background,border-color,box-shadow] duration-300 hover:border-[var(--accent)]/50 hover:bg-[var(--accent)]/10 hover:text-[var(--accent)] hover:shadow-[0_6px_18px_var(--shadow-mid)] focus-visible:border-[var(--accent)]/50 focus-visible:bg-[var(--accent)]/10 focus-visible:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  LinkedIn
                  <ArrowUpRight
                    size={11}
                    aria-hidden
                    className="transition-transform duration-300 group-hover/link:-translate-y-px group-hover/link:translate-x-px"
                  />
                </a>
              </div>
            </div>
          </div>

          <div
            data-hero-frame
            className="pointer-events-none absolute -inset-3 rounded-[2.2rem] border border-[var(--line-10)]"
          />

          <p
            data-hero-float
            data-depth="0.9"
            className="pointer-events-none absolute right-[6%] bottom-[10%] z-20 -rotate-2 font-[family-name:var(--font-hand)] text-lg text-[var(--hand)]/90 md:text-xl"
          >
            Turn ideas into interfaces
          </p>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--bg)] to-transparent" />
    </section>
  );
}
