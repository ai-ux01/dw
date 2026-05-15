import Link from "next/link";

const cases = [
  {
    title: "Commerce replatform",
    tag: "Next.js · CWV",
    summary:
      "Cut legacy template weight, restored crawl clarity, and shipped staged PDP experiments with consent-safe analytics.",
    status: "Sample narrative",
  },
  {
    title: "B2B demand system",
    tag: "GA4 · Paid",
    summary:
      "Server-side tagging, offline imports, and weekly creative tests tied to pipeline stages—not vanity clicks.",
    status: "Sample narrative",
  },
  {
    title: "Design system rollout",
    tag: "Product · A11y",
    summary:
      "Component library, motion notes, and accessibility checks in CI so marketing and product ship from the same primitives.",
    status: "Sample narrative",
  },
];

export function WorkTeasers() {
  return (
    <section className="scroll-mt-28 pb-24 md:pb-32" aria-labelledby="work-teasers-heading">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <header className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-teal-500/90">Work</p>
          <h2
            id="work-teasers-heading"
            className="font-display mt-3 text-[1.85rem] font-semibold tracking-[-0.03em] text-zinc-50 md:text-4xl md:leading-[1.12]"
          >
            Outcomes we build toward
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-zinc-500 md:text-base">
            Placeholder narratives until live case studies ship—each row mirrors how we write real
            engagements: constraints, moves, and proof you can verify.
          </p>
        </header>

        <ul className="mt-14 grid gap-5 md:gap-6">
          {cases.map((item) => (
            <li
              key={item.title}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7 transition duration-300 hover:border-teal-500/15 hover:bg-white/[0.035] md:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-xl font-semibold tracking-tight text-zinc-50">{item.title}</h3>
                <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-500">
                  {item.status}
                </span>
              </div>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-teal-400/80">{item.tag}</p>
              <p className="mt-4 text-[14px] leading-relaxed text-zinc-500 md:text-[15px]">{item.summary}</p>
            </li>
          ))}
        </ul>

        <p className="mt-12 text-center text-[14px] text-zinc-500">
          Ready to add your story here?{" "}
          <Link href="/contact" className="font-semibold text-teal-400/95 underline-offset-4 hover:text-teal-300 hover:underline">
            Start a conversation
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
