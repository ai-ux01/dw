"use client";

import { motion } from "framer-motion";
import { Building2, Activity, GraduationCap, ShoppingBag, Factory, Server } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";

const industries = [
  {
    icon: Building2,
    title: "Corporate & Enterprises",
    description: "Robust enterprise ERP, custom integrations, and managed compliance HR solutions for large-scale operations.",
    color: "from-blue-500/20 to-indigo-500/20",
    text: "text-blue-500",
  },
  {
    icon: Activity,
    title: "Healthcare",
    description: "Streamlined patient logs, clinical staff coordination systems, statutory medical payroll, and visitor access control.",
    color: "from-rose-500/20 to-red-500/20",
    text: "text-rose-500",
  },
  {
    icon: GraduationCap,
    title: "Education",
    description: "Smart admissions and fee billing dashboards for schools, colleges, and university campuses.",
    color: "from-cyan-500/20 to-teal-500/20",
    text: "text-cyan-500",
  },
  {
    icon: ShoppingBag,
    title: "Retail & E-commerce",
    description: "Real-time stock ledger, automated invoice sharing, customer engagement panels, and cashier shift management.",
    color: "from-amber-500/20 to-orange-500/20",
    text: "text-amber-500",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    description: "Multi-plant worker rostering, raw materials tracking, and biometric time-attendance pushing logs to ERP.",
    color: "from-emerald-500/20 to-green-500/20",
    text: "text-emerald-500",
  },
  {
    icon: Server,
    title: "IT Services",
    description: "Reliable custom software, cloud API infrastructures, and web platforms to power rapid digital business growth.",
    color: "from-violet-500/20 to-purple-500/20",
    text: "text-violet-500",
  },
];

export function IndustriesSection() {
  return (
    <section id="industries" className="py-24 border-t border-border bg-muted/10 relative overflow-hidden">
      <div className="blob absolute bottom-0 right-1/4 h-[300px] w-[300px] rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <Badge variant="default" className="mb-4">Domain Expertise</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Industries We{" "}
            <span className="gradient-text">Serve & Empower</span>
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            Delivering specialized software products and statutory compliance services across diverse commercial sectors with absolute trust.
          </p>
        </FadeIn>

        <StaggerContainer className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind) => (
            <StaggerItem key={ind.title}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="group relative rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 h-full flex flex-col"
              >
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${ind.color}`}
                />
                <div className="relative flex flex-col h-full">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-muted transition-colors group-hover:bg-card ${ind.text}`}>
                    <ind.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-foreground">{ind.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">
                    {ind.description}
                  </p>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
