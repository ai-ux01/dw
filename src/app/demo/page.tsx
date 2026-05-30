import type { Metadata } from "next";
import { Calendar, Clock, Video } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { LeadForm } from "@/components/forms/lead-form";
import { Badge } from "@/components/ui/badge";
import { PageHeroBrand } from "@/components/layout/page-hero-brand";

export const metadata: Metadata = {
  title: "Book a Demo",
  description:
    "Schedule a personalized demo of AVI HR Software — HRMS, payroll, compliance, and biometrics platforms.",
};

const benefits = [
  { icon: Video, text: "Live product walkthrough tailored to your business" },
  { icon: Clock, text: "30-minute session · Clear commercial answers" },
  { icon: Calendar, text: "Same-week scheduling for qualified companies" },
];

export default function DemoPage() {
  return (
    <>
      <Header />
      <main className="pt-24">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-start">
            <div>
              <PageHeroBrand />
              <Badge variant="glow" className="mb-4">Book Demo</Badge>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                See AVI HR Software{" "}
                <span className="gradient-text">in action</span>
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Talk to our experts about time-attendance, TallyPrime systems, KYC verification APIs, EPF resolution claims, or statutory payroll outsourcing services. We will show you exactly how our solutions fit.
              </p>
              <ul className="mt-10 space-y-4">
                {benefits.map((b) => (
                  <li key={b.text} className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                      <b.icon className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-muted-foreground">{b.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-card p-8 shadow-xl">
              <h2 className="text-xl font-semibold">Request your demo</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Fill in your details — we respond within 24 hours.
              </p>
              <LeadForm type="demo" className="mt-8" />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
