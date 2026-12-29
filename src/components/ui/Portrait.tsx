"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/animations/gsap";
import { useCursor } from "@/hooks/useCursor";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/cn";

type Props = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  parallax?: boolean;
  interactive?: boolean;
  sizes?: string;
};

export function Portrait({
  src,
  alt,
  className,
  imgClassName,
  priority,
  parallax = true,
  interactive = true,
  sizes = "(max-width: 768px) 85vw, (max-width: 1200px) 40vw, 433px",
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const breathTween = useRef<ReturnType<typeof gsap.to> | null>(null);
  const framedRef = useRef(false);
  const [framed, setFramed] = useState(false);
  const { setCursor, resetCursor } = useCursor();
  const reduced = usePrefersReducedMotion();

  const applyCursor = useCallback(
    (isFramed: boolean) => {
      if (!interactive) return;
      if (isFramed) setCursor("close", "CLOSE");
      else setCursor("image", "FRAME");
    },
    [interactive, setCursor],
  );

  useGSAP(
    () => {
      if (reduced || !parallax || !wrapRef.current) return;

      if (!framedRef.current) {
        breathTween.current = gsap.to(imgRef.current, {
          y: 6,
          duration: 3.2,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      }

      const onMove = (e: MouseEvent) => {
        if (framedRef.current) return;
        const el = wrapRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(imgRef.current, {
          rotateY: x * 5,
          rotateX: -y * 3.5,
          x: x * 10,
          y: y * 8,
          duration: 0.75,
          ease: "power2.out",
          overwrite: "auto",
        });
      };

      const onLeave = () => {
        if (framedRef.current) return;
        gsap.to(imgRef.current, {
          rotateY: 0,
          rotateX: 0,
          x: 0,
          y: 0,
          duration: 0.95,
          ease: "power3.out",
        });
      };

      const el = wrapRef.current;
      el.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);
      return () => {
        breathTween.current?.kill();
        el.removeEventListener("mousemove", onMove);
        el.removeEventListener("mouseleave", onLeave);
      };
    },
    { dependencies: [parallax, reduced] },
  );

  const toggleFrame = () => {
    if (!interactive) return;
    const next = !framedRef.current;
    framedRef.current = next;
    setFramed(next);
    applyCursor(next);

    if (reduced) {
      if (frameRef.current) {
        gsap.set(frameRef.current, { opacity: next ? 1 : 0 });
      }
      if (veilRef.current) {
        gsap.set(veilRef.current, { opacity: next ? 1 : 0 });
      }
      return;
    }

    breathTween.current?.pause();

    if (next) {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .to(
          imgRef.current,
          {
            rotateY: 0,
            rotateX: 0,
            x: 0,
            y: 0,
            scale: 1.04,
            duration: 0.7,
          },
          0,
        )
        .to(
          frameRef.current,
          { opacity: 1, scale: 1, duration: 0.65 },
          0.05,
        )
        .to(veilRef.current, { opacity: 1, duration: 0.5 }, 0);
    } else {
      gsap
        .timeline({
          defaults: { ease: "power3.out" },
          onComplete: () => {
            breathTween.current?.restart();
          },
        })
        .to(frameRef.current, { opacity: 0, scale: 0.96, duration: 0.45 }, 0)
        .to(veilRef.current, { opacity: 0, duration: 0.4 }, 0)
        .to(imgRef.current, { scale: 1, duration: 0.55 }, 0.05);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFrame();
    }
  };

  return (
    <div
      ref={wrapRef}
      className={cn("relative [perspective:1100px]", className)}
    >
      <div
        ref={veilRef}
        className="pointer-events-none absolute -inset-[18%] z-[1] rounded-[2rem] bg-[var(--bg)]/55 opacity-0"
        aria-hidden
      />

      <button
        type="button"
        className={cn(
          "relative z-[2] block h-full w-full border-0 bg-transparent p-0 text-left",
          interactive ? "cursor-pointer" : "pointer-events-none",
        )}
        data-cursor={framed ? "close" : "image"}
        data-cursor-label={framed ? "CLOSE" : "FRAME"}
        aria-label={
          framed
            ? "Close portrait frame"
            : "Frame portrait for a closer look"
        }
        aria-pressed={framed}
        onClick={toggleFrame}
        onKeyDown={onKeyDown}
        onMouseEnter={() => applyCursor(framed)}
        onMouseLeave={resetCursor}
        disabled={!interactive}
      >
        <div
          ref={stageRef}
          className="relative h-full w-full"
        >
          <div
            ref={imgRef}
            className={cn(
              "relative h-full w-full will-change-transform [transform-style:preserve-3d]",
              imgClassName,
            )}
          >
            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              sizes={sizes}
              quality={85}
              className="object-contain object-bottom drop-shadow-[0_30px_80px_var(--shadow-mid)]"
            />
            <div
              className={cn(
                "pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,var(--hair),transparent_55%)] transition-opacity duration-500",
                framed ? "opacity-100" : "opacity-60",
              )}
            />
          </div>

          <div
            ref={frameRef}
            className="pointer-events-none absolute inset-[-2%] scale-[0.96] opacity-0"
            aria-hidden
          >
            <div className="absolute inset-0 rounded-[1.35rem] border border-[var(--line-35)] shadow-[0_0_0_1px_var(--shadow-soft),inset_0_0_40px_var(--shadow-soft)]" />
            <div className="absolute top-3 left-3 h-5 w-5 border-t border-l border-[var(--line-55)]" />
            <div className="absolute top-3 right-3 h-5 w-5 border-t border-r border-[var(--line-55)]" />
            <div className="absolute bottom-3 left-3 h-5 w-5 border-b border-l border-[var(--line-55)]" />
            <div className="absolute right-3 bottom-3 h-5 w-5 border-r border-b border-[var(--line-55)]" />
            <div className="absolute top-1/2 left-4 h-8 w-px -translate-y-1/2 bg-[var(--fill-25)]" />
            <div className="absolute top-1/2 right-4 h-8 w-px -translate-y-1/2 bg-[var(--fill-25)]" />
            <p className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-[0.28em] text-[var(--fg-55)] uppercase">
              Frame
            </p>
          </div>
        </div>
      </button>
    </div>
  );
}
