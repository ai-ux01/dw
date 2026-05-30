import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CareersSection } from "@/components/sections/careers";

export const metadata = {
  title: "Careers - AVI HR Software",
  description: "Join our creative blend of highly talented individuals delivering top-tier IT, ERP, and statutory payroll solutions.",
  keywords: ["careers AVI HR", "jobs statutory compliance", "Laravel jobs India"],
};

export default function CareersPage() {
  return (
    <>
      <Header />
      <main className="pt-16">
        <CareersSection />
      </main>
      <Footer />
    </>
  );
}
