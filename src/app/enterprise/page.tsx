import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Headphones, Globe } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageHeroBrand } from "@/components/layout/page-hero-brand";

export const metadata: Metadata = {
  title: "Enterprise Solutions - AVI HR Software",
  description:
    "Enterprise-grade HRMS, biometrics (Matrix COSEC), TallyPrime configurations, and white-glove payroll outsourcing.",
  keywords: ["enterprise HR software", "enterprise biometric systems", "payroll compliance scale"],
};

const enterpriseFeatures = [
  {
    icon: Shield,
    title: "Advanced security & compliance",
    description: "Certified hardware, secure local or cloud HRMS setups, and strict statutory filing audits.",
  },
  {
    icon: Headphones,
    title: "Dedicated corporate team",
    description: "Assigned implementation managers, onsite biometrics configuration support, and proactive advisory.",
  },
  {
    icon: Globe,
    title: "Large-scale deployments",
    description: "Multi-site biometrics tracking, multi-company Tally ERP ledgers, and bulk KYC verification integrations.",
  },
];

export default function EnterprisePage() {
  return (
    <>
      <Header />
      <main className="pt-24">
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <PageHeroBrand />
            <Badge variant="glow" className="mb-4">Enterprise</Badge>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Enterprise operations at{" "}
              <span className="gradient-text">unlimited scale</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              For large organizations with multi-site operations, complex statutory rules, or large-scale biometric time-attendance needs — AVI HR Software delivers.
            </p>
            <Button variant="gradient" size="xl" className="mt-10" asChild>
              <Link href="/demo">Contact Enterprise Sales</Link>
            </Button>
          </div>
          <div className="mt-20 grid gap-8 md:grid-cols-3">
            {enterpriseFeatures.map((f) => (
              <div key={f.title} className="rounded-2xl border border-border bg-card p-8">
                <f.icon className="h-8 w-8 text-primary" />
                <h2 className="mt-4 text-xl font-semibold">{f.title}</h2>
                <p className="mt-2 text-muted-foreground">{f.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
