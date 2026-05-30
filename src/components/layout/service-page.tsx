import Link from "next/link";
import { ArrowRight, Check, ShieldCheck, Mail, PhoneCall } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LogoMarkSvg } from "@/components/brand/logo-mark-svg";
import type { Service } from "@/lib/services";
import { site } from "@/lib/site";

interface ServicePageLayoutProps {
  service: Service;
}

export function ServicePageLayout({ service }: ServicePageLayoutProps) {
  const Icon = service.icon;

  return (
    <>
      <Header />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border py-20">
          <div className="blob absolute -top-20 right-0 h-96 w-96 rounded-full bg-rose-600/10 blur-3xl pointer-events-none" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Badge variant="glow" className="mb-6">{service.title}</Badge>
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                  {service.headline}
                </h1>
                <p className="mt-6 text-lg text-muted-foreground leading-relaxed">{service.description}</p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button variant="gradient" size="lg" asChild>
                    <Link href="/demo">
                      Inquire for Service 
                      <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" asChild className="border-emerald-500/30 text-foreground hover:bg-emerald-500/5">
                    <a href="tel:+919212171218">
                      <PhoneCall className="h-4 w-4 mr-2 text-emerald-500 inline" />
                      Call Hotline
                    </a>
                  </Button>
                </div>
              </div>
              
              {/* Outcomes Box */}
              <div className="rounded-2xl border border-border bg-card p-8 shadow-xl ai-glow relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 text-primary">
                  <Icon size={120} />
                </div>
                <div className="relative">
                  <div className="flex items-center gap-4">
                    <LogoMarkSvg size="lg" />
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-500/10">
                      <Icon className="h-6 w-6 text-rose-500" />
                    </div>
                  </div>
                  <h2 className="mt-6 text-lg font-bold text-foreground">Service Deliverables</h2>
                  <ul className="mt-4 space-y-3">
                    {service.outcomes.map((o) => (
                      <li key={o} className="flex gap-2.5 text-sm text-muted-foreground leading-tight">
                        <Check className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-500" />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight">Scope & Features Included</h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {service.features.map((f) => (
                <div key={f} className="rounded-xl border border-border bg-card p-5 hover:border-primary/30 transition-all duration-300">
                  <Check className="h-5 w-5 text-primary" />
                  <p className="mt-3 font-semibold text-sm leading-snug">{f}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SLA & Contact Support Section */}
        <section className="border-t border-border bg-muted/20 py-16">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <div className="flex justify-center mb-4">
              <Badge variant="glow" className="gap-1.5 py-1 px-3 border border-emerald-500/20 text-emerald-600 bg-emerald-500/5">
                <ShieldCheck className="h-4 w-4" />
                Service SLA Assured
              </Badge>
            </div>
            <h2 className="text-2xl font-bold tracking-tight">Consult with our Service Leads</h2>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              We manage enterprise-grade statutory payroll, Tally systems, and biometrics at a fraction of the cost of an on-roll workforce employee. Request a custom commercial proposal today.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button variant="gradient" size="lg" asChild>
                <Link href="/demo">Request Proposal</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href={`mailto:${site.salesEmail}`}>
                  <Mail className="h-4 w-4 mr-2" />
                  Email sales@avihrsoftware.com
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
