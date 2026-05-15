export function SectionDivider() {
  return (
    <div className="relative mx-auto max-w-6xl px-5 md:px-8" aria-hidden>
      <div className="relative mx-auto flex min-h-[10px] w-full max-w-3xl items-center justify-center py-2">
        <div className="section-divider-rail absolute top-1/2 right-0 left-0 h-px -translate-y-1/2 rounded-full opacity-90" />
        <span className="relative z-[1] h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-teal-400/90 to-violet-400/80 shadow-[0_0_20px_rgba(45,212,191,0.35)] ring-2 ring-[#0a0616]" />
      </div>
    </div>
  );
}
