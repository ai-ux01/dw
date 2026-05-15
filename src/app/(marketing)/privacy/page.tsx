import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How DigitalSphere handles information when you browse or contact us.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="pt-24 md:pt-28">
      <div className="rich-ai-shell">
        <PageHero
          eyebrow="Legal"
          title="Privacy"
          description="A concise overview for a marketing site. Replace with counsel-reviewed text before handling regulated data or paid campaigns at scale."
        />
        <ScrollReveal>
          <article className="mx-auto max-w-3xl px-5 pb-16 text-[15px] leading-relaxed text-zinc-500 md:px-8">
            <h2 className="font-display text-lg font-semibold text-zinc-100">What we collect</h2>
            <p className="mt-3">
              This site is largely static. If you email us, we receive whatever you include in that message.
              We do not operate a first-party account system on this template.
            </p>
            <h2 className="font-display mt-10 text-lg font-semibold text-zinc-100">How we use it</h2>
            <p className="mt-3">
              Contact messages are used to respond and to qualify fit for projects. We do not sell personal
              data.
            </p>
            <h2 className="font-display mt-10 text-lg font-semibold text-zinc-100">Cookies & analytics</h2>
            <p className="mt-3">
              If you add analytics or advertising tags, disclose them here and wire a consent banner where
              required. Until then, assume only essential hosting logs from your platform provider.
            </p>
            <h2 className="font-display mt-10 text-lg font-semibold text-zinc-100">Retention</h2>
            <p className="mt-3">
              Business correspondence is retained as needed to operate engagements and meet legal
              obligations. Ask for deletion where applicable law allows.
            </p>
            <p className="mt-12 text-[14px] text-zinc-600">
              Questions?{" "}
              <Link href="/contact" className="font-semibold text-teal-400/95 underline-offset-4 hover:underline">
                Contact us
              </Link>
              .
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
