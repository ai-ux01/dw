"use client";

import { motion } from "framer-motion";
import { Briefcase, ArrowRight, UserPlus, GraduationCap, MapPin, Clock } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const openRoles = [
  {
    title: "Senior Full-Stack Developer",
    dept: "IT & Engineering",
    type: "Full-Time",
    loc: "New Delhi / Remote",
    skills: "Laravel, React.js, Node.js, REST APIs",
  },
  {
    title: "Biometric Hardware Systems Specialist",
    dept: "COSEC Division",
    type: "Full-Time",
    loc: "On-site / Mumbai",
    skills: "Matrix COSEC, network integration, device APIs",
  },
  {
    title: "Statutory Payroll & TDS Compliance Manager",
    dept: "Operations & Audits",
    type: "Full-Time",
    loc: "New Delhi Office",
    skills: "PF, ESI, TDS, Form 24Q compliance guidelines",
  },
];

export function CareersSection() {
  return (
    <section id="careers" className="py-24 relative overflow-hidden bg-card/50 border-t border-border">
      <div className="blob absolute top-1/3 left-0 h-[300px] w-[300px] rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <FadeIn>
            <Badge variant="default" className="mb-4">Join Our Team</Badge>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Build the Future of{" "}
              <span className="gradient-text">Workforce Infrastructure</span>
            </h2>
            <p className="mt-4 text-base text-muted-foreground leading-relaxed">
              AVI HR Software Pvt Ltd is run by a creative blend of highly talented individuals who constantly work together to deliver the best IT and statutory solutions to businesses.
            </p>
            <p className="mt-3 text-base text-muted-foreground leading-relaxed">
              If you have a strong curiosity for learning, adapt quickly to compliance changes, and love high-aesthetic engineering or white-glove advisory support, we would love to have you.
            </p>
            
            <div className="mt-8 p-6 rounded-2xl bg-muted/40 border border-border">
              <h3 className="font-bold text-foreground flex items-center gap-2 text-sm">
                <GraduationCap className="h-5 w-5 text-indigo-500" />
                Curiosity over Certainty
              </h3>
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                As our wisdom principles guide us: "True learning begins when curiosity replaces certainty." We sponsor learning courses and certifications for our developers and operations compliance leads.
              </p>
            </div>
          </FadeIn>

          <StaggerContainer className="grid gap-4">
            <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-indigo-500" />
              Active Job Openings
            </h3>
            
            {openRoles.map((role) => (
              <StaggerItem key={role.title}>
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  className="rounded-xl border border-border bg-card p-5 hover:border-primary/40 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h4 className="font-bold text-foreground text-sm">{role.title}</h4>
                      <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1 text-[11px] text-muted-foreground font-semibold">
                        <span className="flex items-center gap-1"><MapPin className="h-3 w-3 text-primary" /> {role.loc}</span>
                        <span className="flex items-center gap-1"><Clock className="h-3 w-3 text-primary" /> {role.type}</span>
                      </div>
                    </div>
                    <Badge variant="secondary">{role.dept}</Badge>
                  </div>
                  
                  <div className="mt-4 pt-3 border-t border-border flex flex-wrap gap-2 items-center justify-between">
                    <span className="text-[10px] text-muted-foreground font-mono">Skills: {role.skills}</span>
                    <Button variant="ghost" size="sm" className="h-8 font-semibold text-primary hover:text-indigo-400 p-0 hover:bg-transparent" asChild>
                      <Link href="/demo">
                        Apply Now
                        <ArrowRight className="h-3.5 w-3.5 ml-1" />
                      </Link>
                    </Button>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
