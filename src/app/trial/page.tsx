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
    "Experience professional enterprise HRMS, payroll, and compliance with AVI HR Software. Setup your customized dashboard.",
};

const perks = [
  { icon: Zap, text: "Seamless biometric attendance sync" },
  { icon: Shield, text: "Matrix & Tally authorized partnerships" },
  { icon: Rocket, text: "Milestone payment options with EPF guarantees" },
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
              <Badge variant="success" className="mb-4">Get Started</Badge>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Connect with{" "}
                <span className="gradient-text">AVI HR Software</span>
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Provision your unified corporate dashboard — including active biometrics integration, TallyPrime Accounting, and end-to-end statutory payroll outsourcing.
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
              <h2 className="text-xl font-semibold">Initiate your workspace setup</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Fill in your details below and our service engineers will contact you within one business day.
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
