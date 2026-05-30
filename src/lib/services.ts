import type { ServiceSlug } from "./site";
import {
  Calculator,
  Code2,
  HelpCircle,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  slug: ServiceSlug;
  title: string;
  headline: string;
  description: string;
  outcomes: string[];
  features: string[];
  icon: LucideIcon;
  keywords: string[];
}

export const services: Record<ServiceSlug, Service> = {
  "payroll-outsourcing": {
    slug: "payroll-outsourcing",
    title: "Payroll & Tax Outsourcing",
    headline: "End-to-end statutory payroll and compliance managed by experts",
    description:
      "Let us process your monthly salaries, PF/ESI, statutory compliance, reimbursements, and final settlements at a fraction of on-roll cost.",
    outcomes: [
      "Statutory payroll calculated by seasoned legislative specialists",
      "Comprehensive monthly reports, PF/ESI challans, and audit assistance",
      "Hassle-free Full & Final settlements and investment proof collections",
    ],
    features: [
      "Monthly salary processing with variable particulars",
      "Statutory calculations: PF, ESI, Professional Tax, and LWF",
      "Quarterly returns filing (Form 24Q, 26Q, 27Q) and FVU generation",
      "Reimbursement claim validations via online ESS",
      "Form 16 generation and audit representation assistance",
      "Clear payment schedules and audited statutory compliance trails",
    ],
    icon: TrendingUp,
    keywords: ["payroll outsourcing India", "PF ESI compliance services", "Form 24Q filing help"],
  },
  "epf-resolution": {
    slug: "epf-resolution",
    title: "EPF Issue Resolution Services",
    headline: "Withdrawals, transfers, and KYC updates made hassle-free",
    description:
      "Tailored PF assistance to resolve stuck withdrawals, transfer claims from old accounts, and update incorrect KYC. 100% money-back guarantee.",
    outcomes: [
      "Recover stuck PF balances from previous employer accounts",
      "Fix outdated KYC, name corrections, and invalid bank link records",
      "Results-driven approach backed by a 100% refund guarantee",
    ],
    features: [
      "Dedicated EPF advisor assigned to your specific case",
      "Coordination with EPFO departments and former employers",
      "Assistance with transfer claims to current active accounts",
      "Resolution of KYC mismatches, birth date edits, and UAN blocks",
      "Transparent fees with milestone payment plans",
      "100% refund if the case remains unresolved",
    ],
    icon: HelpCircle,
    keywords: ["PF withdrawal problem solved", "transfer EPF online", "PF KYC update issue"],
  },
  "development-it": {
    slug: "development-it",
    title: "Development & IT Services",
    headline: "Scalable modern architectures and custom cross-platform software",
    description:
      "Modern web, mobile, and API development combining robust backends with seamless cross-platform frontends.",
    outcomes: [
      "Custom development utilizing robust, secure, and modern frameworks",
      "Fast-performing backends designed for extreme database concurrency",
      "Elegant cross-platform mobile apps using unified single codebases",
    ],
    features: [
      "Python programming: Django, Flask, FastAPI & data automation",
      "Flutter & React Native: fast cross-platform mobile applications",
      "React.js & Blade: elegant components for responsive frontends",
      "Node.js runtime: high-speed, non-blocking I/O backends & APIs",
      "Laravel framework: secure MVC structures for custom ERPs & portals",
      "API integrations with third-party systems for automatic syncs",
    ],
    icon: Code2,
    keywords: ["custom software development", "React Flutter agency", "Laravel development India"],
  },
  "accounts-tax": {
    slug: "accounts-tax",
    title: "Accounts & Tax Compliance",
    headline: "Complete bookkeeping, financial statements, and taxation compliance",
    description:
      "End-to-end accounting services for businesses of all sizes. Keep your financial records straight, compliant, and ready for audits.",
    outcomes: [
      "Professional general ledgers, books, and bank reconciliations",
      "Accurate monthly Balance Sheet & P&L statements for MIS reporting",
      "GST returns filing and input tax credit reconciliation",
    ],
    features: [
      "Monthly & yearly bookkeeping services",
      "General ledger upkeep & bank statement matching",
      "Income tax filing (ITR) for both individuals and businesses",
      "TDS and TCS computations, schedules, and return submissions",
      "GST registration, returns (GSTR-1, 3B, 9), and input tax credit check",
      "Comprehensive tax planning, documentation, and advisory support",
    ],
    icon: Calculator,
    keywords: ["bookkeeping services company", "Income tax return filing", "GST filing services"],
  },
};

export const serviceList = Object.values(services);
