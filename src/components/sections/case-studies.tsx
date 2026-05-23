"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Building2 } from "lucide-react";
import Link from "next/link";
import { FadeIn } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const caseStudies = [
  {
    id: "fintech",
    company: "Leading Fintech",
    industry: "Financial Services · 8,000 employees",
    headline: "Payroll cycle reduced from 5 days to 6 hours",
    metrics: [
      { label: "Time saved", value: "92%" },
      { label: "Compliance errors", value: "0" },
      { label: "ROI", value: "340%" },
    ],
    quote:
      "AVI became our single source of truth for workforce operations. The AI compliance layer alone paid for the platform in quarter one.",
  },
  {
    id: "manufacturing",
    company: "Global Manufacturer",
    industry: "Manufacturing · 25,000 employees",
    headline: "Unified 12 plants under one HR infrastructure",
    metrics: [
      { label: "Plants unified", value: "12" },
      { label: "Cost reduction", value: "41%" },
      { label: "Go-live", value: "6 weeks" },
    ],
    quote:
      "Multi-location payroll and statutory compliance used to be our biggest operational risk. AVI made it invisible.",
  },
  {
    id: "saas",
    company: "Hypergrowth SaaS",
    industry: "Technology · 2,500 employees",
    headline: "3x faster onboarding with KYC APIs",
    metrics: [
      { label: "Onboarding speed", value: "3x" },
      { label: "API integration", value: "5 days" },
      { label: "NPS", value: "+48" },
    ],
    quote:
      "We integrated AVI's KYC and HRMS APIs into our product. Our customers onboard employees without ever leaving our app.",
  },
];

export function CaseStudiesSection() {
  const [active, setActive] = useState(0);
  const study = caseStudies[active];

  return (
    <section id="case-studies" className="border-y border-border bg-muted/20 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <Badge variant="secondary" className="mb-4">Case Studies</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Enterprise outcomes.{" "}
            <span className="gradient-text">Proven at scale.</span>
          </h2>
        </FadeIn>

        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {caseStudies.map((cs, i) => (
            <button
              key={cs.id}
              onClick={() => setActive(i)}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-medium transition-all",
                active === i
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              )}
            >
              {cs.company}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={study.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="mt-12 grid gap-8 rounded-2xl border border-border bg-card p-8 lg:grid-cols-2 lg:p-12"
          >
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <Building2 className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">{study.company}</p>
                  <p className="text-sm text-muted-foreground">{study.industry}</p>
                </div>
              </div>
              <h3 className="mt-6 text-2xl font-bold lg:text-3xl">{study.headline}</h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                &ldquo;{study.quote}&rdquo;
              </p>
              <Button variant="outline" className="mt-6" asChild>
                <Link href="/demo">
                  Read full story
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 lg:gap-6">
              {study.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-border bg-muted/30 p-6 text-center lg:text-left"
                >
                  <p className="text-3xl font-bold gradient-text">{m.value}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{m.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
