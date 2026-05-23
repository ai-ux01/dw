import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { resources } from "@/lib/resources";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return Object.keys(resources).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = resources[slug];
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
    keywords: article.keywords,
  };
}

export default async function ResourcePage({ params }: Props) {
  const { slug } = await params;
  const article = resources[slug];
  if (!article) notFound();

  const related = Object.values(resources).filter((r) => r.slug !== slug);

  return (
    <>
      <Header />
      <main className="pt-24">
        <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <Button variant="ghost" size="sm" asChild className="mb-8">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              Back to home
            </Link>
          </Button>
          <Badge variant="secondary">{article.category}</Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight">{article.title}</h1>
          <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {article.readTime}
            </span>
          </div>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{article.excerpt}</p>

          <div className="prose prose-neutral dark:prose-invert mt-12 max-w-none">
            {article.sections.map((section) => (
              <div key={section.heading} className="mb-10">
                <h2 className="text-2xl font-semibold">{section.heading}</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{section.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-2xl border border-primary/30 bg-gradient-to-br from-indigo-950/50 to-blue-950/30 p-8 text-center">
            <h3 className="text-xl font-semibold">Ready to automate with AVISOFT?</h3>
            <p className="mt-2 text-muted-foreground">
              See how enterprises run payroll and compliance on autopilot.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Button variant="gradient" asChild>
                <Link href="/demo">Book Demo</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/trial">Start Free Trial</Link>
              </Button>
            </div>
          </div>
        </article>

        <section className="border-t border-border bg-muted/20 py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <h2 className="text-lg font-semibold">More resources</h2>
            <ul className="mt-6 space-y-4">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/resources/${r.slug}`}
                    className="group flex items-center justify-between rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/30"
                  >
                    <div>
                      <p className="font-medium">{r.title}</p>
                      <p className="text-sm text-muted-foreground">{r.readTime}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
