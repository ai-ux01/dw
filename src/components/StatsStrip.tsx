import { StaggerGrid } from "@/components/StaggerGrid";

const metrics = [
  {
    value: "≤2.5s",
    label: "LCP budget",
    detail:
      "We design transforms around a strict performance budget—field scores vary, but the bar stays explicit in reviews.",
  },
  {
    value: "Weekly",
    label: "Ship cadence",
    detail:
      "Preview URLs and changelogs each week so stakeholders see working software, not slide commentary.",
  },
  {
    value: "100%",
    label: "Senior review",
    detail:
      "Client-facing design, copy, and code pass human review before release—models accelerate, they do not own the bar.",
  },
];

export function StatsStrip() {
  return (
    <section className="relative bg-[#0a0616] py-14 md:py-16" aria-labelledby="stats-heading">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_80%_at_50%_-15%,rgba(139,92,246,0.09),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(103deg,transparent_0%,rgba(32,1,94,0.08)_42%,rgba(36,20,66,0.06)_56%,transparent_90%)]" />
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <header className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-teal-500/90">Operating metrics</p>
          <h2
            id="stats-heading"
            className="font-display mt-3 text-[1.35rem] font-semibold tracking-[-0.03em] text-zinc-50 md:text-2xl"
          >
            Proof you can read in tools and calendars
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-zinc-500 md:text-[15px]">
            Numbers we optimize for—paired with how we behave so progress stays legible to product, finance, and search
            systems alike.
          </p>
        </header>

        <StaggerGrid
          listTag="div"
          className="relative mt-12 grid max-w-6xl gap-5 md:grid-cols-3 md:gap-6"
        >
          {metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-sm transition duration-300 hover:border-teal-500/15 hover:bg-white/[0.035] md:p-7"
            >
              <p className="font-display text-[2.15rem] font-semibold tracking-[-0.04em] text-teal-200/95 md:text-[2.35rem]">
                {m.value}
              </p>
              <p className="mt-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500">{m.label}</p>
              <p className="mt-4 text-[13px] leading-relaxed text-zinc-500 md:text-sm">{m.detail}</p>
            </div>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
