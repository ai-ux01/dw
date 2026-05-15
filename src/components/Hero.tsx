import Link from "next/link";
import { HeroCanvas } from "@/components/HeroCanvas";
import { HeroAmbient } from "@/components/HeroAmbient";

export function Hero() {
  return (
    <HeroAmbient>
      {/* Hero backdrop — gradient only */}
      <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden>
        <div className="absolute inset-0 bg-[#0a0616]" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(103deg, #0a0616 0%, #0c0618eb 22%, #20015ed1 42%, #241442f7 56%, #0a0616 90%)",
          }}
        />
        {/* Left-side wash so the layout doesn’t feel hollow beside the HUD */}
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_12%_48%,rgba(52,28,110,0.42)_0%,transparent_58%)]"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_50%_48%_at_6%_52%,rgba(45,212,191,0.07)_0%,transparent_52%)]"
          aria-hidden
        />
        <div
          className="absolute inset-0 opacity-[0.14] mix-blend-overlay"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            maskImage:
              "linear-gradient(105deg, black 0%, black 45%, transparent 72%)",
          }}
          aria-hidden
        />
      </div>

      <HeroCanvas />

      {/* Mobile: gentle vertical veil so headline stays legible under notch / bright skies */}
      <div
        className="pointer-events-none absolute inset-0 z-[6] bg-[linear-gradient(185deg,rgba(10,6,22,0.55)_0%,transparent_38%,transparent_62%,rgba(10,6,22,0.35)_100%)] md:bg-transparent"
        aria-hidden
      />

      <div
        className="pointer-events-none absolute inset-0 z-[6] shadow-[inset_0_0_120px_rgba(0,0,0,0.42)]"
        aria-hidden
      />

      <div className="relative z-10 flex min-h-[100dvh] w-full flex-col justify-center px-6 pb-20 pt-28 md:px-14 md:pb-24 md:pt-36">
        <div className="mx-auto w-full max-w-[42rem] md:mr-auto md:ml-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] lg:max-w-[46rem]">
          <p className="animate-fade-in-up mb-4 font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-teal-400/85 md:text-xs">
            Transform · Build · Prove · Scale
          </p>
          <div className="animate-fade-in-up mb-5 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-zinc-400 backdrop-blur-sm md:text-[11px]">
              Human-led
            </span>
            <span className="rounded-full border border-teal-500/25 bg-teal-500/[0.08] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-teal-200/90 backdrop-blur-sm md:text-[11px]">
              AI-accelerated
            </span>
            <span className="rounded-full border border-violet-500/20 bg-violet-500/[0.07] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-violet-200/85 backdrop-blur-sm md:text-[11px]">
              Typed handoffs
            </span>
          </div>
          <h1 className="animate-fade-in-up animate-delay-100 font-display text-[2.35rem] font-semibold leading-[1.07] tracking-[-0.03em] text-zinc-50 md:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
            <span className="bg-gradient-to-r from-teal-200 via-teal-300 to-emerald-300 bg-clip-text text-transparent">
              Transform
            </span>{" "}
            how you show up online—and how it performs.
          </h1>
          <p className="animate-fade-in-up animate-delay-200 mt-7 max-w-xl text-[15px] leading-[1.65] text-zinc-400 md:text-lg md:leading-relaxed">
            We replace fragile sites and fuzzy funnels with fast product surfaces,
            technical SEO, and acquisition you can audit—using modern models and
            automation where they earn you speed, with senior review on everything
            client-facing. Every phase moves a metric you already care about—not a
            vanity deck.
          </p>
          <div className="animate-fade-in-up animate-delay-300 pointer-events-auto mt-11 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="group relative inline-flex transform items-center justify-center overflow-hidden rounded-lg bg-gradient-to-r from-teal-500 to-emerald-500 px-8 py-3.5 text-sm font-semibold text-zinc-950 shadow-[0_0_0_1px_rgba(255,255,255,0.08)] transition duration-300 hover:scale-[1.03] hover:brightness-[1.08] hover:shadow-[0_16px_48px_-12px_rgba(45,212,191,0.5)] active:scale-[0.98]"
            >
              <span
                className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 transition duration-700 ease-out group-hover:translate-x-full group-hover:opacity-100 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:opacity-0"
                aria-hidden
              />
              <span className="relative z-10">Start the transformation</span>
            </Link>
            <Link
              href="/services"
              className="inline-flex transform items-center rounded-lg border border-white/[0.12] bg-white/[0.03] px-8 py-3.5 text-sm font-medium text-zinc-200 backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-teal-400/35 hover:bg-white/[0.06] hover:text-white active:scale-[0.98]"
            >
              See the playbook
            </Link>
          </div>
          <p className="animate-fade-in-up animate-delay-400 mt-8 max-w-xl font-mono text-[10px] uppercase leading-relaxed tracking-[0.2em] text-zinc-600 md:text-[11px]">
            <span className="block text-zinc-500">
              Stack we ship · Next.js · TypeScript · Vercel · GA4 · Search Console
            </span>
            <span className="mt-2 block normal-case tracking-normal text-zinc-600">
              Models and automation sit behind the same review bar as design and code.
            </span>
          </p>
        </div>
      </div>

      <div
        className="pointer-events-none absolute bottom-10 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
        aria-hidden
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.35em] text-zinc-600">
          Transform
        </span>
        <span
          className="h-11 w-px rounded-full bg-gradient-to-b from-teal-400/50 to-transparent"
          style={{ animation: "scroll-cue 2.2s ease-in-out infinite" }}
        />
      </div>
    </HeroAmbient>
  );
}
