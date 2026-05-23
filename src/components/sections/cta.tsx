"use client";

import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { LogoMarkOnDark } from "@/components/brand/logo-mark-on-dark";

export function CTASection() {
  return (
    <section id="cta" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-indigo-950 via-indigo-900 to-blue-900 px-8 py-16 text-center sm:px-16 sm:py-24">
            <div className="blob absolute -left-20 top-0 h-64 w-64 rounded-full bg-indigo-500/40" />
            <div className="blob absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-blue-500/30" />
            <div className="relative">
              <div className="mb-6 flex justify-center">
                <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                  <LogoMarkOnDark size="md" />
                  <span className="text-sm font-bold tracking-[0.06em] text-white">AVISOFT</span>
                </div>
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Ready to run workforce ops on autopilot?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-indigo-100/80">
                Join 500+ enterprises building the future of work with AVI. Book a demo
                with our team or start your free trial today.
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button
                  size="xl"
                  className="bg-white text-indigo-900 hover:bg-white/90 shadow-xl"
                  asChild
                >
                  <Link href="/demo">
                    <Calendar className="h-5 w-5" />
                    Book Demo
                  </Link>
                </Button>
                <Button
                  size="xl"
                  variant="outline"
                  className="border-white/30 bg-transparent text-white hover:bg-white/10"
                  asChild
                >
                  <Link href="/trial">
                    Start Free Trial
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
              </div>
              <p className="mt-6 text-sm text-indigo-200/60">
                No credit card · 14-day trial · Dedicated onboarding
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
