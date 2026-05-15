import type { Metadata } from "next";
import { WorkTeasers } from "@/components/WorkTeasers";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionDivider } from "@/components/SectionDivider";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Sample case narratives and the shape of proof we ship—constraints, moves, and metrics you can verify.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <div className="pt-24 md:pt-28">
      <div className="rich-ai-shell">
        <PageHero
          eyebrow="Signals"
          title="Work written as outcomes, not outputs"
          description="These placeholders mirror how we document real engagements: the constraint, the move, and the proof you can trace in analytics or Search Console—until your stories replace them."
        />
        <ScrollReveal>
          <WorkTeasers />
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
