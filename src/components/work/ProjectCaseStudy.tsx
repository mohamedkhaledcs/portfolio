"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { IconGithub } from "@/components/ui/SocialIcons";
import { gsap, useGSAP } from "@/animations/gsap";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { SmoothScroller } from "@/components/layout/SmoothScroller";
import { CursorProvider, useCursor } from "@/hooks/useCursor";
import { useMediaQuery, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { site } from "@/data/site";
import { ThemeSwitch } from "@/components/theme/ThemeSwitch";
import type { Project } from "@/data/projects";

function hostOf(url: string) {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function CaseHeader({ title }: { title: string }) {
  const { setCursor, resetCursor } = useCursor();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--line-8)] bg-[var(--bg-2)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-5 md:h-[4.25rem] md:px-8">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.2em] text-[var(--fg-70)] uppercase transition-colors hover:text-[var(--fg)]"
          onMouseEnter={() => setCursor("link")}
          onMouseLeave={resetCursor}
        >
          <ArrowLeft size={14} />
          All work
        </Link>

        <span className="hidden truncate text-[11px] tracking-[0.18em] text-[var(--fg-40)] uppercase sm:block">
          {title}
        </span>

        <div className="flex items-center gap-2">
          <ThemeSwitch label="Dark mode" />
          <a
            href={site.resume}
            className="rounded-full border border-[var(--line-18)] px-4 py-1.5 text-[11px] font-medium tracking-[0.18em] text-[var(--fg)] uppercase transition-[border-color,background] duration-300 hover:border-[var(--accent)]/45 hover:bg-[var(--fill-4)]"
          onMouseEnter={() => setCursor("button")}
            onMouseLeave={resetCursor}
          >
            Resume
          </a>
        </div>
      </div>
    </header>
  );
}

