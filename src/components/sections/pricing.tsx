"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Growth",
    price: "₹149",
    unit: "/employee/mo",
    description: "For scaling teams ready to automate HR ops.",
    features: [
      "AI Payroll & HRMS",
      "Compliance automation",
      "Attendance intelligence",
      "Email support",
      "Standard integrations",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Scale",
    price: "₹249",
    unit: "/employee/mo",
    description: "For mid-market companies with complex needs.",
    features: [
      "Everything in Growth",
      "KYC APIs (5K/mo)",
      "Workforce analytics",
      "AI compliance assistant",
      "Priority support",
      "Custom workflows",
    ],
    cta: "Book Demo",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    unit: "",
    description: "For large orgs requiring unlimited scale.",
    features: [
      "Everything in Scale",
      "Unlimited API calls",
      "Dedicated CSM",
      "SSO & advanced security",
      "India + global payroll",
      "SLA & audit support",
    ],
    cta: "Talk to Sales",
    popular: false,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <Badge variant="default" className="mb-4">Pricing</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Transparent pricing.{" "}
            <span className="gradient-text">Enterprise value.</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Pay per employee. Scale without surprise fees. 14-day free trial on all plans.
          </p>
        </FadeIn>

        <StaggerContainer className="mt-16 grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <StaggerItem key={plan.name}>
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-2xl border p-8 transition-all",
                  plan.popular
                    ? "border-primary bg-card shadow-xl shadow-primary/10 scale-[1.02]"
                    : "border-border bg-card hover:border-primary/30"
                )}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2" variant="glow">
                    Most Popular
                  </Badge>
                )}
                <h3 className="text-xl font-semibold">{plan.name}</h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.unit && (
                    <span className="text-sm text-muted-foreground">{plan.unit}</span>
                  )}
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
                <ul className="mt-8 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={plan.popular ? "gradient" : "outline"}
                  className="mt-8 w-full"
                  size="lg"
                  asChild
                >
                  <Link href={plan.cta === "Talk to Sales" ? "/demo" : plan.cta === "Book Demo" ? "/demo" : "/trial"}>
                    {plan.cta}
                  </Link>
                </Button>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
