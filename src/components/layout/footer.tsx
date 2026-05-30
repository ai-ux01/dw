import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { site } from "@/lib/site";

const footerLinks = {
  "Software Solutions": [
    { label: "Biometric Attendance", href: "/products/biometric-attendance" },
    { label: "TallyPrime ERP", href: "/products/tally-prime" },
    { label: "HRMS Solution", href: "/products/hrms" },
    { label: "Taxation Software", href: "/products/taxation-software" },
    { label: "School ERP", href: "/products/school-erp" },
  ],
  "Statutory Services": [
    { label: "Payroll Outsourcing", href: "/services/payroll-outsourcing" },
    { label: "EPF Issue Resolution", href: "/services/epf-resolution" },
    { label: "Accounts Bookkeeping", href: "/services/accounts-tax" },
    { label: "KYC APIs (AVIHRIDSYS)", href: "/products/kyc-solutions" },
    { label: "Custom IT Development", href: "/services/development-it" },
  ],
  Company: [
    { label: "Our Story", href: "/about" },
    { label: "Insight Knowledge", href: "/insight-knowledge" },
    { label: "Careers", href: "/careers" },
    { label: "CSR", href: "/csr" },
    { label: "Enterprise Solutions", href: "/enterprise" },
  ],
  Resources: [
    { label: "Matrix Device API Guide", href: "/resources/cosec-device-api" },
    { label: "Statutory Payroll Guide", href: "/resources/payroll" },
    { label: "Tax Compliance Blog", href: "/resources/compliance" },
    { label: "Modern HRMS Playbook", href: "/resources/hr" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Logo variant="horizontal" size="md" />
            <p className="mt-4 max-w-sm text-sm text-muted-foreground leading-relaxed">
              {site.tagline}. Built in India. Engineered for the world.
            </p>
            <p className="mt-6 text-xs text-muted-foreground">
              © {new Date().getFullYear()} {site.legalName} All rights reserved.
            </p>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold">{title}</h4>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            ISO 27001 · SOC 2 Type II · GDPR Ready · India Data Residency
          </p>
          <div className="flex gap-6 text-xs text-muted-foreground">
            <Link href="#" className="hover:text-foreground">Privacy</Link>
            <Link href="#" className="hover:text-foreground">Terms</Link>
            <Link href="/#security" className="hover:text-foreground">Security</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
