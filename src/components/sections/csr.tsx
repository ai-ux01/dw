"use client";

import { motion } from "framer-motion";
import { Heart, Globe, Award, Sparkles } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";

const csrActivities = [
  {
    icon: Award,
    title: "Empowering Child Education",
    desc: "We support primary education grants and sponsor resource drives for children from underprivileged families across regional districts.",
    color: "from-rose-500/20 to-pink-500/20",
    text: "text-rose-500",
  },
  {
    icon: Sparkles,
    title: "School Digital Literacy Programs",
    desc: "Leveraging our School ERP expertise, we donate computer labs and provide free digital literacy workshops to regional municipal schools.",
    color: "from-blue-500/20 to-cyan-500/20",
    text: "text-blue-500",
  },
  {
    icon: Globe,
    title: "Eco-Friendly Green Initiatives",
    desc: "We support environmental sustainability. By replacing manual paperwork with digital time biometrics and e-signatures, we conserve resources.",
    color: "from-emerald-500/20 to-teal-500/20",
    text: "text-emerald-500",
  },
];

export function CSRSection() {
  return (
    <section id="csr" className="py-24 relative overflow-hidden bg-muted/15 border-t border-border">
      <div className="blob absolute bottom-0 right-1/4 h-[300px] w-[300px] rounded-full bg-rose-500/10 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <Badge variant="default" className="mb-4">Social Responsibility</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Corporate Social{" "}
            <span className="gradient-text">Responsibility (CSR)</span>
          </h2>
          <p className="mt-4 text-base text-muted-foreground leading-relaxed">
            Believing that success becomes meaningful only when we lift others, AVI HR Software actively supports digital education, social upliftment, and green environmental practices.
          </p>
        </FadeIn>

        <StaggerContainer className="mt-16 grid gap-6 md:grid-cols-3">
          {csrActivities.map((act) => (
            <StaggerItem key={act.title}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="group relative rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-rose-500/40 hover:shadow-xl hover:shadow-rose-500/5 h-full flex flex-col justify-between"
              >
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${act.color}`}
                />
                <div className="relative flex flex-col h-full">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-muted transition-colors group-hover:bg-card ${act.text}`}>
                    <act.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-foreground">{act.title}</h3>
                  <p className="mt-2 text-xs text-muted-foreground leading-relaxed flex-1">
                    {act.desc}
                  </p>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="mt-12 text-center">
          <Badge variant="glow" className="gap-1.5 py-1.5 px-4 text-xs font-semibold text-rose-500 border border-rose-500/30">
            <Heart className="h-3.5 w-3.5 fill-rose-500" />
            Applied with Compassion — AVI HR Software Pvt. Ltd.
          </Badge>
        </div>
      </div>
    </section>
  );
}
