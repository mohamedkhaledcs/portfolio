"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { IconGithub } from "@/components/ui/SocialIcons";
import { gsap, useGSAP, ScrollTrigger } from "@/animations/gsap";
import { projects } from "@/data/projects";
import { useCursor } from "@/hooks/useCursor";
import { useMediaQuery, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/cn";

function ProjectMedia({
  project,
}: {
  project: (typeof projects)[number];
}) {
  return (
    <div
      className="relative h-[clamp(170px,26vh,290px)] shrink-0 overflow-hidden border-b border-[var(--line-10)] md:h-auto md:min-h-0 md:flex-1"
      style={{
        background: `linear-gradient(145deg, ${project.accent}28, var(--surface-2) 52%, var(--bg-2))`,
      }}
    >
      <div
        data-project-media
        className="absolute inset-0 origin-center scale-105"
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            sizes="(max-width: 768px) 80vw, 460px"
            quality={82}
            className="object-cover object-top"
          />
        ) : (
          <>
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage: `radial-gradient(circle at 20% 20%, ${project.accent}55, transparent 42%), radial-gradient(circle at 80% 70%, ${project.accent}22, transparent 45%)`,
              }}
            />
            <div
              className="absolute inset-0 opacity-[0.18]"
              style={{
                backgroundImage:
                  "linear-gradient(var(--hair) 1px, transparent 1px), linear-gradient(90deg, var(--hair) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
                maskImage:
                  "radial-gradient(ellipse at center, black 30%, transparent 80%)",
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span
                data-project-number
                className="font-[family-name:var(--font-display)] text-6xl font-semibold text-[var(--fg-12)] md:text-7xl"
              >
                {project.number}
              </span>
            </div>
          </>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface)]/85 via-transparent to-black/10" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[var(--surface)] to-transparent" />
      </div>
      <span
        data-project-arrow
        className="absolute right-4 bottom-4 inline-flex h-9 w-9 translate-y-2 items-center justify-center rounded-full border border-[var(--line-20)] bg-black/35 text-[var(--fg-0)] opacity-0 backdrop-blur-sm"
        aria-hidden
      >
        <ArrowUpRight size={14} />
      </span>
    </div>
  );
}

