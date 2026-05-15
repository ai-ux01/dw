import { StaggerGrid } from "@/components/StaggerGrid";

const steps = [
  {
    step: "01",
    title: "Align",
    body: "We map goals, constraints, analytics, and risk—then write the transformation brief: milestones, owners, and what “done” means for speed, SEO, and revenue signals.",
  },
  {
    step: "02",
    title: "Build & ship",
    body: "Weekly increments with preview URLs and crisp changelogs. Nothing merges without the checks you defined—speed budgets, accessibility smoke tests, redirects—so each release changes behavior safely.",
  },
  {
    step: "03",
    title: "Measure & refine",
    body: "Post-launch we watch Search Console, Core Web Vitals, and conversion paths. Experiments and content roll forward from what the data proves—not from a calendar-mandated redesign.",
  },
];

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-28 bg-[#0c0818]/85 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-16 md:grid-cols-2 md:gap-20 lg:gap-24">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-teal-500/90">
              Operating loop
            </p>
            <h2 className="font-display mt-3 text-[1.85rem] font-semibold tracking-[-0.03em] text-zinc-50 md:text-4xl md:leading-[1.15]">
              Clarity today, compound gains tomorrow
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-zinc-500 md:text-base">
              You see the plan, the pace, and the proof. One accountable thread
              across design, engineering, and growth—so transformation doesn’t
              get lost between vendors or quarters.
            </p>
            <ul className="mt-10 space-y-4 text-[14px] leading-snug text-zinc-500">
              <li className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal-400/70" />
                <span>
                  <strong className="font-medium text-zinc-300">Shared backlog</strong>{" "}
                  — Linear, Jira, or Notion—wired to dates your stakeholders can
                  trust.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal-400/70" />
                <span>
                  <strong className="font-medium text-zinc-300">Staging before prod</strong>{" "}
                  — every merge demoable; launch windows agreed, not improvised.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal-400/70" />
                <span>
                  <strong className="font-medium text-zinc-300">Launch checklist</strong>{" "}
                  — redirects, canonicals, analytics, consent—signed off together.
                </span>
              </li>
            </ul>
          </div>

          <StaggerGrid listTag="ol" className="space-y-8 md:space-y-10">
            {steps.map((item) => (
              <li key={item.step} className="group">
                <div className="flex gap-4 md:gap-5">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.04] font-mono text-[11px] font-semibold text-teal-400/90 transition duration-300 group-hover:scale-110 md:h-9 md:w-9 md:text-xs">
                    {item.step}
                  </span>
                  <div className="rounded-2xl border border-white/[0.05] bg-white/[0.02] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] transition duration-300 group-hover:-translate-y-0.5 group-hover:border-teal-500/10 group-hover:bg-white/[0.04] md:p-7">
                    <h3 className="font-display text-lg font-semibold text-zinc-50">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-zinc-500 md:text-sm">
                      {item.body}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
