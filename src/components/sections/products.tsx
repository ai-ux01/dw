"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";
import { products } from "@/lib/products";
import { services } from "@/lib/services";
import type { ProductSlug, ServiceSlug } from "@/lib/site";
import { cn } from "@/lib/utils";

const categoryMap = {
  software: {
    title: "Core Software Solutions",
    badge: "Enterprise Suite",
    desc: "Robust, specialized tools for people mobility, business ERPs, school administrations, and tax compliance.",
    slugs: ["biometric-attendance", "tally-prime", "hrms", "taxation-software", "school-erp"],
  },
  services: {
    title: "Statutory & Compliance Services",
    badge: "Expert Advisory",
    desc: "Let our certified payroll professionals, auditors, and advisors manage statutory compliance and EPF resolutions.",
    slugs: ["payroll-outsourcing", "epf-resolution", "accounts-tax"],
  },
  tech: {
    title: "KYC APIs & IT Consulting",
    badge: "High-Speed Tech",
    desc: "Developer-friendly verification endpoints and custom cross-platform software development workflows.",
    slugs: ["kyc-solutions", "development-it"],
  },
} as const;

type CategoryKey = keyof typeof categoryMap;

const display: Record<
  ProductSlug | ServiceSlug,
  { outcome: string; gradient: string; accent: string; span: string }
> = {
  "biometric-attendance": {
    outcome: "Authorized Matrix COSEC Partner",
    gradient: "from-amber-500/20 to-orange-500/20",
    accent: "text-amber-500",
    span: "lg:col-span-2 lg:row-span-2",
  },
  "tally-prime": {
    outcome: "Simplifying SMB Accounting",
    gradient: "from-emerald-500/20 to-teal-500/20",
    accent: "text-emerald-500",
    span: "lg:col-span-2",
  },
  hrms: {
    outcome: "Comprehensive Employee Lifecycles",
    gradient: "from-indigo-500/20 to-blue-500/20",
    accent: "text-indigo-500",
    span: "",
  },
  "taxation-software": {
    outcome: "eTDS, GST & Tax Office Compliance",
    gradient: "from-violet-500/20 to-purple-500/20",
    accent: "text-violet-500",
    span: "",
  },
  "school-erp": {
    outcome: "Academics & Operations ERP",
    gradient: "from-cyan-500/20 to-blue-500/20",
    accent: "text-cyan-500",
    span: "lg:col-span-2",
  },
  "payroll-outsourcing": {
    outcome: "Salaries Processed by Certified Experts",
    gradient: "from-rose-500/20 to-red-500/20",
    accent: "text-rose-500",
    span: "lg:col-span-2 lg:row-span-2",
  },
  "epf-resolution": {
    outcome: "Stuck Withdrawals & KYC Resolved",
    gradient: "from-sky-500/20 to-cyan-500/20",
    accent: "text-sky-500",
    span: "lg:col-span-2",
  },
  "accounts-tax": {
    outcome: "General Ledger, MIS & GST Filings",
    gradient: "from-fuchsia-500/20 to-purple-500/20",
    accent: "text-fuchsia-500",
    span: "",
  },
  "kyc-solutions": {
    outcome: "Instant Aadhaar & PAN validation APIs",
    gradient: "from-teal-500/20 to-green-500/20",
    accent: "text-teal-500",
    span: "lg:col-span-2",
  },
  "development-it": {
    outcome: "Python, Flutter, React & Laravel Specialists",
    gradient: "from-blue-500/20 to-indigo-500/20",
    accent: "text-blue-500",
    span: "lg:col-span-2 lg:row-span-2",
  },
};

export function ProductsSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("software");
  const activeMeta = categoryMap[activeCategory];
  
  const activeItems = activeMeta.slugs.map((slug) => {
    const prod = products[slug as ProductSlug];
    if (prod) return { ...prod, type: "products" as const };
    const serv = services[slug as ServiceSlug];
    return { ...serv, type: "services" as const };
  });

  return (
    <section id="products" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <Badge variant="default" className="mb-4">Our Products & Services</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Everything your business needs.{" "}
            <span className="gradient-text">Delivered with trust.</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Explore our ecosystem of enterprise software solutions, statutory compliances, payroll outsourcing, and IT services.
          </p>
        </FadeIn>

        {/* Categories Tab Selector */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {(Object.keys(categoryMap) as CategoryKey[]).map((catKey) => {
            const isSelected = activeCategory === catKey;
            return (
              <button
                key={catKey}
                onClick={() => setActiveCategory(catKey)}
                className={cn(
                  "relative rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300",
                  isSelected
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                )}
              >
                {isSelected && (
                  <motion.div
                    layoutId="activeTabGlow"
                    className="absolute inset-0 rounded-full bg-primary/10 ring-2 ring-primary opacity-50"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {categoryMap[catKey].title}
              </button>
            );
          })}
        </div>

        {/* Active Category Description */}
        <div className="mx-auto mt-8 max-w-2xl text-center">
          <Badge variant="glow" className="mb-2">{activeMeta.badge}</Badge>
          <p className="text-sm text-muted-foreground">{activeMeta.desc}</p>
        </div>

        {/* Products Grid */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <StaggerContainer className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[minmax(190px,auto)]">
                {activeItems.map((item) => {
                  const meta = display[item.slug];
                  return (
                    <StaggerItem key={item.slug} className={cn(meta.span)}>
                      <motion.div
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.2 }}
                        className="group relative h-full"
                      >
                        <Link
                          href={`/${item.type}/${item.slug}`}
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
                                  "flex h-12 w-12 items-center justify-center rounded-xl bg-muted transition-colors group-hover:bg-card",
                                  meta.accent
                                )}
                              >
                                <item.icon className="h-6 w-6" />
                              </div>
                              <ArrowUpRight className="h-5 w-5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                            </div>
                            <h3 className="mt-4 text-xl font-bold">{item.title}</h3>
                            <p className="mt-1 text-xs font-semibold text-primary">{meta.outcome}</p>
                            <p className="mt-2.5 flex-1 text-sm text-muted-foreground leading-relaxed">
                              {item.description}
                            </p>
                            
                            {meta.span.includes("row-span") && (
                              <div className="mt-6 h-20 rounded-lg border border-border bg-muted/30 p-3">
                                <div className="flex h-full items-end gap-1.5 justify-between">
                                  {[25, 45, 35, 65, 50, 80, 60, 95].map((h, i) => (
                                    <div
                                      key={i}
                                      className="flex-1 rounded-t bg-gradient-to-t from-indigo-500/60 to-blue-400/60 transition-all duration-500 group-hover:from-indigo-500 group-hover:to-blue-400"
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
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
