import Link from "next/link";
import { ContactPanel } from "@/components/ContactPanel";

type FooterProps = {
  /** When false (e.g. on `/contact`), only the legal strip is shown—the page already renders `ContactPanel`. */
  showContactPanel?: boolean;
};

export function Footer({ showContactPanel = true }: FooterProps) {
  return (
    <footer className="scroll-mt-28 pb-14 pt-12 md:pb-20 md:pt-16">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        {showContactPanel ? <ContactPanel /> : null}

        <div
          className={`flex flex-col items-center justify-between gap-6 border-t border-white/[0.06] pt-10 text-[12px] text-zinc-600 md:flex-row ${showContactPanel ? "mt-12" : "mt-10"}`}
        >
          <p>© {new Date().getFullYear()} DigitalSphere. All rights reserved.</p>
          <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/privacy" className="transition hover:text-zinc-400">
              Privacy
            </Link>
            <Link href="/terms" className="transition hover:text-zinc-400">
              Terms
            </Link>
          </nav>
          <p className="text-center font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-700 md:text-right">
            Craft · Models under review · Ship-grade clarity
          </p>
        </div>
      </div>
    </footer>
  );
}
