"use client";

import {
  Shield,
  Lock,
  FileKey,
  Eye,
  Server,
  Award,
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";

const securityFeatures = [
  {
    icon: Lock,
    title: "End-to-end encryption",
    description: "AES-256 at rest, TLS 1.3 in transit. Zero plaintext storage.",
  },
  {
    icon: Award,
    title: "Certified compliance",
    description: "ISO 27001, SOC 2 Type II, GDPR-ready infrastructure.",
  },
  {
    icon: Server,
    title: "Secure infrastructure",
    description: "Multi-region redundancy with India data residency options.",
  },
  {
    icon: FileKey,
    title: "Data privacy",
    description: "Role-based access, PII masking, and consent management.",
  },
  {
    icon: Eye,
    title: "Audit logs",
    description: "Immutable activity trails for every action and API call.",
  },
  {
    icon: Shield,
    title: "Enterprise SSO",
    description: "SAML 2.0, OIDC, and MFA enforced across your org.",
  },
];

const certifications = ["ISO 27001", "SOC 2", "GDPR", "PCI DSS", "India DPDP"];

export function SecuritySection() {
  return (
    <section id="security" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <Badge variant="success" className="mb-4">
            <Shield className="mr-1.5 h-3 w-3" />
            Enterprise Security
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Bank-grade security.{" "}
            <span className="gradient-text">Built in, not bolted on.</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Your workforce data deserves fortress-level protection. AVI is engineered
            for the most regulated enterprises.
          </p>
        </FadeIn>

        <StaggerContainer className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {securityFeatures.map((item) => (
            <StaggerItem key={item.title}>
              <div className="rounded-2xl border border-border bg-card p-6 transition-all hover:border-emerald-500/30 hover:shadow-lg hover:shadow-emerald-500/5">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10">
                  <item.icon className="h-6 w-6 text-emerald-500" />
                </div>
                <h3 className="mt-4 font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeIn className="mt-16 flex flex-wrap items-center justify-center gap-4">
          {certifications.map((cert) => (
            <div
              key={cert}
              className="rounded-full border border-border bg-muted/50 px-6 py-3 text-sm font-medium"
            >
              {cert}
            </div>
          ))}
        </FadeIn>
      </div>
    </section>
  );
}
