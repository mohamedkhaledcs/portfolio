"use client";

import Image from "next/image";
import { IconGithub, IconInstagram, IconLinkedin } from "@/components/ui/SocialIcons";
import { site } from "@/data/site";
import { useCursor } from "@/hooks/useCursor";

export function Footer() {
  const year = new Date().getFullYear();
  const { setCursor, resetCursor } = useCursor();

  const socials = [
    { label: "GitHub", href: site.socials.github, icon: IconGithub },
    { label: "LinkedIn", href: site.socials.linkedin, icon: IconLinkedin },
    { label: "Instagram", href: site.socials.instagram, icon: IconInstagram },
  ];

  return (
    <footer className="relative z-10 overflow-hidden border-t border-[var(--line-10)]">
      <div className="relative min-h-[340px] md:min-h-[420px]">
        <Image
          src="/images/mohamed/wide.webp"
          alt=""
          fill
          sizes="100vw"
          quality={75}
          className="object-cover object-[50%_30%] opacity-[0.28] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/80 to-[var(--bg)]/45" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,transparent_20%,var(--bg-scrim)_75%)]" />

        <div className="relative z-10 mx-auto flex h-full min-h-[340px] max-w-[1400px] flex-col justify-between px-5 py-12 md:min-h-[420px] md:px-8 md:py-14">
          <p className="max-w-lg font-[family-name:var(--font-hand)] text-3xl text-[var(--hand)]/90 md:text-4xl">
            Just a developer who cares ♥
          </p>

          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-[var(--fg)]">
                {site.name}
              </p>
              <p className="mt-1 text-sm text-[var(--fg-55)]">{site.title}</p>
              <p className="mt-1 text-sm text-[var(--fg-45)]">{site.location}</p>
            </div>

            <div className="flex items-center gap-3">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line-14)] text-[var(--fg-65)] transition-colors hover:border-[var(--line-35)] hover:text-[var(--fg)]"
                  onMouseEnter={() => setCursor("link")}
                  onMouseLeave={resetCursor}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>

            <p className="text-xs tracking-[0.12em] text-[var(--fg-45)] uppercase">
              © {year} All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