function ProjectCard({
  project,
}: {
  project: (typeof projects)[number];
}) {
  const cardRef = useRef<HTMLElement>(null);
  const { setCursor, resetCursor } = useCursor();
  const reduced = usePrefersReducedMotion();

  useGSAP(
    () => {
      if (reduced || !cardRef.current) return;

      const card = cardRef.current;
      const media = card.querySelector("[data-project-media]");
      const content = card.querySelectorAll("[data-project-content]");
      const number = card.querySelector("[data-project-number]");

      gsap.from(content, {
        y: 18,
        duration: 0.65,
        stagger: 0.04,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 92%",
          toggleActions: "play none none none",
        },
      });

      gsap.from(media, {
        scale: 1.06,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 92%",
          toggleActions: "play none none none",
        },
      });

      // Every project has a cover, so the ghost number only exists on the
      // fallback tile. Tweening a missing node logged a GSAP warning per card.
      if (number) {
        gsap.from(number, {
          y: 12,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 92%",
            toggleActions: "play none none none",
          },
        });
      }
    },
    { scope: cardRef, dependencies: [reduced] },
  );

  const onMove = (e: React.MouseEvent) => {
    if (reduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(cardRef.current, {
      rotateY: x * 3.2,
      rotateX: -y * 2.2,
      transformPerspective: 900,
      duration: 0.4,
      ease: "power2.out",
      overwrite: "auto",
    });
    const glow = cardRef.current.querySelector<HTMLElement>("[data-glow]");
    const media = cardRef.current.querySelector<HTMLElement>(
      "[data-project-media]",
    );
    if (glow) {
      gsap.to(glow, {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        duration: 0.3,
        overwrite: "auto",
      });
    }
    if (media) {
      gsap.to(media, {
        scale: 1.05,
        x: x * 8,
        y: y * 6,
        duration: 0.45,
        overwrite: "auto",
      });
    }
  };

  const onEnter = () => {
    setCursor("open", "OPEN");
    if (reduced || !cardRef.current) return;
    const arrow = cardRef.current.querySelector("[data-project-arrow]");
    gsap.to(cardRef.current, {
      y: -8,
      borderColor: "var(--hair-strong)",
      duration: 0.35,
      ease: "power2.out",
    });
    if (arrow) {
      gsap.to(arrow, {
        opacity: 1,
        y: 0,
        color: "var(--fg-80)",
        duration: 0.35,
      });
    }
  };

  const onLeave = () => {
    resetCursor();
    if (!cardRef.current || reduced) return;
    const media = cardRef.current.querySelector("[data-project-media]");
    const arrow = cardRef.current.querySelector("[data-project-arrow]");
    gsap.to(cardRef.current, {
      rotateY: 0,
      rotateX: 0,
      y: 0,
      borderColor: "var(--line-10)",
      duration: 0.6,
      ease: "power3.out",
    });
    if (media) {
      gsap.to(media, { scale: 1, x: 0, y: 0, duration: 0.55 });
    }
    if (arrow) {
      gsap.to(arrow, { opacity: 0, y: 8, duration: 0.3 });
    }
  };

  return (
    <article
      ref={cardRef}
      className="project-card group/card relative flex w-[min(78vw,420px)] shrink-0 flex-col overflow-hidden rounded-2xl border border-[var(--line-10)] bg-[var(--surface)] shadow-[inset_0_1px_0_var(--hair-soft),0_30px_80px_-44px_var(--shadow-strong)] [transform-style:preserve-3d] md:h-[min(660px,calc(100svh-14rem))] md:w-[min(52vw,460px)]"
      onMouseEnter={onEnter}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <Link
        href={`/work/${project.id}`}
        className="absolute inset-0 z-20"
        aria-label={`Open the ${project.title} case study`}
        data-cursor="open"
        data-cursor-label="OPEN"
      />

      <div
        data-glow
        className="pointer-events-none absolute top-0 left-0 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: project.accent }}
      />

      <ProjectMedia project={project} />

      <div className="relative flex shrink-0 flex-col p-5 md:p-6">
        <div
          data-project-content
          className="mb-3 flex items-center justify-between gap-3"
        >
          <span className="text-[11px] tracking-[0.2em] text-[var(--fg-70)] uppercase">
            {project.number} / {String(projects.length).padStart(2, "0")}
          </span>
          <span className="text-[11px] text-[var(--fg-65)]">
            {project.context} · {project.year}
          </span>
        </div>

        <h3
          data-project-content
          className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[var(--fg)] md:text-[1.7rem]"
        >
          {project.title}
        </h3>
        <p
          data-project-content
          className="mt-3 text-[14px] leading-relaxed text-[var(--fg-70)]"
        >
          {project.description}
        </p>

        <ul data-project-content className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li
              key={t}
              className="rounded-full border border-[var(--line-15)] px-2.5 py-1 text-[10px] tracking-[0.12em] text-[var(--fg-75)] uppercase"
            >
              {t}
            </li>
          ))}
        </ul>

        <div
          data-project-content
          className="relative z-30 mt-auto flex items-center gap-3 pt-6"
        >
          {/* The card overlay above is this card's one tab stop. This control
              stays clickable for the mouse, but it must not add a second stop
              that goes to the same case study. */}
          <Link
            href={`/work/${project.id}`}
            tabIndex={-1}
            aria-hidden
            data-cursor="open"
            data-cursor-label="OPEN"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line-18)] px-4 py-2 text-[11px] tracking-[0.16em] text-[var(--fg)] uppercase transition-colors hover:border-[var(--line-45)] hover:bg-[var(--fill-5)] group-hover/card:border-[var(--line-40)]"
          >
            Case study <ArrowUpRight size={14} />
          </Link>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-[var(--line-12)] px-3 py-2 text-[10px] tracking-[0.14em] text-[var(--fg-60)] uppercase transition-colors hover:border-[var(--line-35)] hover:text-[var(--fg)]"
              aria-label={`${project.title} live site`}
              data-cursor="link"
              onMouseEnter={() => setCursor("link")}
              onMouseLeave={() => setCursor("open", "OPEN")}
            >
              Live <ArrowUpRight size={12} />
            </a>
          )}
          {project.sourceUrl && (
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line-14)] text-[var(--fg-65)] transition-colors hover:text-[var(--fg)]"
              aria-label={`${project.title} source code`}
              data-cursor="link"
              onMouseEnter={() => setCursor("link")}
              onMouseLeave={() => setCursor("open", "OPEN")}
            >
              <IconGithub size={15} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function ProjectRow({
  project,
}: {
  project: (typeof projects)[number];
}) {
  return (
    <li>
      <Link
        href={`/work/${project.id}`}
        aria-label={`Open the ${project.title} case study`}
        className="group/row flex items-center gap-3.5 border-b border-[var(--line-10)] py-3.5 active:bg-[var(--fill-5)]"
      >
        <span
          className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[var(--line-12)]"
          style={{
            background: `linear-gradient(145deg, ${project.accent}28, var(--surface-2) 52%, var(--bg-2))`,
          }}
        >
          {project.image ? (
            <Image
              src={project.image}
              alt=""
              fill
              sizes="56px"
              quality={70}
              className="object-cover object-top"
            />
          ) : null}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline gap-2">
            <span className="text-[10px] tabular-nums text-[var(--fg-40)]">
              {project.number}
            </span>
            <span className="truncate font-[family-name:var(--font-display)] text-[15px] font-semibold tracking-tight text-[var(--fg)]">
              {project.title}
            </span>
          </span>
          <span className="mt-0.5 line-clamp-2 text-[12px] leading-[1.45] text-[var(--fg-55)]">
            {project.description}
          </span>
        </span>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--line-15)] text-[var(--fg-60)] transition-colors group-active/row:border-[var(--line-40)] group-active/row:text-[var(--fg)]">
          <ArrowUpRight size={14} />
        </span>
      </Link>
    </li>
  );
}

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const reduced = usePrefersReducedMotion();
  const { setCursor, resetCursor } = useCursor();

  useGSAP(
    () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      ScrollTrigger.getById("work-pin")?.kill();

      if (!isDesktop || reduced) return;

      const getScroll = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 64);

      const tween = gsap.to(track, {
        x: () => -getScroll(),
        ease: "none",
        scrollTrigger: {
          id: "work-pin",
          trigger: section,
          start: "top top",
          end: () => `+=${getScroll()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onEnter: () => setCursor("drag", "SCROLL"),
          onLeave: resetCursor,
          onEnterBack: () => setCursor("drag", "SCROLL"),
          onLeaveBack: resetCursor,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
    { dependencies: [isDesktop, reduced, setCursor, resetCursor] },
  );

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative z-10 overflow-hidden bg-[var(--bg)] py-24 md:h-screen md:pt-16 md:pb-0"
    >
      <div className="mx-auto flex h-full max-w-[1400px] flex-col justify-center px-5 md:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-10">
          <div>
            <p className="mb-3 text-[11px] tracking-[0.28em] text-[var(--fg-55)] uppercase">
              02 | Work
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,4.5vw,3.6rem)] font-semibold tracking-[-0.03em] text-[var(--fg)]">
              Selected Work
            </h2>
          </div>
          <p className="hidden max-w-xs text-sm text-[var(--fg-50)] md:block md:text-right">
            Scroll to move through projects. Open any one for the full story.
          </p>
          <p className="max-w-xs text-sm text-[var(--fg-50)] md:hidden">
            Tap any project for the full story.
          </p>
        </div>

        <div className="md:hidden">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[11px] tracking-[0.18em] text-[var(--fg-55)] uppercase">
              {projects.length} projects
            </span>
            <span className="text-[11px] tracking-[0.14em] text-[var(--fg-40)] uppercase">
              Tap to open
            </span>
          </div>
          <ul className="border-t border-[var(--line-10)]">
            {projects.map((project) => (
              <ProjectRow key={project.id} project={project} />
            ))}
          </ul>
        </div>

        <div className="hidden md:block">
          <div
            ref={trackRef}
            className={cn(
              "flex gap-5 will-change-transform md:gap-6",
              !isDesktop || reduced
                ? "hide-scrollbar snap-x snap-mandatory overflow-x-auto pb-4"
                : "",
            )}
          >
            {projects.map((project) => (
              <div
                key={project.id}
                className={cn(!isDesktop || reduced ? "snap-center" : "")}
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
