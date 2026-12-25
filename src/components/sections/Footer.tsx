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
    <footer className="relative z-10 overflow-hidden border-t border-white/10">
      <div className="relative min-h-[340px] md:min-h-[420px]">
        <Image
          src="/images/portraits/about-profile.png"
          alt=""
          fill
          sizes="100vw"
          quality={75}
          className="object-cover object-[50%_18%] opacity-[0.32] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-[#070707]/80 to-[#070707]/45" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,transparent_20%,rgba(7,7,7,0.55)_75%)]" />

        <div className="relative z-10 mx-auto flex h-full min-h-[340px] max-w-[1400px] flex-col justify-between px-5 py-12 md:min-h-[420px] md:px-8 md:py-14">
          <p className="max-w-lg font-[family-name:var(--font-hand)] text-3xl text-[#f5d76e]/90 md:text-4xl">
            Just a developer who cares ♥
          </p>

          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-[#f2f2f2]">
                {site.name}
              </p>
              <p className="mt-1 text-sm text-white/55">{site.title}</p>
              <p className="mt-1 text-sm text-white/45">{site.location}</p>
            </div>

            <div className="flex items-center gap-3">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/14 text-white/65 transition-colors hover:border-white/35 hover:text-white"
                  onMouseEnter={() => setCursor("link")}
                  onMouseLeave={resetCursor}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>

            <p className="text-xs tracking-[0.12em] text-white/45 uppercase">
              © {year} All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
