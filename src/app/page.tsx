import { OrganizationJsonLd } from "@/components/seo/json-ld";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero";
import { SocialProofSection } from "@/components/sections/social-proof";
import { ProductsSection } from "@/components/sections/products";
import { TechFocusSection } from "@/components/sections/tech-focus";
import { IndustriesSection } from "@/components/sections/industries";
import { AISection } from "@/components/sections/ai";
import { DevelopersSection } from "@/components/sections/developers";
import { SecuritySection } from "@/components/sections/security";
import { CaseStudiesSection } from "@/components/sections/case-studies";
import { PricingSection } from "@/components/sections/pricing";
import { CTASection } from "@/components/sections/cta";

export default function HomePage() {
  return (
    <>
      <OrganizationJsonLd />
      <Header />
      <main>
        <HeroSection />
        <SocialProofSection />
        <ProductsSection />
        <TechFocusSection />
        <IndustriesSection />
        <AISection />
        <DevelopersSection />
        <SecuritySection />
        <CaseStudiesSection />
        <PricingSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
