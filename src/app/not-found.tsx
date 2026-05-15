import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0a0616] px-6 text-center font-[family-name:var(--font-geist-sans)] text-zinc-100">
      <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-teal-400/85">404</p>
      <h1 className="font-display mt-4 max-w-md text-3xl font-semibold tracking-[-0.03em] text-white md:text-4xl">
        This page is not here—yet.
      </h1>
      <p className="mt-4 max-w-md text-[15px] leading-relaxed text-zinc-500">
        The route may have moved during a deploy. Head back to the main surface and keep exploring.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-teal-500 to-emerald-500 px-8 py-3.5 text-sm font-semibold text-zinc-950 shadow-lg transition hover:brightness-[1.06] active:scale-[0.98]"
      >
        Return home
      </Link>
    </div>
  );
}
