import type { Metadata } from "next";
import { Zap, Shield, Rocket } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { LeadForm } from "@/components/forms/lead-form";
import { Badge } from "@/components/ui/badge";
import { PageHeroBrand } from "@/components/layout/page-hero-brand";

export const metadata: Metadata = {
  title: "Start Free Trial",
  description:
    "Start your 14-day free trial of AVISOFT — AI payroll, HRMS, and compliance platform. No credit card required.",
};

const perks = [
  { icon: Zap, text: "14-day full platform access" },
  { icon: Shield, text: "Enterprise security from day one" },
  { icon: Rocket, text: "Go live in as little as 48 hours" },
];

export default function TrialPage() {
  return (
    <>
      <Header />
      <main className="pt-24">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-start">
            <div>
              <PageHeroBrand />
              <Badge variant="success" className="mb-4">Free Trial</Badge>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Start your{" "}
                <span className="gradient-text">14-day trial</span>
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Experience AI payroll, HRMS, and compliance automation — no credit
                card, no long contracts. Built for teams ready to move fast.
              </p>
              <ul className="mt-10 space-y-4">
                {perks.map((p) => (
                  <li key={p.text} className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10">
                      <p.icon className="h-5 w-5 text-emerald-500" />
                    </div>
                    <span className="font-medium">{p.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-card p-8 shadow-xl">
              <h2 className="text-xl font-semibold">Activate your trial</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                We&apos;ll provision your workspace within one business day.
              </p>
              <LeadForm type="trial" className="mt-8" />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
