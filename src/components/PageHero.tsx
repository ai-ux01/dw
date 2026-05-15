type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
};

export function PageHero({ eyebrow, title, description, className = "" }: PageHeroProps) {
  return (
    <header
      className={`mx-auto max-w-6xl px-5 pb-10 pt-6 md:px-8 md:pb-14 md:pt-4 ${className}`}
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-teal-500/90">{eyebrow}</p>
      <h1 className="font-display mt-3 max-w-3xl text-[1.85rem] font-semibold tracking-[-0.03em] text-zinc-50 md:text-4xl md:leading-[1.12]">
        {title}
      </h1>
      <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-500 md:text-base">{description}</p>
    </header>
  );
}
