const sectors = ["B2B SaaS", "Commerce", "Fintech", "Health", "Media"];

export function SocialProofStrip() {
  return (
    <section
      className="border-y border-white/[0.06] bg-[#0a0616]/90 py-10 md:py-12"
      aria-labelledby="social-proof-heading"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 md:flex-row md:items-center md:justify-between md:gap-10 md:px-8">
        <div className="max-w-md">
          <p id="social-proof-heading" className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-600">
            Proof of fit
          </p>
          <p className="mt-2 font-display text-lg font-semibold tracking-tight text-zinc-200 md:text-xl">
            Built for teams that measure launches in outcomes
          </p>
        </div>
        <ul className="flex flex-wrap gap-2.5 md:justify-end" aria-label="Sectors we often work with">
          {sectors.map((label) => (
            <li
              key={label}
              className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-500"
            >
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
