"use client";

import Link from "next/link";

const hubs = [
  {
    href: "/services",
    eyebrow: "Capability surface",
    title: "Services",
    copy: "Engineering, product, SEO, and demand—scoped as one accountable thread.",
    gradient: "from-violet-600/25 via-teal-500/10 to-transparent",
    ring: "group-hover:border-teal-400/35 group-hover:shadow-[0_24px_80px_-32px_rgba(45,212,191,0.18)]",
  },
  {
    href: "/work",
    eyebrow: "Signals",
    title: "Work",
    copy: "Sample narratives and the shape of case studies—constraints, moves, and proof you can verify.",
    gradient: "from-amber-500/12 via-violet-600/14 to-transparent",
    ring: "group-hover:border-amber-400/25 group-hover:shadow-[0_24px_80px_-32px_rgba(251,191,36,0.12)]",
  },
  {
    href: "/about",
    eyebrow: "Operating loop",
    title: "Approach",
    copy: "Align, ship weekly, measure—artifacts your team can fork, not a black box.",
    gradient: "from-teal-500/20 via-violet-500/12 to-transparent",
    ring: "group-hover:border-violet-400/30 group-hover:shadow-[0_24px_80px_-32px_rgba(139,92,246,0.15)]",
  },
  {
    href: "/contact",
    eyebrow: "Next step",
    title: "Contact",
    copy: "Fit, phases, and effort you can act on—no recycled pitch deck.",
    gradient: "from-emerald-500/15 via-violet-600/18 to-transparent",
    ring: "group-hover:border-emerald-400/30 group-hover:shadow-[0_24px_80px_-32px_rgba(52,211,153,0.14)]",
  },
];

export function SectionHub() {
  return (
    <section className="py-20 md:py-28" aria-labelledby="section-hub-heading">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <header className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-teal-500/90">
            Explore
          </p>
          <h2
            id="section-hub-heading"
            className="font-display mt-3 text-[1.85rem] font-semibold tracking-[-0.03em] text-zinc-50 md:text-4xl md:leading-[1.12]"
          >
            Go deeper on each surface
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-zinc-500 md:text-base">
            Full pages for services, sample work, how we operate, and how to reach us—each with its own
            motion and focus.
          </p>
        </header>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
          {hubs.map((item, i) => (
            <li key={item.href} className="hub-card-enter" style={{ animationDelay: `${80 + i * 110}ms` }}>
              <Link
                href={item.href}
                className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7 transition duration-500 ease-out hover:-translate-y-1 md:p-8 ${item.ring}`}
              >
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br opacity-80 transition duration-500 group-hover:opacity-100 ${item.gradient}`}
                  aria-hidden
                />
                <div className="relative flex flex-1 flex-col">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                    {item.eyebrow}
                  </span>
                  <span className="font-display mt-3 text-2xl font-semibold tracking-tight text-zinc-50">
                    {item.title}
                  </span>
                  <p className="mt-3 flex-1 text-[13px] leading-relaxed text-zinc-500 md:text-sm">
                    {item.copy}
                  </p>
                  <span className="mt-8 inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-teal-400/90 transition duration-300 group-hover:gap-3">
                    Open page
                    <span aria-hidden className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
