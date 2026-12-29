"use client";

import {
  useRef,
  type ButtonHTMLAttributes,
  type AnchorHTMLAttributes,
  type ReactNode,
} from "react";
import { gsap } from "@/animations/gsap";
import { useCursor } from "@/hooks/useCursor";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/cn";

type Shared = {
  children: ReactNode;
  className?: string;
  magnetic?: boolean;
};

type AsButton = Shared &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type AsAnchor = Shared &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export function MagneticButton(props: AsButton | AsAnchor) {
  const { children, className, magnetic = true, ...rest } = props;
  const ref = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  const { setCursor, resetCursor } = useCursor();
  const reduced = usePrefersReducedMotion();

  const onMove = (e: React.MouseEvent) => {
    if (!magnetic || reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(ref.current, {
      x: x * 0.28,
      y: y * 0.28,
      duration: 0.35,
      ease: "power2.out",
    });
  };

  const onLeave = () => {
    resetCursor();
    if (!ref.current || reduced) return;
    gsap.to(ref.current, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "power3.out",
    });
  };

  const sharedClass = cn(
    "group inline-flex items-center gap-2 rounded-full border border-[var(--line-18)] px-6 py-3 text-[12px] font-medium tracking-[0.18em] text-[var(--fg)] uppercase transition-[border-color,box-shadow,background,transform] duration-300 hover:border-[var(--accent)]/40 hover:bg-[var(--fill-4)] hover:shadow-[0_0_28px_var(--accent-12)] active:scale-[0.97]",
    className,
  );

  if ("href" in props && props.href) {
    const { href, ...anchorRest } = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={sharedClass}
        onMouseEnter={() => setCursor("button")}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        {...anchorRest}
      >
        {children}
        <span className="transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type="button"
      className={sharedClass}
      onMouseEnter={() => setCursor("button")}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
      <span className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </button>
  );
}
