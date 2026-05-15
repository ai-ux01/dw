import { Hero } from "@/components/Hero";
import { StatsStrip } from "@/components/StatsStrip";
import { SocialProofStrip } from "@/components/SocialProofStrip";
import { SectionDivider } from "@/components/SectionDivider";
import { SectionHub } from "@/components/SectionHub";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div>
      <Hero />
      <div className="rich-ai-shell">
        <ScrollReveal>
          <StatsStrip />
        </ScrollReveal>
        <ScrollReveal staggerMs={80}>
          <SocialProofStrip />
        </ScrollReveal>
        <ScrollReveal staggerMs={80}>
          <SectionDivider />
        </ScrollReveal>
        <ScrollReveal>
          <SectionHub />
        </ScrollReveal>
        <ScrollReveal staggerMs={100}>
          <SectionDivider />
        </ScrollReveal>
        <ScrollReveal staggerMs={60}>
          <Footer />
        </ScrollReveal>
      </div>
    </div>
  );
}
