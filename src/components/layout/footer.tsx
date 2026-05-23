import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { site } from "@/lib/site";

const footerLinks = {
  Product: [
    { label: "AI Payroll", href: "/products/ai-payroll" },
    { label: "HRMS", href: "/products/hrms" },
    { label: "KYC APIs", href: "/products/kyc-apis" },
    { label: "Compliance", href: "/products/compliance" },
    { label: "Analytics", href: "/products/analytics" },
  ],
  Developers: [
    { label: "API Reference", href: "/#developers" },
    { label: "SDKs", href: "/#developers" },
    { label: "Webhooks", href: "/#developers" },
    { label: "Book Demo", href: "/demo" },
  ],
  Company: [
    { label: "Enterprise", href: "/enterprise" },
    { label: "Case Studies", href: "/#case-studies" },
    { label: "Book Demo", href: "/demo" },
    { label: "Free Trial", href: "/trial" },
  ],
  Resources: [
    { label: "Payroll Guides", href: "/resources/payroll" },
    { label: "Compliance Blog", href: "/resources/compliance" },
    { label: "HR Playbooks", href: "/resources/hr" },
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
