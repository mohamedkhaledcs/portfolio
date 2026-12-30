"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks, site } from "@/data/site";
import { useCursor } from "@/hooks/useCursor";
import { ThemeSwitch } from "@/components/theme/ThemeSwitch";
import { cn } from "@/lib/cn";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { setCursor, resetCursor } = useCursor();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    // The page behind the menu must not move. Lenis drives the window scroll,
    // so locking <body> alone was not enough: the document itself is locked,
    // and Escape closes the menu for anyone on a keyboard.
    const { body, documentElement } = document;
    const previousBody = body.style.overflow;
    const previousHtml = documentElement.style.overflow;
    body.style.overflow = "hidden";
    documentElement.style.overflow = "hidden";
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    lenis?.stop();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      body.style.overflow = previousBody;
      documentElement.style.overflow = previousHtml;
      lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const linkProps = {
    onMouseEnter: () => setCursor("link"),
    onMouseLeave: resetCursor,
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 right-0 left-0 z-50 transition-[background,border-color,backdrop-filter] duration-400",
          scrolled
            ? "border-b border-[var(--line-8)] bg-[var(--bg-2)] shadow-[0_12px_34px_var(--shadow-soft)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <nav className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 md:h-[4.25rem] md:px-8">
          <a
            href="#hero"
            className="font-[family-name:var(--font-display)] text-[13px] font-semibold tracking-[0.18em] text-[var(--fg)] uppercase"
            {...linkProps}
          >
            {site.name}
          </a>

          <ul className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group relative text-[11px] font-medium tracking-[0.22em] text-[var(--fg)]/80 uppercase transition-colors hover:text-[var(--fg)]"
                  {...linkProps}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-[var(--fg)]/70 transition-[width] duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline-flex">
              <ThemeSwitch label="Dark mode" />
            </span>

            <a
              href={site.resume}
              className="hidden rounded-full border border-[var(--line-18)] px-4 py-1.5 text-[11px] font-medium tracking-[0.18em] text-[var(--fg)] uppercase transition-[border-color,box-shadow,background] duration-300 hover:border-[var(--accent)]/45 hover:bg-[var(--fill-4)] hover:shadow-[0_0_24px_var(--accent-12)] md:inline-flex"
              data-cursor="button"
              onMouseEnter={() => setCursor("button")}
              onMouseLeave={resetCursor}
            >
              Resume
            </a>

            <span className="md:hidden">
              <ThemeSwitch label="Dark mode" />
            </span>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line-12)] text-[var(--fg)] lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      <div
        className={cn(
          "fixed inset-0 z-40 bg-[var(--bg)] transition-[opacity,visibility] duration-500 lg:hidden",
          open
            ? "visible opacity-100"
            : "invisible pointer-events-none opacity-0",
        )}
      >
        <div className="flex h-full flex-col justify-between px-6 pt-24 pb-10">
          <ul className="flex flex-col gap-5">
            {navLinks.map((link, i) => (
              <li
                key={link.href}
                style={{ transitionDelay: open ? `${i * 40}ms` : "0ms" }}
                className={cn(
                  "translate-y-4 opacity-0 transition-[opacity,transform] duration-500",
                  open && "translate-y-0 opacity-100",
                )}
              >
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[var(--fg)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between rounded-2xl border border-[var(--line-10)] bg-[var(--fill-4)] px-4 py-3">
              <span className="flex flex-col">
                <span className="text-[10px] tracking-[0.22em] text-[var(--fg-40)] uppercase">
                  Appearance
                </span>
                <span className="mt-1 text-sm text-[var(--fg)]">
                  Light and dark
                </span>
              </span>
              <ThemeSwitch label="Dark mode" />
            </div>

            <a
              href={site.resume}
              onClick={() => setOpen(false)}
              className="inline-flex w-fit rounded-full border border-[var(--line-18)] px-5 py-2.5 text-xs tracking-[0.2em] text-[var(--fg)] uppercase"
            >
              Resume
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
