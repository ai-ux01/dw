"use client";

import { Quote, Star } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { AnimatedCounter } from "@/components/motion/animated-counter";
import { Card, CardContent } from "@/components/ui/card";

const metrics = [
  { value: 600, suffix: "+", label: "Enterprise Customers" },
  { value: 3, suffix: "M+", label: "Active Device Users" },
  { value: 20000, suffix: "+", label: "Biometric Devices Installed" },
  { value: 25, suffix: "+", label: "Countries Served" },
];

const testimonials = [
  {
    quote:
      "AVI manages our entire payroll processing and statutory tax filings at a fraction of the cost of an on-roll compliance employee. Form 24Q and PF return filings are now 100% stress-free.",
    author: "Rajesh Mehta",
    role: "Director",
    company: "Vanguard Logistics Systems",
  },
  {
    quote:
      "As an authorized Matrix partner, AVI installed over 80 COSEC Face Recognition devices across our manufacturing units. The direct API sync automatically pushes real-time shift hours to our ERP.",
    author: "Priya Sharma",
    role: "Head of HR Operations",
    company: "AeroTech Manufacturing",
  },
  {
    quote:
      "We had stuck EPF balances for over 40 employees from a legacy merger. AVI's dedicated advisors resolved every single transfer and KYC record. Their 100% refund guarantee shows real confidence.",
    author: "Ananya Reddy",
    role: "VP of People & Culture",
    company: "Symphony Software India",
  },
];

export function SocialProofSection() {
  return (
    <section className="border-y border-border bg-muted/20 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <StaggerContainer className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m) => (
            <StaggerItem key={m.label}>
              <div className="text-center">
                <p className="text-4xl font-bold tracking-tight text-foreground lg:text-5xl">
                  <AnimatedCounter
                    value={m.value}
                    suffix={m.suffix}
                    decimals={0}
                  />
                </p>
                <p className="mt-2 text-sm text-muted-foreground font-medium">{m.label}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn className="mt-24 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Trusted by Leaders in Every Industry
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground leading-relaxed">
            From logistics hubs and large manufacturers to high-growth software houses, businesses rely on AVI HR Software.
          </p>
        </FadeIn>

        <StaggerContainer className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <StaggerItem key={t.author}>
              <Card className="h-full border-border/80 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
                <CardContent className="flex h-full flex-col p-6">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="mt-4 h-8 w-8 text-primary/30" />
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-6 border-t border-border pt-4">
                    <p className="font-semibold">{t.author}</p>
                    <p className="text-sm text-muted-foreground font-medium">
                      {t.role} · {t.company}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
