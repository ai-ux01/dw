import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { SITE_NAV } from "@/lib/site-nav";
import { getContactEmail, getSocialLinkedIn, getSocialX } from "@/lib/site-config";

export function ContactPanel({ className = "" }: { className?: string }) {
  const email = getContactEmail();
  const linkedIn = getSocialLinkedIn();
  const x = getSocialX();

  return (
    <div
      id="contact"
      className={`relative overflow-hidden rounded-3xl border border-violet-900/25 bg-gradient-to-br from-[#0a0616] via-[#16082e] to-[#241442] p-10 shadow-[0_0_100px_-40px_rgba(91,33,182,0.22)] md:p-16 ${className}`}
    >
      <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-teal-500/[0.06] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-violet-600/[0.12] blur-3xl" />

      <div className="relative grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-teal-400/75">
            Contact
          </p>
          <h2 className="font-display mt-4 text-[1.75rem] font-semibold leading-[1.15] tracking-[-0.03em] text-white md:text-[2.25rem]">
            Ready for a visible shift?
          </h2>
          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-zinc-500">
            Share what you want to transform—product, performance, pipeline—and we&apos;ll answer with
            fit, phases, and effort you can act on. No recycled pitch deck.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-zinc-50 px-8 py-4 text-sm font-semibold text-zinc-950 shadow-lg transition duration-300 hover:scale-[1.02] hover:bg-white hover:shadow-xl active:scale-[0.98]"
            >
              {email}
              <span className="text-zinc-500" aria-hidden>
                ↗
              </span>
            </a>
            <Link
              href="/services"
              className="inline-flex items-center rounded-xl border border-white/[0.12] bg-white/[0.03] px-8 py-4 text-sm font-medium text-zinc-200 backdrop-blur-sm transition hover:border-teal-400/30 hover:bg-white/[0.06]"
            >
              Review services
            </Link>
          </div>

          <ContactForm contactEmail={email} />

          <p className="mt-8 text-[12px] leading-relaxed text-zinc-600">
            Prefer video? Mention your timezone—we&apos;ll suggest slots. Contact address is configured
            with <span className="font-mono text-zinc-500">NEXT_PUBLIC_CONTACT_EMAIL</span>.
          </p>
        </div>

        <div className="flex flex-col justify-between gap-12 lg:items-end lg:text-right">
          <nav aria-label="Footer">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-600 lg:text-right">
              Navigate
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-10 gap-y-3 lg:justify-end">
              {SITE_NAV.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[14px] font-medium text-zinc-500 transition hover:text-zinc-100"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-600 lg:text-right">
              Social
            </p>
            <div className="mt-4 flex gap-3 lg:justify-end">
              <a
                href={linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-zinc-500 transition hover:border-teal-400/25 hover:text-teal-300"
                aria-label="LinkedIn"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href={x}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-zinc-500 transition hover:border-teal-400/25 hover:text-teal-300"
                aria-label="X"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
