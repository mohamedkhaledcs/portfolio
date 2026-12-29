"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { gsap, useGSAP } from "@/animations/gsap";
import { site } from "@/data/site";
import { useCursor } from "@/hooks/useCursor";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

const contacts = [
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
  },
  {
    label: "GitHub",
    value: "github.com/mohamedkhaledcs",
    href: site.socials.github,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/mohamedkhaledcs",
    href: site.socials.linkedin,
  },
] as const;

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const { setCursor, resetCursor } = useCursor();

  useGSAP(
    () => {
      if (reduced) return;
      gsap.from("[data-contact-reveal]", {
        y: 40,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 70%",
        },
      });
    },
    { scope: ref, dependencies: [reduced] },
  );

  return (
    <section
      id="contact"
      ref={ref}
      className="relative z-10 px-5 py-28 md:px-8 md:py-36"
    >
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p
            data-contact-reveal
            className="mb-4 text-[11px] tracking-[0.28em] text-[var(--fg-55)] uppercase"
          >
            06 | Contact
          </p>
          <h2
            data-contact-reveal
            className="font-[family-name:var(--font-display)] text-[clamp(2.6rem,8vw,6rem)] leading-[0.92] font-semibold tracking-[-0.04em] text-[var(--fg)]"
          >
            Let&apos;s build
            <br />
            <span className="underline decoration-[var(--hand)]/70 decoration-[3px] underline-offset-8">
              something.
            </span>
          </h2>
          <p
            data-contact-reveal
            className="mt-6 max-w-md text-[15px] leading-relaxed text-[var(--fg-60)]"
          >
            Open to collaborations, conversations, and opportunities where
            frontend craft actually matters.
          </p>

          <ul data-contact-reveal className="mt-10 max-w-lg divide-y divide-[var(--line-8)]">
            {contacts.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target={item.label === "Email" ? undefined : "_blank"}
                  rel={
                    item.label === "Email" ? undefined : "noopener noreferrer"
                  }
                  className="group flex items-center justify-between gap-4 py-4 transition-colors"
                  onMouseEnter={() => setCursor("link")}
                  onMouseLeave={resetCursor}
                >
                  <div>
                    <p className="text-[11px] tracking-[0.18em] text-[var(--fg-55)] uppercase">
                      {item.label}
                    </p>
                    <p className="mt-1 text-[var(--fg-80)] transition-colors group-hover:text-[var(--accent)]">
                      {item.value}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="text-[var(--fg-30)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div data-contact-reveal className="relative mx-auto w-full max-w-sm">
          <div className="relative rotate-2 overflow-hidden rounded-2xl border border-[var(--line-12)] bg-[var(--surface-2)] p-3 shadow-[0_30px_80px_var(--shadow-mid)]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[var(--bg-2)]">
              <Image
                src="/images/mohamed/contact.webp"
                alt={`${site.name}`}
                fill
                sizes="360px"
                className="object-cover object-[50%_22%]"
              />
            </div>
            <p className="mt-3 px-1 font-[family-name:var(--font-hand)] text-lg text-[var(--hand)]/85">
              Good ideas. Better people.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
