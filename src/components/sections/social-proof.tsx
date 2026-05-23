"use client";

import { Quote, Star } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { AnimatedCounter } from "@/components/motion/animated-counter";
import { Card, CardContent } from "@/components/ui/card";

const metrics = [
  { value: 500, suffix: "+", label: "Enterprises onboarded" },
  { value: 2.5, suffix: "M+", label: "Employees managed", decimals: 1 },
  { value: 99.9, suffix: "%", label: "Payroll accuracy", decimals: 1 },
  { value: 48, suffix: "hrs", label: "Average go-live time" },
];

const testimonials = [
  {
    quote:
      "AVI replaced three legacy systems. Payroll that took 5 days now runs overnight — with zero compliance surprises.",
    author: "Priya Sharma",
    role: "CHRO",
    company: "Series C Fintech",
  },
  {
    quote:
      "The AI compliance assistant caught statutory gaps before audit. That's enterprise-grade intelligence.",
    author: "Rajesh Mehta",
    role: "CFO",
    company: "Manufacturing Conglomerate",
  },
  {
    quote:
      "KYC APIs integrated in a week. Our onboarding velocity 3x'd without adding headcount.",
    author: "Ananya Reddy",
    role: "VP People Ops",
    company: "Global SaaS",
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
                    decimals={m.decimals ?? 0}
                  />
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{m.label}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn className="mt-24 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Loved by HR, Finance & Founders
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            From fast-growing startups to Fortune 500 enterprises — teams ship faster with AVI.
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
                    <p className="text-sm text-muted-foreground">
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
