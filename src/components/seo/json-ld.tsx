import { site } from "@/lib/site";

export function OrganizationJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: site.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description: site.tagline,
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: "149",
      description: "Per employee per month starting price",
    },
    provider: {
      "@type": "Organization",
      name: site.legalName,
      url: site.url,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
