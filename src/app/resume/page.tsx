import Link from "next/link";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import { site } from "@/data/site";
import { ThemeSwitch } from "@/components/theme/ThemeSwitch";

export const metadata = {
  title: `Resume | ${site.name}`,
  description: `${site.name}, ${site.title}. Read the CV here or download it as a PDF.`,
};

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
      <header className="sticky top-0 z-30 border-b border-[var(--line-8)] bg-[var(--bg-2)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 py-4 md:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] text-[var(--fg-55)] uppercase transition-colors hover:text-[var(--fg)]"
          >
            <ArrowLeft size={14} /> Back to portfolio
          </Link>

          <span className="hidden text-[11px] tracking-[0.2em] text-[var(--fg-40)] uppercase sm:block">
            {site.name} · Resume
          </span>

          <div className="flex items-center gap-2">
            <ThemeSwitch label="Dark mode" />
            <a
              href="/mohamed%20khaled%20cv.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line-18)] px-3 py-1.5 text-[10px] tracking-[0.16em] text-[var(--fg-70)] uppercase transition-colors hover:border-[var(--line-40)] hover:text-[var(--fg)]"
            >
              <ExternalLink size={12} /> Open
            </a>
            <a
              href="/mohamed%20khaled%20cv.pdf"
              download="mohamed khaled cv.pdf"
              style={{ color: "var(--bg)" }} className="inline-flex items-center gap-1.5 rounded-full bg-[var(--fg)] px-3.5 py-1.5 text-[10px] font-medium tracking-[0.16em] uppercase transition-opacity hover:opacity-85"
            >
              <Download size={12} /> Download
            </a>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-[1200px] px-5 pt-14 pb-10 md:px-8">
        <p className="text-[11px] tracking-[0.28em] text-[var(--fg-45)] uppercase">
          Resume
        </p>
        <h1 className="mt-4 font-[family-name:var(--font-display)] text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.02] font-semibold tracking-[-0.03em]">
          {site.name}
        </h1>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[var(--fg-60)]">
          {site.title} · {site.education} · {site.location}. One page, kept
          current. Read it below, or download the PDF and keep it.
        </p>
        <p className="mt-2 text-[13px] text-[var(--fg-40)]">{site.email}</p>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 pb-20 md:px-8">
        <div className="overflow-hidden rounded-2xl border border-[var(--line-12)] bg-[var(--surface)] shadow-[0_40px_120px_var(--shadow-mid)]">
          <div className="flex items-center justify-between gap-3 border-b border-[var(--line-8)] px-4 py-2.5">
            <span className="text-[10px] tracking-[0.18em] text-[var(--fg-40)] uppercase">
              mohamed khaled cv.pdf
            </span>
            <a
              href="/mohamed%20khaled%20cv.pdf"
              download="mohamed khaled cv.pdf"
              className="text-[10px] tracking-[0.16em] text-[var(--fg-55)] uppercase transition-colors hover:text-[var(--fg)]"
            >
              Download
            </a>
          </div>

          <object
            data="/mohamed%20khaled%20cv.pdf#view=FitH"
            type="application/pdf"
            className="h-[78vh] min-h-[520px] w-full bg-[var(--surface-2)]"
            aria-label={`${site.name} resume`}
          >
            <div className="flex h-[520px] flex-col items-center justify-center gap-4 px-6 text-center">
              <p className="text-sm text-[var(--fg-60)]">
                This browser will not show the PDF inside the page.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href="/mohamed%20khaled%20cv.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line-20)] px-4 py-2 text-[11px] tracking-[0.16em] uppercase transition-colors hover:border-[var(--line-45)]"
                >
                  <ExternalLink size={13} /> Open the PDF
                </a>
                <a
                  href="/mohamed%20khaled%20cv.pdf"
                  download="mohamed khaled cv.pdf"
                  style={{ color: "var(--bg)" }} className="inline-flex items-center gap-1.5 rounded-full bg-[var(--fg)] px-4 py-2 text-[11px] font-medium tracking-[0.16em] uppercase"
                >
                  <Download size={13} /> Download it
                </a>
              </div>
            </div>
          </object>
        </div>

        <p className="mt-4 text-[12px] text-[var(--fg-35)]">
          If the preview does not load on your phone, use Download, or open the
          PDF on its own.
        </p>
      </section>
    </main>
  );
}
