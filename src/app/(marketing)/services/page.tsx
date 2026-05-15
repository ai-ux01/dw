import type { Metadata } from "next";
import { Services } from "@/components/Services";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionDivider } from "@/components/SectionDivider";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Engineering, design, SEO, and digital marketing—scoped as one accountable thread with forkable artifacts.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="pt-24 md:pt-28">
      <div className="rich-ai-shell">
        <PageHero
          eyebrow="Capability surface"
          title="Services built as one accountable thread"
          description="Engineering, product craft, discoverability, and demand—each scoped so the next reinforces it. Pick a lane or run them together; the objective is measurable change you can defend in a review."
        />
        <ScrollReveal>
          <Services />
        </ScrollReveal>
        <ScrollReveal staggerMs={60}>
          <FaqSection />
        </ScrollReveal>
        <ScrollReveal staggerMs={90}>
          <SectionDivider />
        </ScrollReveal>
        <ScrollReveal staggerMs={40}>
          <Footer />
        </ScrollReveal>
      </div>
    </div>
  );
}
