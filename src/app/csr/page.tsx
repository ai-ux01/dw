import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CSRSection } from "@/components/sections/csr";

export const metadata = {
  title: "CSR - AVI HR Software",
  description: "Learn about AVI's social responsibility initiatives in child education, digital literacy, and eco-friendly compliance systems.",
  keywords: ["CSR AVI HR", "social responsibility", "digital literacy sponsorship"],
};

export default function CSRPage() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <CSRSection />
      </main>
      <Footer />
    </>
  );
}
