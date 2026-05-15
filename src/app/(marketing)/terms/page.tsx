import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of use for the DigitalSphere marketing site and informational content.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="pt-24 md:pt-28">
      <div className="rich-ai-shell">
        <PageHero
          eyebrow="Legal"
          title="Terms of use"
          description="Baseline terms for browsing this site. Replace with jurisdiction-specific counsel review before binding commercial commitments live here."
        />
        <ScrollReveal>
          <article className="mx-auto max-w-3xl px-5 pb-16 text-[15px] leading-relaxed text-zinc-500 md:px-8">
            <h2 className="font-display text-lg font-semibold text-zinc-100">Informational use</h2>
            <p className="mt-3">
              Content here describes how we work; it is not a binding offer until confirmed in writing for
              your specific engagement.
            </p>
            <h2 className="font-display mt-10 text-lg font-semibold text-zinc-100">No warranties</h2>
            <p className="mt-3">
              The site is provided as-is. We aim for accuracy but do not warrant uninterrupted access or
              error-free materials.
            </p>
            <h2 className="font-display mt-10 text-lg font-semibold text-zinc-100">Liability</h2>
            <p className="mt-3">
              To the extent permitted by law, DigitalSphere is not liable for indirect or consequential
              damages arising from use of this site.
            </p>
            <h2 className="font-display mt-10 text-lg font-semibold text-zinc-100">Third-party links</h2>
            <p className="mt-3">
              Outbound links are provided for convenience. Their policies govern your use of those services.
            </p>
            <p className="mt-12 text-[14px] text-zinc-600">
              Project-specific legal terms are issued separately.{" "}
              <Link href="/contact" className="font-semibold text-teal-400/95 underline-offset-4 hover:underline">
                Talk to us
              </Link>{" "}
              for statements of work.
            </p>
          </article>
        </ScrollReveal>
        <ScrollReveal staggerMs={40}>
          <Footer />
        </ScrollReveal>
      </div>
    </div>
  );
}
