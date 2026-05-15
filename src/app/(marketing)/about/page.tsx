import type { Metadata } from "next";
import { About } from "@/components/About";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionDivider } from "@/components/SectionDivider";

export const metadata: Metadata = {
  title: "Approach",
  description:
    "How we align, ship in weekly increments, and refine from analytics—with clarity your stakeholders can trust.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="pt-24 md:pt-28">
      <div className="rich-ai-shell">
        <PageHero
          eyebrow="Operating loop"
          title="Clarity today, compound gains tomorrow"
          description="You see the plan, the pace, and the proof. One accountable thread across design, engineering, and growth—so transformation does not get lost between vendors or quarters."
        />
        <ScrollReveal>
          <About />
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
