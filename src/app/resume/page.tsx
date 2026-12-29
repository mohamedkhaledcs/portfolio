import { site } from "@/data/site";
import { experience } from "@/data/experience";
import { stack } from "@/data/skills";

export const metadata = {
  title: `Resume | ${site.name}`,
};

export default function ResumePage() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-16 text-[#f2f2f2]">
      <a
        href="/"
        className="mb-10 inline-block text-sm tracking-[0.16em] text-white/55 uppercase transition-colors hover:text-white"
      >
        ← Back to portfolio
      </a>

      <h1 className="font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight">
        {site.name}
      </h1>
      <p className="mt-2 text-white/55">
        {site.title} · {site.education} · {site.location}
      </p>
      <p className="mt-1 text-sm text-white/40">{site.email}</p>

      <section className="mt-12">
        <h2 className="mb-4 text-xs tracking-[0.22em] text-white/40 uppercase">
          Experience
        </h2>
        <ul className="space-y-6">
          {experience.map((item) => (
            <li key={item.id} className="border-b border-white/8 pb-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-medium">
                  {item.role} | {item.organization}
                </p>
                <span className="text-sm text-white/40">{item.period}</span>
              </div>
              <p className="mt-2 text-sm text-white/55">{item.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-xs tracking-[0.22em] text-white/40 uppercase">
          Stack
        </h2>
        {stack.map((group) => (
          <div key={group.label} className="mb-4">
            <p className="mb-2 text-sm text-white/45">{group.label}</p>
            <p className="text-sm text-white/70">{group.items.join(" · ")}</p>
          </div>
        ))}
      </section>
    </main>
  );
}
