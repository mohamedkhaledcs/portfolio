export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#070707] px-6 text-center text-[#f2f2f2]">
      <p className="mb-4 text-[11px] tracking-[0.28em] text-white/40 uppercase">
        Error
      </p>
      <h1 className="font-[family-name:var(--font-display)] text-[clamp(5rem,18vw,10rem)] leading-none font-semibold tracking-[-0.05em]">
        404
      </h1>
      <p className="mt-4 max-w-sm text-white/50">
        This page drifted out of the composition.
      </p>
      <a
        href="/"
        className="mt-10 rounded-full border border-white/18 px-6 py-3 text-[12px] tracking-[0.18em] uppercase transition-colors hover:border-white/40"
      >
        Back home
      </a>
    </main>
  );
}
