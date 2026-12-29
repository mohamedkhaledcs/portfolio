"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { IconGithub } from "@/components/ui/SocialIcons";
import { gsap, useGSAP } from "@/animations/gsap";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { SmoothScroller } from "@/components/layout/SmoothScroller";
import { CursorProvider, useCursor } from "@/hooks/useCursor";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { site } from "@/data/site";
import type { Project } from "@/data/projects";

function CaseHeader({ title }: { title: string }) {
  const { setCursor, resetCursor } = useCursor();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/8 bg-[#0a0a0a]/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-5 md:h-[4.25rem] md:px-8">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-white/70 uppercase transition-colors hover:text-white"
          onMouseEnter={() => setCursor("link")}
          onMouseLeave={resetCursor}
        >
          <ArrowLeft size={14} />
          All work
        </Link>

        <span className="hidden truncate text-[11px] tracking-[0.18em] text-white/40 uppercase sm:block">
          {title}
        </span>

        <Link
          href="/resume"
          className="rounded-full border border-white/18 px-4 py-1.5 text-[11px] font-medium tracking-[0.18em] text-[#f2f2f2] uppercase transition-[border-color,background] duration-300 hover:border-[#7dd3fc]/45 hover:bg-white/4"
          onMouseEnter={() => setCursor("button")}
          onMouseLeave={resetCursor}
        >
          Resume
        </Link>
      </div>
    </header>
  );
}

