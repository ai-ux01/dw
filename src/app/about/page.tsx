"use client";

import { ShieldCheck, Compass, Lightbulb, GraduationCap, Sparkles, ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/fade-in";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="pt-24 min-h-screen relative overflow-hidden">
        {/* Ambient background glows */}
        <div className="blob absolute -top-40 right-1/4 h-[500px] w-[500px] rounded-full bg-indigo-600/10 blur-3xl pointer-events-none" />
        <div className="blob absolute top-1/2 left-0 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />

        {/* Hero Section */}
        <section className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <FadeIn className="text-center mx-auto max-w-3xl">
            <Badge variant="glow" className="mb-4">Our Story</Badge>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              About{" "}
              <span className="gradient-text">AVI HR Software</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              AVI HR Software Pvt Ltd is run by a creative blend of highly talented individuals who constantly work together to deliver the best IT, compliance, and enterprise software solutions.
            </p>
          </FadeIn>

          {/* Our Story Grid */}
          <div className="mt-20 grid gap-12 lg:grid-cols-2 lg:items-center">
            <FadeIn direction="right">
              <div className="space-y-6">
                <Badge variant="secondary">Founded in Experience</Badge>
                <h2 className="text-3xl font-bold tracking-tight text-foreground">
                  Where Expertise Meets Technical Capability
                </h2>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Started by a group of industry professionals with rich experience in software services, we specialized in high-performance products like **HRMS, statutory payroll engines, Tally ERP integrations**, and **Matrix COSEC biometric systems**.
                </p>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Our core solutions represent a modern convergence of robust software tools and statutory services. We don't just sell software licenses — we actively support our clients with hands-on **payroll outsourcing, statutory tax filings (Form 24Q, GST, TDS)**, and EPF claim resolutions backed by absolute success guarantees.
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                  <Button variant="gradient" size="lg" asChild>
                    <Link href="/demo">
                      Work With Us
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" asChild>
                    <Link href="/#products">
                      Explore Products
                    </Link>
                  </Button>
                </div>
              </div>
            </FadeIn>

            {/* Collage & Visual Indicators */}
            <FadeIn direction="left" delay={0.2}>
              <div className="relative rounded-2xl border border-border bg-card/60 p-8 shadow-2xl backdrop-blur-sm ai-glow">
                <h3 className="text-lg font-bold mb-6 text-foreground flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-indigo-500 animate-pulse" />
                  Our Core Primary Solutions
                </h3>
                <div className="space-y-4">
                  {[
                    { title: "Matrix COSEC Hardware Solutions", desc: "Authorized dealers of Time-Attendance, Access Control & mobility devices.", icon: ShieldCheck },
                    { title: "TallyPrime ERP Integrations", desc: "GST-compliant invoices, inventory ledgers, and credit management.", icon: Compass },
                    { title: "On-Premise & Cloud HRMS Solutions", desc: "Full employee lifecycle tracking from recruitment to e-separations.", icon: GraduationCap },
                    { title: "Taxation & Statutory Outsourcing", desc: "Form 24Q TDS filing, GST reconciliations, and EPF issue claims.", icon: Lightbulb },
                  ].map((sol, index) => (
                    <div key={sol.title} className="flex gap-4 p-4 rounded-xl bg-muted/40 border border-border hover:border-primary/40 hover:bg-muted/80 transition-all duration-300">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <sol.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-foreground">{sol.title}</h4>
                        <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{sol.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
