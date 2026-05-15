import type { Metadata } from "next";
import { ContactPanel } from "@/components/ContactPanel";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach DigitalSphere for fit, phases, and effort you can act on—no recycled pitch deck.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="pt-24 md:pt-28">
      <div className="rich-ai-shell">
        <PageHero
          eyebrow="Contact"
          title="Tell us what you want to transform"
          description="We reply with fit, phases, and effort you can act on. Use email, the structured note, or mention a timezone for a live walkthrough."
        />
        <div className="mx-auto max-w-6xl px-5 pb-8 md:px-8">
          <ScrollReveal>
            <ContactPanel />
          </ScrollReveal>
        </div>
        <ScrollReveal staggerMs={80}>
          <Footer showContactPanel={false} />
        </ScrollReveal>
      </div>
    </div>
  );
}
