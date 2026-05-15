const faqs = [
  {
    q: "How do you price engagements?",
    a: "We scope fixed phases (audit, build, retain) with clear exit criteria. Larger programs split into weekly increments so you can pause or pivot without a cliff.",
  },
  {
    q: "What does “AI-accelerated” mean in practice?",
    a: "Models draft and explore; humans review every client-facing artifact. Automation handles repetitive checks—types, lint, previews—not judgment calls on brand or risk.",
  },
  {
    q: "Can you work with our existing stack?",
    a: "Yes. We integrate with your repo, analytics, and ad accounts. Migrations are planned with redirects, tracking parity, and rollback paths—not a big-bang cutover.",
  },
  {
    q: "How fast can we see movement?",
    a: "Technical SEO and performance fixes often show in Search Console and CWV within weeks; product and demand work compound from the first shipped increment with agreed metrics.",
  },
];

export function FaqSection() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <section className="border-t border-white/[0.06] py-20 md:py-28" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <header className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-teal-500/90">FAQ</p>
          <h2
            id="faq-heading"
            className="font-display mt-3 text-[1.85rem] font-semibold tracking-[-0.03em] text-zinc-50 md:text-4xl md:leading-[1.12]"
          >
            Questions teams ask before we start
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-zinc-500 md:text-base">
            Straight answers on pricing shape, AI use, stack fit, and timelines—so procurement and
            engineering stay aligned.
          </p>
        </header>

        <ul className="mt-12 space-y-3 md:mt-14">
          {faqs.map((item) => (
            <li key={item.q} className="rounded-2xl border border-white/[0.07] bg-white/[0.02]">
              <details className="group p-6 md:p-7">
                <summary className="cursor-pointer list-none font-display text-lg font-semibold tracking-tight text-zinc-100 outline-none marker:content-none [&::-webkit-details-marker]:hidden">
                  <span className="flex items-start justify-between gap-4">
                    {item.q}
                    <span
                      className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.04] font-mono text-xs text-teal-300/90 transition group-open:rotate-45"
                      aria-hidden
                    >
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-4 text-[14px] leading-relaxed text-zinc-500 md:text-[15px]">{item.a}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
