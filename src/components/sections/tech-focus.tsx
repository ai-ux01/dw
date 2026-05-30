"use client";

import { motion } from "framer-motion";
import { Code, Terminal, Layout, Database, Layers, Share2, Compass, Cpu } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";

const coreTech = [
  {
    icon: Layers,
    title: "Laravel Framework",
    desc: "Secure, modular PHP backend powering our custom enterprise ERP and HRMS solutions.",
    text: "text-red-500",
  },
  {
    icon: Layout,
    title: "Blade Templates",
    desc: "Pixel-perfect HTML UI/UX with fully reusable components for simple, rapid maintainability.",
    text: "text-orange-500",
  },
  {
    icon: Compass,
    title: "Bootstrap UI",
    desc: "Robust, responsive layouts ensuring completely seamless and adaptive user experiences across every device.",
    text: "text-purple-500",
  },
  {
    icon: Database,
    title: "MySQL Database",
    desc: "Extremely reliable data storage with finely optimized queries for high-speed HR attendance workflows.",
    text: "text-blue-500",
  },
  {
    icon: Code,
    title: "JavaScript",
    desc: "Dynamic rendering and real-time interactivity for modern executive dashboards and administrator panels.",
    text: "text-yellow-500",
  },
  {
    icon: Share2,
    title: "API Integration",
    desc: "Connecting on-premise biometric hardware devices with payroll databases for instant synchronizations.",
    text: "text-teal-500",
  },
];

const frameworks = [
  { name: "Python", desc: "Fast scripting, FastAPI, automated file structures & ML predictive models" },
  { name: "Flutter", desc: "Unified single codebase producing high-speed cross-platform mobile apps" },
  { name: "React.js", desc: "Elegant, modular components enabling dynamic front-end dashboards" },
  { name: "Node.js", desc: "Event-driven runtime handling rapid, concurrent non-blocking backend APIs" },
  { name: "React Native", desc: "Native performance for mobile iOS and Android deployment cycles" },
  { name: "Laravel Core", desc: "MVC architectures, built-in security, and automated task schedulers" },
];

export function TechFocusSection() {
  return (
    <section id="tech-focus" className="py-24 relative overflow-hidden bg-card/40">
      <div className="blob absolute top-1/4 left-1/4 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <Badge variant="glow" className="mb-4">Engineering Depth</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Our Technology{" "}
            <span className="gradient-text">Focus & Infrastructure</span>
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            We combine high-performance frameworks, optimized database querying, and secure API networks to deliver bulletproof enterprise solutions.
          </p>
        </FadeIn>

        {/* Core Tech Stack */}
        <h3 className="text-xl font-bold mt-16 text-foreground flex items-center gap-2">
          <Cpu className="h-5 w-5 text-indigo-500" />
          Primary Operational Stack
        </h3>
        <StaggerContainer className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {coreTech.map((tech) => (
            <StaggerItem key={tech.title}>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 flex gap-4 h-full"
              >
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted ${tech.text}`}>
                  <tech.icon className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground">{tech.title}</h4>
                  <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{tech.desc}</p>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Framework & Coding Languages Stack */}
        <h3 className="text-xl font-bold mt-16 text-foreground flex items-center gap-2">
          <Terminal className="h-5 w-5 text-indigo-500" />
          Coding Stacks & Frameworks
        </h3>
        <StaggerContainer className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {frameworks.map((fw) => (
            <StaggerItem key={fw.name}>
              <motion.div
                whileHover={{ y: -3 }}
                className="rounded-xl border border-border bg-muted/20 p-5 hover:bg-muted/40 transition-colors h-full flex flex-col justify-between"
              >
                <div>
                  <Badge variant="secondary" className="mb-2">{fw.name}</Badge>
                  <p className="text-xs text-muted-foreground leading-relaxed mt-1">
                    {fw.desc}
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
