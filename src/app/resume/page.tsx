import Link from "next/link";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import { site } from "@/data/site";

export const metadata = {
  title: `Resume | ${site.name}`,
  description: `${site.name}, ${site.title}. Read the CV here or download it as a PDF.`,
};

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-[#070707] text-[#f2f2f2]">
      <header className="sticky top-0 z-30 border-b border-white/8 bg-[#070707]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 py-4 md:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] text-white/55 uppercase transition-colors hover:text-white"
          >
            <ArrowLeft size={14} /> Back to portfolio
          </Link>

          <span className="hidden text-[11px] tracking-[0.2em] text-white/40 uppercase sm:block">
            {site.name} · Resume
          </span>

          <div className="flex items-center gap-2">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/18 px-3 py-1.5 text-[10px] tracking-[0.16em] text-white/70 uppercase transition-colors hover:border-white/40 hover:text-white"
            >
              <ExternalLink size={12} /> Open
            </a>
            <a
              href="/resume.pdf"
              download="Mohamed-Khaled-CV.pdf"
              style={{ color: "#0b0b0b" }} className="inline-flex items-center gap-1.5 rounded-full bg-[#f2f2f2] px-3.5 py-1.5 text-[10px] font-medium tracking-[0.16em] text-[#0b0b0b] uppercase transition-colors hover:bg-white"
            >
              <Download size={12} /> Download
            </a>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-[1200px] px-5 pt-14 pb-10 md:px-8">
        <p className="text-[11px] tracking-[0.28em] text-white/45 uppercase">
          Resume
        </p>
        <h1 className="mt-4 font-[family-name:var(--font-display)] text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.02] font-semibold tracking-[-0.03em]">
          {site.name}
        </h1>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/60">
          {site.title} · {site.education} · {site.location}. One page, kept
          current. Read it below, or download the PDF and keep it.
        </p>
        <p className="mt-2 text-[13px] text-white/40">{site.email}</p>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 pb-20 md:px-8">
        <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#0c0c0c] shadow-[0_40px_120px_rgba(0,0,0,0.55)]">
          <div className="flex items-center justify-between gap-3 border-b border-white/8 px-4 py-2.5">
            <span className="text-[10px] tracking-[0.18em] text-white/40 uppercase">
              resume.pdf
            </span>
            <a
              href="/resume.pdf"
              download="Mohamed-Khaled-CV.pdf"
              className="text-[10px] tracking-[0.16em] text-white/55 uppercase transition-colors hover:text-white"
            >
              Download
            </a>
          </div>

          <object
            data="/resume.pdf#view=FitH"
            type="application/pdf"
            className="h-[78vh] min-h-[520px] w-full bg-[#141414]"
            aria-label={`${site.name} resume`}
          >
            <div className="flex h-[520px] flex-col items-center justify-center gap-4 px-6 text-center">
              <p className="text-sm text-white/60">
                This browser will not show the PDF inside the page.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-[11px] tracking-[0.16em] uppercase transition-colors hover:border-white/45"
                >
                  <ExternalLink size={13} /> Open the PDF
                </a>
                <a
                  href="/resume.pdf"
                  download="Mohamed-Khaled-CV.pdf"
                  style={{ color: "#0b0b0b" }} className="inline-flex items-center gap-1.5 rounded-full bg-[#f2f2f2] px-4 py-2 text-[11px] font-medium tracking-[0.16em] text-[#0b0b0b] uppercase"
                >
                  <Download size={13} /> Download it
                </a>
              </div>
            </div>
          </object>
        </div>

        <p className="mt-4 text-[12px] text-white/35">
          If the preview does not load on your phone, use Download, or open the
          PDF on its own.
        </p>
      </section>
    </main>
  );
}