function CaseFooter({ project }: { project: Project }) {
  const { setCursor, resetCursor } = useCursor();

  return (
    <footer className="relative z-10 border-t border-white/10">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-tight text-[#f2f2f2]">
            {site.name}
          </p>
          <p className="mt-1 text-xs text-white/45">
            {site.title} · {site.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-[11px] tracking-[0.16em] uppercase">
          <Link
            href="/#work"
            className="text-white/55 transition-colors hover:text-white"
            onMouseEnter={() => setCursor("link")}
            onMouseLeave={resetCursor}
          >
            All work
          </Link>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/55 transition-colors hover:text-white"
              onMouseEnter={() => setCursor("link")}
              onMouseLeave={resetCursor}
            >
              Live site
            </a>
          ) : null}
          <a
            href={site.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/55 transition-colors hover:text-white"
            onMouseEnter={() => setCursor("link")}
            onMouseLeave={resetCursor}
          >
            GitHub
          </a>
        </div>

        <p className="text-xs tracking-[0.12em] text-white/35 uppercase">
          © {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  );
}

function CaseStudy({
  project,
  next,
  index,
  total,
}: {
  project: Project;
  next: Project;
  index: number;
  total: number;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { setCursor, resetCursor } = useCursor();

  useGSAP(
    () => {
      if (reduced) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-cs-kicker]", { y: 18, opacity: 0, duration: 0.6 })
        .from("[data-cs-title]", { y: 70, opacity: 0, duration: 0.95 }, "-=0.3")
        .from("[data-cs-lede]", { y: 26, opacity: 0, duration: 0.7 }, "-=0.55")
        .from("[data-cs-meta]", { y: 18, opacity: 0, duration: 0.6 }, "-=0.45")
        .fromTo(
          "[data-cs-media]",
          { clipPath: "inset(18% 14% 18% 14% round 20px)", opacity: 0.35 },
          {
            clipPath: "inset(0% 0% 0% 0% round 20px)",
            opacity: 1,
            duration: 1.15,
          },
          "-=0.65",
        )
        .from(
          "[data-cs-media-inner]",
          { scale: 1.14, duration: 1.35, ease: "power2.out" },
          "<",
        );

      const media = document.querySelector("[data-cs-media-inner]");
      if (media) {
        gsap.to(media, {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-cs-media]",
            start: "top 80px",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      gsap.utils.toArray<HTMLElement>("[data-cs-block]").forEach((block) => {
        gsap.from(block, {
          y: 32,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: block,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        });
      });

      gsap.from("[data-cs-highlight]", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-cs-highlights]",
          start: "top 88%",
          toggleActions: "play none none none",
        },
      });

      gsap.from("[data-cs-next]", {
        y: 44,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-cs-next]",
          start: "top 92%",
          toggleActions: "play none none none",
        },
      });
    },
    { scope: rootRef, dependencies: [reduced, project.id] },
  );

  return (
    <div ref={rootRef}>
      <AmbientBackground />
      <CustomCursor />
      <ScrollProgress />
      <CaseHeader title={project.title} />

      <main className="relative z-10">
        <section className="relative pt-28 pb-12 md:pt-36 md:pb-16">
          <div className="mx-auto max-w-[1400px] px-5 md:px-8">
            <p
              data-cs-kicker
              className="mb-5 text-[11px] tracking-[0.28em] text-white/50 uppercase"
            >
              Work {project.number} / {String(total).padStart(2, "0")} ·{" "}
              {project.year}
            </p>

            <h1
              data-cs-title
              className="max-w-4xl font-[family-name:var(--font-display)] text-[clamp(2.4rem,6.4vw,5.2rem)] leading-[0.95] font-semibold tracking-[-0.035em] text-[#f4f4f4]"
            >
              {project.title}
            </h1>

            <p
              data-cs-lede
              className="mt-6 max-w-2xl text-[16px] leading-relaxed text-white/65 md:text-[17px]"
            >
              {project.summary}
            </p>

            <div
              data-cs-meta
              className="mt-10 flex flex-wrap items-end gap-x-10 gap-y-6 border-t border-white/10 pt-6"
            >
              <div>
                <p className="text-[10px] tracking-[0.22em] text-white/40 uppercase">
                  Role
                </p>
                <p className="mt-1.5 text-sm text-white/80">{project.role}</p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.22em] text-white/40 uppercase">
                  Type
                </p>
                <p className="mt-1.5 text-sm text-white/80">{project.context}</p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.22em] text-white/40 uppercase">
                  Year
                </p>
                <p className="mt-1.5 text-sm text-white/80">{project.year}</p>
              </div>

              <div className="ml-auto flex flex-wrap items-center gap-3">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/18 px-4 py-2 text-[11px] tracking-[0.16em] text-[#f2f2f2] uppercase transition-colors hover:border-[#7dd3fc]/45 hover:bg-white/4"
                    onMouseEnter={() => setCursor("button")}
                    onMouseLeave={resetCursor}
                  >
                    Live site <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <span className="rounded-full border border-white/12 px-4 py-2 text-[11px] tracking-[0.16em] text-white/45 uppercase">
                    Source only
                  </span>
                )}
                {project.sourceUrl ? (
                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/14 text-white/65 transition-colors hover:text-white"
                    aria-label={`${project.title} source code`}
                    onMouseEnter={() => setCursor("link")}
                    onMouseLeave={resetCursor}
                  >
                    <IconGithub size={15} />
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1400px] px-5 pb-16 md:px-8 md:pb-24">
          <div
            data-cs-media
            className="relative aspect-[16/10] overflow-hidden rounded-[20px] border border-white/10 md:aspect-[16/9]"
            style={{
              background: `linear-gradient(145deg, ${project.accent}22, #0d0d0d 55%, #080808)`,
            }}
          >
            <div data-cs-media-inner className="absolute inset-0">
              {project.image ? (
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 1400px"
                  quality={85}
                  className="object-cover object-top"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-[family-name:var(--font-display)] text-[10rem] font-semibold text-white/10">
                    {project.number}
                  </span>
                </div>
              )}
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070707]/45 via-transparent to-black/10" />
          </div>
        </section>

        <section className="mx-auto max-w-[1120px] px-5 pb-20 md:px-8 md:pb-28">
          <div className="grid gap-10 md:grid-cols-[190px_1fr] md:gap-16">
            <div className="md:sticky md:top-28 md:h-fit">
              <p className="text-[11px] tracking-[0.26em] text-white/40 uppercase">
                Overview
              </p>
              <span
                className="mt-3 block h-px w-10"
                style={{ background: project.accent }}
              />
            </div>

            <div className="space-y-10">
              {project.sections.map((section) => (
                <div key={section.heading} data-cs-block>
                  <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-[#f2f2f2] md:text-2xl">
                    {section.heading}
                  </h2>
                  <p className="mt-3 text-[15px] leading-[1.75] text-white/65">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          data-cs-highlights
          className="mx-auto max-w-[1120px] px-5 pb-20 md:px-8 md:pb-28"
        >
          <div className="grid gap-10 md:grid-cols-[190px_1fr] md:gap-16">
            <div className="md:sticky md:top-28 md:h-fit">
              <p className="text-[11px] tracking-[0.26em] text-white/40 uppercase">
                What is inside
              </p>
              <span
                className="mt-3 block h-px w-10"
                style={{ background: project.accent }}
              />
            </div>

            <ul className="divide-y divide-white/8 border-y border-white/8">
              {project.highlights.map((highlight, i) => (
                <li
                  key={highlight}
                  data-cs-highlight
                  className="group flex items-start gap-5 py-5"
                >
                  <span className="pt-1 font-mono text-[11px] text-white/35 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[15px] leading-relaxed text-white/75 transition-colors group-hover:text-white">
                    {highlight}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-[1120px] px-5 pb-20 md:px-8 md:pb-28">
          <div className="grid gap-10 md:grid-cols-[190px_1fr] md:gap-16">
            <div>
              <p className="text-[11px] tracking-[0.26em] text-white/40 uppercase">
                Stack
              </p>
              <span
                className="mt-3 block h-px w-10"
                style={{ background: project.accent }}
              />
            </div>

            <ul className="flex flex-wrap gap-2.5">
              {project.tech.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-white/15 px-3.5 py-1.5 text-[11px] tracking-[0.14em] text-white/75 uppercase"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-[1400px] px-5 pb-24 md:px-8 md:pb-32">
          <Link
            href={`/work/${next.id}`}
            data-cs-next
            data-cursor="open"
            data-cursor-label="OPEN"
            className="group relative block overflow-hidden rounded-2xl border border-white/10"
            onMouseEnter={() => setCursor("open", "OPEN")}
            onMouseLeave={resetCursor}
          >
            <div className="relative aspect-[16/10] md:aspect-[21/9]">
              {next.image ? (
                <Image
                  src={next.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 1400px"
                  quality={80}
                  className="object-cover object-top opacity-55 transition-[transform,opacity] duration-700 group-hover:scale-[1.03] group-hover:opacity-80"
                />
              ) : (
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(145deg, ${next.accent}30, #0b0b0b 60%)`,
                  }}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-[#070707]/70 to-[#070707]/20" />
            </div>

            <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10">
              <p className="text-[10px] tracking-[0.26em] text-white/50 uppercase">
                Next project · {next.number}
              </p>
              <div className="mt-3 flex items-end justify-between gap-4">
                <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.8rem,4vw,3.2rem)] font-semibold tracking-[-0.03em] text-[#f2f2f2]">
                  {next.title}
                </h2>
                <span className="mb-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white/80 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1">
                  <ArrowUpRight size={18} />
                </span>
              </div>
              <p className="mt-2 max-w-lg text-sm text-white/55">
                {next.context} · {next.year}
              </p>
            </div>
          </Link>

          <div className="mt-8 flex items-center justify-between text-[11px] tracking-[0.18em] uppercase">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 text-white/55 transition-colors hover:text-white"
              onMouseEnter={() => setCursor("link")}
              onMouseLeave={resetCursor}
            >
              <ArrowLeft size={14} /> All work
            </Link>
            <span className="text-white/35">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
          </div>
        </section>
      </main>

      <CaseFooter project={project} />
    </div>
  );
}

export function ProjectCaseStudy(props: {
  project: Project;
  next: Project;
  index: number;
  total: number;
}) {
  return (
    <CursorProvider>
      <SmoothScroller>
        <CaseStudy {...props} />
      </SmoothScroller>
    </CursorProvider>
  );
}
