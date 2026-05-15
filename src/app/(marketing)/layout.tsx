import { Navbar } from "@/components/Navbar";
import { PageTransition } from "@/components/PageTransition";
import { SiteJsonLd } from "@/components/SiteJsonLd";
import { SkipToContent } from "@/components/SkipToContent";

export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-[#0a0616] font-[family-name:var(--font-geist-sans)] text-zinc-100 antialiased">
      <SiteJsonLd />
      <SkipToContent />
      <Navbar />
      <PageTransition>
        <main id="site-main" tabIndex={-1} className="outline-none">
          {children}
        </main>
      </PageTransition>
    </div>
  );
}