function LivePreview({ project }: { project: Project }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 900px)");
  const { setCursor, resetCursor } = useCursor();

  useEffect(() => {
    const node = frameRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const canEmbed = Boolean(project.liveUrl && project.embeddable);

  return (
    <div
      ref={frameRef}
      className="relative overflow-hidden rounded-xl border border-[var(--line-12)] bg-[var(--surface-3)] shadow-[0_30px_90px_var(--shadow-mid)]"
    >
      <div className="flex items-center gap-2 border-b border-[var(--line-10)] bg-[var(--surface)] px-3 py-2.5 md:px-4">
        <span className="h-2 w-2 rounded-full bg-[var(--fill-15)]" />
        <span className="h-2 w-2 rounded-full bg-[var(--fill-15)]" />
        <span className="h-2 w-2 rounded-full bg-[var(--fill-15)]" />
        <span className="ml-2 truncate rounded-md bg-[var(--fill-5)] px-2.5 py-1 text-[10px] tracking-wide text-[var(--fg-45)] md:ml-3">
          {project.liveUrl ? hostOf(project.liveUrl) : "source only"}
        </span>
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[var(--line-12)] px-2.5 py-1 text-[10px] tracking-[0.12em] text-[var(--fg-60)] uppercase transition-colors hover:border-[var(--line-30)] hover:text-[var(--fg)]"
            onMouseEnter={() => setCursor("link")}
            onMouseLeave={resetCursor}
          >
            Open <ExternalLink size={11} />
          </a>
        ) : null}
      </div>

      <div className="relative aspect-[16/10] bg-[var(--bg-2)]">
        {canEmbed && isDesktop && visible ? (
          <>
            {!loaded ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="h-6 w-6 animate-spin rounded-full border border-[var(--line-10)] border-t-[var(--accent)]/70" />
              </div>
            ) : null}
            <iframe
              src={project.liveUrl}
              title={`${project.title} live site`}
              loading="lazy"
              onLoad={() => setLoaded(true)}
              className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${
                loaded ? "opacity-100" : "opacity-0"
              }`}
            />
          </>
        ) : project.image ? (
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            priority
            sizes="(max-width: 900px) 100vw, 1200px"
            quality={85}
            className="object-cover object-top"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-[family-name:var(--font-display)] text-8xl font-semibold text-[var(--fg-10)]">
              {project.number}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function CaseFooter({ project }: { project: Project }) {
  const { setCursor, resetCursor } = useCursor();

  return (
    <footer className="relative z-10 border-t border-[var(--line-10)]">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-tight text-[var(--fg)]">
            {site.name}
          </p>
          <p className="mt-1 text-xs text-[var(--fg-45)]">
            {site.title} · {site.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-[11px] tracking-[0.16em] uppercase">
          <Link
            href="/#work"
            className="text-[var(--fg-55)] transition-colors hover:text-[var(--fg)]"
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
              className="text-[var(--fg-55)] transition-colors hover:text-[var(--fg)]"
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
            className="text-[var(--fg-55)] transition-colors hover:text-[var(--fg)]"
            onMouseEnter={() => setCursor("link")}
            onMouseLeave={resetCursor}
          >
            GitHub
          </a>
        </div>

        <p className="text-xs tracking-[0.12em] text-[var(--fg-35)] uppercase">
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
      tl.from("[data-cs-kicker]", { y: 16, opacity: 0, duration: 0.5 })
        .from("[data-cs-title]", { y: 50, opacity: 0, duration: 0.8 }, "-=0.25")
        .from("[data-cs-lede]", { y: 20, opacity: 0, duration: 0.6 }, "-=0.45")
        .from("[data-cs-meta]", { y: 16, opacity: 0, duration: 0.5 }, "-=0.4")
        .fromTo(
          "[data-cs-preview]",
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9 },
          "-=0.3",
        );

      gsap.utils.toArray<HTMLElement>("[data-cs-block]").forEach((block) => {
        gsap.from(block, {
          y: 26,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: block,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        });
      });

      gsap.from("[data-cs-next]", {
        y: 36,
        opacity: 0,
        duration: 0.8,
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
        <section className="pt-28 pb-8 md:pt-36 md:pb-10">
          <div className="mx-auto max-w-[1180px] px-5 md:px-8">
            <p
              data-cs-kicker
              className="mb-4 text-[11px] tracking-[0.26em] text-[var(--fg-45)] uppercase"
            >
              Work {project.number} / {String(total).padStart(2, "0")} ·{" "}
              {project.year}
            </p>

            <h1
              data-cs-title
              className="max-w-3xl font-[family-name:var(--font-display)] text-[clamp(2.2rem,5.4vw,4.2rem)] leading-[0.98] font-semibold tracking-[-0.035em] text-[var(--fg-strong)]"
            >
              {project.title}
            </h1>

            <p
              data-cs-lede
              className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[var(--fg-65)] md:text-base"
            >
              {project.summary}
            </p>

            <div
              data-cs-meta
              className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-[var(--line-10)] pt-5"
            >
              <p className="text-[13px] text-[var(--fg-55)]">
                <span className="text-[var(--fg-35)]">Role </span>
                {project.role}
              </p>
              <p className="text-[13px] text-[var(--fg-55)]">
                <span className="text-[var(--fg-35)]">Type </span>
                {project.context}
              </p>

              <div className="ml-auto flex flex-wrap items-center gap-2.5">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line-18)] px-4 py-2 text-[11px] tracking-[0.16em] text-[var(--fg)] uppercase transition-colors hover:border-[var(--accent)]/45 hover:bg-[var(--fill-4)]"
                    onMouseEnter={() => setCursor("button")}
                    onMouseLeave={resetCursor}
                  >
                    Live site <ArrowUpRight size={13} />
                  </a>
                ) : (
                  <span className="rounded-full border border-[var(--line-12)] px-4 py-2 text-[11px] tracking-[0.16em] text-[var(--fg-45)] uppercase">
                    Source only
                  </span>
                )}
                {project.sourceUrl ? (
                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line-14)] text-[var(--fg-65)] transition-colors hover:text-[var(--fg)]"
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

        <section
          data-cs-preview
          className="mx-auto max-w-[1180px] px-5 pb-14 md:px-8 md:pb-20"
        >
          <LivePreview project={project} />
          <p className="mt-3 text-[11px] tracking-[0.14em] text-[var(--fg-35)] uppercase">
            {project.liveUrl
              ? "Live preview · the real site running inside this page"
              : "Not deployed yet · the code is on GitHub"}
          </p>
        </section>

        <section className="mx-auto max-w-[1180px] px-5 pb-14 md:px-8 md:pb-20">
          <div className="grid gap-10 md:grid-cols-2 md:gap-14">
            {project.sections.slice(0, 2).map((section) => (
              <div key={section.heading} data-cs-block>
                <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-[var(--fg)] md:text-xl">
                  {section.heading}
                </h2>
                <p className="mt-2.5 text-[14px] leading-[1.7] text-[var(--fg-60)]">
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1180px] px-5 pb-14 md:px-8 md:pb-20">
          <div data-cs-block className="border-t border-[var(--line-10)] pt-6">
            <p className="text-[11px] tracking-[0.24em] text-[var(--fg-40)] uppercase">
              What is inside
            </p>
            <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
              {project.highlights.slice(0, 4).map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 text-[14px] leading-relaxed text-[var(--fg-70)]"
                >
                  <span
                    className="mt-2 h-1 w-1 shrink-0 rounded-full"
                    style={{ background: project.accent }}
                  />
                  {highlight}
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-[var(--line-12)] px-3 py-1 text-[10px] tracking-[0.14em] text-[var(--fg-60)] uppercase"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-[1180px] px-5 pb-20 md:px-8 md:pb-28">
          <Link
            href={`/work/${next.id}`}
            data-cs-next
            data-cursor="open"
            data-cursor-label="OPEN"
            className="group relative block overflow-hidden rounded-xl border border-[var(--line-10)]"
            onMouseEnter={() => setCursor("open", "OPEN")}
            onMouseLeave={resetCursor}
          >
            <div className="relative aspect-[16/9] md:aspect-[21/9]">
              {next.image ? (
                <Image
                  src={next.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 1180px"
                  quality={78}
                  className="object-cover object-top opacity-45 transition-[transform,opacity] duration-700 group-hover:scale-[1.03] group-hover:opacity-70"
                />
              ) : (
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(145deg, ${next.accent}30, var(--surface-3) 60%)`,
                  }}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/75 to-[var(--bg)]/25" />
            </div>

            <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-8">
              <p className="text-[10px] tracking-[0.24em] text-[var(--fg-50)] uppercase">
                Next project · {next.number}
              </p>
              <div className="mt-2 flex items-end justify-between gap-4">
                <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.5rem,3.4vw,2.6rem)] font-semibold tracking-[-0.03em] text-[var(--fg)]">
                  {next.title}
                </h2>
                <span className="mb-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--line-20)] bg-black/30 text-[var(--fg-80)] transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1">
                  <ArrowUpRight size={17} />
                </span>
              </div>
            </div>
          </Link>

          <div className="mt-6 flex items-center justify-between text-[11px] tracking-[0.18em] uppercase">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 text-[var(--fg-55)] transition-colors hover:text-[var(--fg)]"
              onMouseEnter={() => setCursor("link")}
              onMouseLeave={resetCursor}
            >
              <ArrowLeft size={14} /> All work
            </Link>
            <span className="text-[var(--fg-35)]">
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
