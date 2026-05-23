"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";
import { productList } from "@/lib/products";
import type { ProductSlug } from "@/lib/site";
import { cn } from "@/lib/utils";

const display: Record<
  ProductSlug,
  { outcome: string; gradient: string; accent: string; span: string }
> = {
  "ai-payroll": {
    outcome: "Zero-error payroll in hours, not days",
    gradient: "from-indigo-500/20 to-blue-500/20",
    accent: "text-indigo-500",
    span: "lg:col-span-2 lg:row-span-2",
  },
  hrms: {
    outcome: "One system for your entire workforce",
    gradient: "from-violet-500/20 to-purple-500/20",
    accent: "text-violet-500",
    span: "",
  },
  "kyc-apis": {
    outcome: "Verify identity in seconds",
    gradient: "from-cyan-500/20 to-teal-500/20",
    accent: "text-cyan-500",
    span: "",
  },
  attendance: {
    outcome: "Smart shifts, geo-fencing, biometrics",
    gradient: "from-amber-500/20 to-orange-500/20",
    accent: "text-amber-500",
    span: "",
  },
  "access-control": {
    outcome: "Secure premises, seamless entry",
    gradient: "from-rose-500/20 to-pink-500/20",
    accent: "text-rose-500",
    span: "",
  },
  compliance: {
    outcome: "Never miss a statutory deadline",
    gradient: "from-emerald-500/20 to-green-500/20",
    accent: "text-emerald-500",
    span: "lg:col-span-2",
  },
  analytics: {
    outcome: "Predict churn, optimize costs",
    gradient: "from-blue-500/20 to-indigo-500/20",
    accent: "text-blue-500",
    span: "",
  },
};

export function ProductsSection() {
  return (
    <section id="products" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <Badge variant="default" className="mb-4">Product Ecosystem</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Everything your workforce needs.{" "}
            <span className="gradient-text">One platform.</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Modular products that work alone or together — built for outcomes, not feature lists.
          </p>
        </FadeIn>

        <StaggerContainer className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[minmax(180px,auto)]">
          {productList.map((product) => {
            const meta = display[product.slug];
            return (
              <StaggerItem key={product.slug} className={cn(meta.span)}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="group relative h-full"
                >
                  <Link
                    href={`/products/${product.slug}`}
                    className={cn(
                      "flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all duration-300",
                      "hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
                    )}
                  >
                    <div
                      className={cn(
                        "absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 transition-opacity group-hover:opacity-100",
                        meta.gradient
                      )}
                    />
                    <div className="relative flex flex-1 flex-col">
                      <div className="flex items-start justify-between">
                        <div
                          className={cn(
                            "flex h-12 w-12 items-center justify-center rounded-xl bg-muted",
                            meta.accent
                          )}
                        >
                          <product.icon className="h-6 w-6" />
                        </div>
                        <ArrowUpRight className="h-5 w-5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                      </div>
                      <h3 className="mt-4 text-xl font-semibold">{product.title}</h3>
                      <p className="mt-1 text-sm font-medium text-primary">{meta.outcome}</p>
                      <p className="mt-2 flex-1 text-sm text-muted-foreground">
                        {product.description}
                      </p>
                      {meta.span.includes("row-span") && (
                        <div className="mt-6 h-24 rounded-lg border border-border bg-muted/50 p-3">
                          <div className="flex h-full items-end gap-1">
                            {[30, 50, 40, 70, 55, 80].map((h, i) => (
                              <div
                                key={i}
                                className="flex-1 rounded-t bg-gradient-to-t from-indigo-500/60 to-blue-400/60"
                                style={{ height: `${h}%` }}
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </Link>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
