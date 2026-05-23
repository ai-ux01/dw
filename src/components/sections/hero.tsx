"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Play,
  Shield,
  Zap,
  TrendingUp,
  Users,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/motion/fade-in";
import { LogoMarkOnDark } from "@/components/brand/logo-mark-on-dark";

const trustLogos = ["Tata", "Infosys", "Wipro", "HDFC", "Reliance", "Flipkart"];

const floatingCards = [
  {
    icon: TrendingUp,
    title: "Payroll processed",
    value: "₹2.4Cr",
    sub: "This cycle",
    position: "top-8 -left-4 lg:left-8",
    delay: 0.2,
  },
  {
    icon: CheckCircle2,
    title: "Compliance",
    value: "100%",
    sub: "PF · ESI · TDS",
    position: "top-24 -right-2 lg:right-12",
    delay: 0.4,
  },
  {
    icon: Users,
    title: "Workforce",
    value: "12,480",
    sub: "Active employees",
    position: "bottom-16 left-4 lg:left-20",
    delay: 0.6,
  },
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-24 pb-20">
      <div className="pointer-events-none absolute inset-0 grid-pattern opacity-40" />
      <div className="blob absolute -top-40 left-1/4 h-[500px] w-[500px] rounded-full bg-indigo-600/30" />
      <div className="blob absolute top-1/3 right-0 h-[400px] w-[400px] rounded-full bg-blue-500/25 animation-delay-2000" />
      <div className="blob absolute bottom-0 left-1/2 h-[350px] w-[350px] rounded-full bg-cyan-500/20" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-4xl text-center">
          <Badge variant="glow" className="mb-6">
            <Zap className="mr-1.5 h-3 w-3" />
            AI-Powered Workforce Infrastructure
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Run Payroll, Compliance &{" "}
            <span className="gradient-text">Workforce Operations</span> on Autopilot
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            The operating system for modern HR. Automate payroll, compliance, KYC, and
            workforce intelligence — built for scale, trusted by enterprises.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button variant="gradient" size="xl" asChild>
              <Link href="/demo">
                Book Demo
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button variant="outline" size="xl" asChild>
              <Link href="/trial">
                <Play className="h-4 w-4" />
                Start Free Trial
              </Link>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Shield className="h-4 w-4 text-emerald-500" />
              Enterprise-grade security
            </span>
            <span>·</span>
            <span>No credit card required</span>
            <span>·</span>
            <span>Go live in 48 hours</span>
          </div>
        </FadeIn>

        <FadeIn delay={0.3} className="relative mx-auto mt-16 max-w-5xl">
          <div className="relative rounded-2xl border border-border bg-card/50 p-2 shadow-2xl ai-glow backdrop-blur-sm">
            <div className="overflow-hidden rounded-xl border border-border bg-[#0c0f1a]">
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-500/80" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                  <div className="h-3 w-3 rounded-full bg-green-500/80" />
                </div>
                <LogoMarkOnDark size="sm" className="ml-1" />
                <span className="text-xs font-medium tracking-wide text-white/70">
                  Command Center
                </span>
              </div>
              <div className="grid gap-4 p-6 sm:grid-cols-3">
                {[
                  { label: "Payroll Status", val: "Processed", color: "text-emerald-400" },
                  { label: "Compliance Score", val: "98.7%", color: "text-blue-400" },
                  { label: "AI Alerts", val: "2 pending", color: "text-amber-400" },
                ].map((item) => (
                  <div key={item.label} className="rounded-lg bg-white/5 p-4">
                    <p className="text-xs text-white/50">{item.label}</p>
                    <p className={`mt-1 text-lg font-semibold ${item.color}`}>{item.val}</p>
                  </div>
                ))}
                <div className="col-span-full h-32 rounded-lg bg-gradient-to-r from-indigo-500/20 via-blue-500/20 to-cyan-500/20 p-4">
                  <div className="flex h-full items-end gap-1">
                    {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
                      <motion.div
                        key={i}
                        className="flex-1 rounded-t bg-gradient-to-t from-indigo-500 to-blue-400"
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ delay: 0.5 + i * 0.05, duration: 0.6 }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {floatingCards.map((card) => (
              <motion.div
                key={card.title}
                className={`absolute hidden glass rounded-xl p-4 shadow-xl lg:block ${card.position}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: card.delay, duration: 0.6 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <card.icon className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{card.title}</p>
                    <p className="text-lg font-bold">{card.value}</p>
                    <p className="text-xs text-muted-foreground">{card.sub}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.5} className="mt-16">
          <p className="text-center text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Trusted by forward-thinking enterprises
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-60">
            {trustLogos.map((logo) => (
              <span
                key={logo}
                className="text-lg font-semibold tracking-tight text-muted-foreground"
              >
                {logo}
              </span>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
