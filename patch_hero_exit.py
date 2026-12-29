from pathlib import Path

p = Path("src/components/sections/Hero.tsx")
s = p.read_text()

# 1. track the last pointer position so the effect can leave from it
s = s.replace(
    "  const shockRef = useRef<HTMLDivElement>(null);",
    "  const shockRef = useRef<HTMLDivElement>(null);\n"
    "  const exitRef = useRef({ x: 50, y: 42 });",
)

s = s.replace(
    """    if (duo) {
      duo.style.setProperty("--mx", `${px * 100}%`);
      duo.style.setProperty("--my", `${py * 100}%`);
    }""",
    """    exitRef.current = { x: px * 100, y: py * 100 };

    if (duo) {
      duo.style.setProperty("--mx", `${px * 100}%`);
      duo.style.setProperty("--my", `${py * 100}%`);
    }""",
)

# 2. the effect closes where the pointer leaves, not in the middle of the photo
old_reset = """  const resetPhoto = () => {
    setHovered(false);
    setLocked(false);
    setSpot(SPOT_REST);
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
    const duo = duotoneRef.current;
    if (duo) {
      duo.style.setProperty("--mx", "50%");
      duo.style.setProperty("--my", "42%");
    }
  };

  const onPointerLeave = () => {
    resetPhoto();
  };"""

new_reset = """  const resetPhoto = (exit?: { x: number; y: number }) => {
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
  };"""

assert old_reset in s
s = s.replace(old_reset, new_reset)

# 3. on click the photo says what he is open to, with a real way to reach him
old_hint = """            <div
              className={`pointer-events-none absolute bottom-4 left-4 z-30 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-[10px] tracking-[0.16em] uppercase backdrop-blur-sm transition-all duration-500 ${
                active ? "opacity-0" : "opacity-100"
              } ${isTouch ? "text-white/55" : "hidden md:block text-white/70"}`}
              aria-hidden
            >
              Click the photo
            </div>"""

new_hint = """            <div
              className={`pointer-events-none absolute bottom-4 left-4 z-30 rounded-full border border-white/20 bg-black/40 px-3 py-1.5 text-[10px] tracking-[0.16em] uppercase backdrop-blur-sm transition-all duration-500 ${
                active ? "opacity-0" : "opacity-100"
              } ${isTouch ? "text-white/55" : "hidden md:block text-white/70"}`}
              aria-hidden
            >
              Click the photo
            </div>

            <div
              className={`absolute inset-x-3 bottom-3 z-30 rounded-2xl border border-white/15 bg-[#0b0b0b]/80 p-4 backdrop-blur-md transition-all duration-500 ${
                locked
                  ? "translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-3 opacity-0"
              }`}
              onClick={(event) => event.stopPropagation()}
            >
              <p className="text-[10px] tracking-[0.22em] text-[#7dd3fc] uppercase">
                Open to work
              </p>
              <p className="mt-2 font-[family-name:var(--font-display)] text-[15px] leading-snug font-medium text-white">
                Frontend developer, looking for the next team or project.
              </p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-white/60">
                A company, a freelance job, or a business that needs something
                built. If you have an idea, I would like to hear it.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${site.email}`}
                  onClick={(event) => event.stopPropagation()}
                  className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-[11px] tracking-[0.12em] text-white uppercase transition-colors hover:bg-white/20"
                >
                  Email me
                </a>
                <a
                  href={site.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(event) => event.stopPropagation()}
                  className="text-[11px] tracking-[0.12em] text-white/55 uppercase transition-colors hover:text-white/85"
                >
                  LinkedIn
                </a>
              </div>
            </div>"""

assert old_hint in s
s = s.replace(old_hint, new_hint)

p.write_text(s)
print("patched")
