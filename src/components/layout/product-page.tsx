import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LogoMarkSvg } from "@/components/brand/logo-mark-svg";
import type { Product } from "@/lib/products";

interface ProductPageLayoutProps {
  product: Product;
}

export function ProductPageLayout({ product }: ProductPageLayoutProps) {
  const Icon = product.icon;

  return (
    <>
      <Header />
      <main className="pt-24">
        <section className="relative overflow-hidden border-b border-border py-20">
          <div className="blob absolute -top-20 right-0 h-96 w-96 rounded-full bg-indigo-600/20" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Badge variant="glow" className="mb-6">{product.title}</Badge>
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                  {product.headline}
                </h1>
                <p className="mt-6 text-lg text-muted-foreground">{product.description}</p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button variant="gradient" size="lg" asChild>
                    <Link href="/demo">Book Demo <ArrowRight className="h-4 w-4" /></Link>
                  </Button>
                  <Button variant="outline" size="lg" asChild>
                    <Link href="/trial">Start Free Trial</Link>
                  </Button>
                </div>
              </div>
              <div className="rounded-2xl border border-border bg-card p-8">
                <div className="flex items-center gap-4">
                  <LogoMarkSvg size="lg" />
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <h2 className="mt-6 text-lg font-semibold">Key outcomes</h2>
                <ul className="mt-4 space-y-3">
                  {product.outcomes.map((o) => (
                    <li key={o} className="flex gap-2 text-sm text-muted-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold">Everything included</h2>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {product.features.map((f) => (
                <div key={f} className="rounded-xl border border-border bg-card p-5">
                  <Check className="h-5 w-5 text-primary" />
                  <p className="mt-3 font-medium">{f}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-muted/20 py-16">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <h2 className="text-2xl font-bold">See {product.title} in action</h2>
            <p className="mt-3 text-muted-foreground">
              Get a personalized walkthrough with our product specialists.
            </p>
            <Button variant="gradient" size="lg" className="mt-6" asChild>
              <Link href="/demo">Schedule your demo</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
