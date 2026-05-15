import Link from "next/link";
import { StaggerGrid } from "@/components/StaggerGrid";

const services = [
  {
    tag: "Engineering",
    title: "Web development",
    description:
      "Turn legacy stacks into something you can iterate: typed Next.js, APIs, and dashboards with observability baked in. Weekly drops with previews and performance budgets—so each release transforms stability, not just the changelog.",
    accent:
      "from-violet-500/[0.08] via-transparent to-indigo-950/[0.15]",
    iconWrap: "bg-violet-500/10 text-violet-200 group-hover:bg-violet-500/[0.14]",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.35} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22 12l-4.75 5.25m-10.5 0L2 12l4.75-5.25m7.02 9.48v0a4.5 4.5 0 01-6.36 0l-3.75-3.75a4.5 4.5 0 010-6.36l3.75-3.75a4.5 4.5 0 016.36 0l3.75 3.75a4.5 4.5 0 010 6.36z" />
      </svg>
    ),
  },
  {
    tag: "Product",
    title: "Design & UX",
    description:
      "Transform first impressions into finished tasks: clear hierarchy, resilient components, and flows that scale. Figma libraries, motion notes, and specs your engineers can ship without interpretation tax.",
    accent: "from-rose-500/[0.07] via-transparent to-zinc-950/[0.2]",
    iconWrap: "bg-rose-500/10 text-rose-200 group-hover:bg-rose-500/[0.14]",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.35} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128m9.476-9.476a4.5 4.5 0 00-8.4 2.245c0 .399.078.78.22 1.128a3 3 0 005.78 1.122 2.25 2.25 0 012.4 2.245z" />
      </svg>
    ),
  },
  {
    tag: "Discoverability",
    title: "SEO",
    description:
      "Transform crawl and content into qualified demand: indexation, schema, internal linking, and CWV as part of the build—not a post-launch patch. Architecture mirrors how buyers search so traffic lands on pages that earn revenue.",
    accent: "from-emerald-500/[0.08] via-transparent to-emerald-950/[0.12]",
    iconWrap: "bg-emerald-500/10 text-emerald-200 group-hover:bg-emerald-500/[0.14]",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.35} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" />
      </svg>
    ),
  },
  {
    tag: "Demand",
    title: "Digital marketing",
    description:
      "Transform spend into proof: consent-safe tagging, server-side where it matters, and reporting your CFO can trace. Creative and bids evolve from cohort and conversion data—not quarterly guesses.",
    accent: "from-amber-500/[0.06] via-transparent to-teal-950/[0.15]",
    iconWrap: "bg-amber-500/10 text-amber-200 group-hover:bg-amber-500/[0.12]",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.35} aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
      </svg>
    ),
  },
];

export function Services() {
  return (
    <section id="services" className="scroll-mt-28 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <header className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-teal-500/90">
            Capability surface
          </p>
          <h2 className="font-display mt-3 text-[1.85rem] font-semibold tracking-[-0.03em] text-zinc-50 md:text-4xl md:leading-[1.15]">
            Four disciplines, one through-line
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-zinc-500 md:text-base">
            Engineering, product craft, discoverability, and demand—scoped so each
            reinforces the next. Pick a lane or run them together; the objective is
            the same: measurable change you can defend in a review—with artifacts
            your team can fork, not a black box.
          </p>
        </header>

        <StaggerGrid className="mt-16 grid gap-5 sm:grid-cols-2 lg:gap-6">
          {services.map((item) => (
            <li
              key={item.title}
              className={`group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-gradient-to-br p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] ring-1 ring-inset ring-white/[0.03] backdrop-blur-[2px] transition duration-500 ease-out hover:-translate-y-1 hover:border-teal-500/20 hover:shadow-[0_24px_56px_-28px_rgba(45,212,191,0.14),inset_0_1px_0_rgba(255,255,255,0.06)] ${item.accent}`}
            >
              <div className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">
                      {item.tag}
                    </span>
                    <div
                      className={`inline-flex rounded-xl bg-white/[0.04] p-3 transition duration-300 ${item.iconWrap}`}
                    >
                      {item.icon}
                    </div>
                  </div>
                  <h3 className="font-display mt-5 text-xl font-semibold tracking-tight text-zinc-50">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[13px] leading-[1.65] text-zinc-500 md:text-sm md:leading-relaxed">
                    {item.description}
                  </p>
                  <Link
                    href="/contact"
                    className="mt-7 inline-flex items-center gap-2 text-[13px] font-semibold text-teal-400/95 transition duration-300 hover:gap-3 hover:text-teal-300"
                  >
                    Talk about this scope
                    <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </Link>
              </div>
            </li>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
