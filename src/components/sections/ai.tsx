"use client";

import { motion } from "framer-motion";
import {
  Bot,
  Brain,
  Bell,
  FileSearch,
  LineChart,
  UserPlus,
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";
import { LogoMarkSvg } from "@/components/brand/logo-mark-svg";
import { LogoMarkOnDark } from "@/components/brand/logo-mark-on-dark";

const aiFeatures = [
  {
    icon: Bot,
    title: "AI Compliance Assistant",
    description: "Real-time statutory monitoring. Catches gaps before auditors do.",
  },
  {
    icon: Brain,
    title: "Payroll Intelligence",
    description: "Anomaly detection, auto-reconciliation, and predictive cost modeling.",
  },
  {
    icon: LineChart,
    title: "Predictive Analytics",
    description: "Forecast attrition, overtime spikes, and budget variance with ML.",
  },
  {
    icon: Bell,
    title: "Smart Alerts",
    description: "Proactive notifications for deadlines, discrepancies, and risks.",
  },
  {
    icon: UserPlus,
    title: "AI Onboarding",
    description: "Personalized workflows that adapt to role, location, and compliance.",
  },
  {
    icon: FileSearch,
    title: "Document Verification",
    description: "OCR + AI validation for IDs, contracts, and compliance documents.",
  },
];

export function AISection() {
  return (
    <section id="ai" className="relative overflow-hidden py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/50 via-background to-background dark:from-indigo-950/80" />
      <div className="blob absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-indigo-600/20" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <Badge variant="glow" className="mb-4 gap-1.5">
            <LogoMarkSvg size="sm" className="!h-3.5 !w-3.5" />
            AVISOFT Intelligence
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            AI that doesn&apos;t just assist.{" "}
            <span className="gradient-text">It operates.</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Embedded intelligence across payroll, compliance, and workforce — so your team
            focuses on strategy, not spreadsheets.
          </p>
        </FadeIn>

        <div className="mt-16 grid gap-8 lg:grid-cols-2 lg:items-center">
          <FadeIn direction="left">
            <div className="relative rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-indigo-950/80 to-[#0c0f1a] p-8 ai-glow">
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-indigo-500/50 via-blue-500/50 to-cyan-500/50 opacity-20 blur-sm" />
              <div className="relative space-y-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F172A]/80 ring-1 ring-white/10">
                    <LogoMarkOnDark size="md" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">AVISOFT Copilot</p>
                    <p className="text-sm text-white/50">Always monitoring</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {[
                    { type: "alert", text: "TDS variance detected in Mumbai payroll batch — review suggested." },
                    { type: "success", text: "PF filing for Q4 auto-generated. Ready for approval." },
                    { type: "info", text: "3 employees at attrition risk. Retention playbook attached." },
                  ].map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.15 }}
                      viewport={{ once: true }}
                      className="rounded-lg border border-white/10 bg-white/5 p-4 text-sm text-white/80"
                    >
                      {msg.text}
                    </motion.div>
                  ))}
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-4 py-3">
                  <div className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  <span className="text-sm text-indigo-200">Processing 2,847 compliance rules in real-time</span>
                </div>
              </div>
            </div>
          </FadeIn>

          <StaggerContainer className="grid gap-4 sm:grid-cols-2">
            {aiFeatures.map((feature) => (
              <StaggerItem key={feature.title}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="rounded-xl border border-border bg-card/80 p-5 backdrop-blur-sm transition-colors hover:border-indigo-500/40"
                >
                  <feature.icon className="h-6 w-6 text-indigo-500" />
                  <h3 className="mt-3 font-semibold">{feature.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{feature.description}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
