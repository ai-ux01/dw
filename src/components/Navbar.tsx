"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE_NAV } from "@/lib/site-nav";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 border-b transition-[padding,background-color,border-color,box-shadow] duration-300 ${
        scrolled
          ? "border-violet-950/25 bg-[#0a0616]/93 py-3 shadow-[0_12px_48px_-12px_rgba(0,0,0,0.65)] backdrop-blur-xl backdrop-saturate-150"
          : "border-violet-950/20 bg-[#0a0616]/50 py-4 backdrop-blur-md"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 md:px-8">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="font-display text-[1.05rem] font-semibold tracking-[-0.02em] text-white transition hover:text-zinc-100"
          >
            Digital
            <span className="bg-gradient-to-r from-teal-300 via-teal-200 to-violet-400 bg-clip-text text-transparent">
              Sphere
            </span>
          </Link>
          <span
            className="hidden items-center gap-1.5 rounded-full border border-teal-500/20 bg-teal-500/[0.06] px-2.5 py-1 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-teal-300/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:inline-flex"
            title="Human review on every client-facing deliverable"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400/40 opacity-75 motion-reduce:hidden" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-teal-400" />
            </span>
            AI-ready
          </span>
        </div>

        <ul className="hidden items-center gap-6 lg:gap-8 md:flex">
          {SITE_NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`group relative text-[13px] font-medium transition-colors ${
                    active ? "text-zinc-100" : "text-zinc-500 hover:text-zinc-100"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-gradient-to-r from-teal-400 via-teal-300 to-violet-400 transition-all duration-300 ease-out ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden rounded-lg bg-white/[0.06] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-100 ring-1 ring-white/[0.1] transition hover:bg-teal-500/15 hover:ring-teal-400/25 md:inline-flex"
          >
            Contact
          </Link>
          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-white/[0.1] bg-white/[0.04] md:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`block h-0.5 w-5 rounded-full bg-zinc-300 transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
            />
            <span className={`block h-0.5 w-5 rounded-full bg-zinc-300 transition-opacity ${open ? "opacity-0" : ""}`} />
            <span
              className={`block h-0.5 w-5 rounded-full bg-zinc-300 transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </button>
        </div>
      </nav>

      <div
        className={`absolute inset-x-0 top-full z-50 border-b border-violet-950/30 bg-[#0a0616]/97 px-5 py-8 shadow-[0_28px_56px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-all duration-300 md:hidden ${
          open ? "pointer-events-auto visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-2 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1">
          {SITE_NAV.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`block rounded-lg px-3 py-3 text-[15px] font-medium transition hover:bg-white/[0.04] hover:text-white ${
                  pathname === item.href ? "text-white" : "text-zinc-300"
                }`}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="pt-4">
            <Link
              href="/contact"
              className="inline-flex w-full justify-center rounded-lg bg-gradient-to-r from-teal-500 to-emerald-600 py-3.5 text-sm font-semibold text-zinc-950"
              onClick={() => setOpen(false)}
            >
              Start a conversation
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
