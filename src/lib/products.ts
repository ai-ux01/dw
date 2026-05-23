import type { ProductSlug } from "./site";
import {
  Wallet,
  Users,
  Fingerprint,
  Clock,
  Lock,
  FileCheck,
  BarChart3,
  type LucideIcon,
} from "lucide-react";

export interface Product {
  slug: ProductSlug;
  title: string;
  headline: string;
  description: string;
  outcomes: string[];
  features: string[];
  icon: LucideIcon;
  keywords: string[];
}

export const products: Record<ProductSlug, Product> = {
  "ai-payroll": {
    slug: "ai-payroll",
    title: "AI Payroll",
    headline: "Payroll that runs itself — accurate, compliant, overnight",
    description:
      "Automate salary processing, statutory deductions, and disbursements with AI-powered anomaly detection and one-click filings.",
    outcomes: [
      "Process payroll in hours, not days",
      "99.9%+ accuracy with AI reconciliation",
      "Auto PF, ESI, PT, and TDS compliance",
    ],
    features: [
      "Multi-entity & multi-location payroll",
      "AI anomaly & variance detection",
      "Statutory auto-filing & challans",
      "Payslips, Form 16, and reimbursements",
      "Bank integration & bulk disbursement",
      "Real-time payroll cost analytics",
    ],
    icon: Wallet,
    keywords: ["AI payroll platform", "payroll software India", "automated payroll"],
  },
  hrms: {
    slug: "hrms",
    title: "HRMS",
    headline: "One system for your entire employee lifecycle",
    description:
      "From hire to retire — manage org structure, policies, performance, and exits on a single intelligent platform.",
    outcomes: [
      "Unified employee records & org chart",
      "Faster hiring with automated workflows",
      "Self-service portal for every employee",
    ],
    features: [
      "Digital onboarding & offboarding",
      "Leave & policy management",
      "Performance reviews & goals",
      "Document vault & e-signatures",
      "Manager & employee self-service",
      "Integrations with payroll & attendance",
    ],
    icon: Users,
    keywords: ["HRMS software", "HR software India", "employee management system"],
  },
  "kyc-apis": {
    slug: "kyc-apis",
    title: "KYC APIs",
    headline: "Verify identity in seconds — developer-ready APIs",
    description:
      "Aadhaar, PAN, bank account, and document verification via REST APIs built for fintech-grade reliability.",
    outcomes: [
      "Reduce onboarding fraud by 90%+",
      "Integrate in days with SDKs",
      "Sub-200ms verification latency",
    ],
    features: [
      "Aadhaar eKYC & offline verification",
      "PAN & GSTIN validation",
      "Bank account penny-drop",
      "Document OCR & face match",
      "Webhook event streaming",
      "Sandbox & production environments",
    ],
    icon: Fingerprint,
    keywords: ["KYC API India", "Aadhaar verification API", "identity verification API"],
  },
  attendance: {
    slug: "attendance",
    title: "Attendance Intelligence",
    headline: "Smart attendance that understands your workforce",
    description:
      "Biometrics, geo-fencing, shifts, and ML-powered insights — real-time visibility across every location.",
    outcomes: [
      "Eliminate buddy punching & leakage",
      "Auto shift & overtime calculations",
      "Sync directly to payroll",
    ],
    features: [
      "Biometric & mobile check-in",
      "Geo-fenced & remote attendance",
      "Shift rostering & swap requests",
      "Overtime rules engine",
      "Real-time dashboards",
      "Payroll-ready export",
    ],
    icon: Clock,
    keywords: ["attendance management software", "biometric attendance", "workforce tracking"],
  },
  "access-control": {
    slug: "access-control",
    title: "Access Control",
    headline: "Secure premises, synced with HR records",
    description:
      "Card, biometric, and visitor management tied to employee status — access updates the moment HR changes.",
    outcomes: [
      "Instant provisioning & deprovisioning",
      "Visitor logs & compliance trails",
      "Multi-site access policies",
    ],
    features: [
      "Biometric & RFID integration",
      "Role-based access zones",
      "Visitor management",
      "Real-time occupancy",
      "HR-triggered access sync",
      "Audit-ready access logs",
    ],
    icon: Lock,
    keywords: ["access control system", "workplace security", "biometric access"],
  },
  compliance: {
    slug: "compliance",
    title: "Compliance Automation",
    headline: "Never miss a statutory deadline again",
    description:
      "PF, ESI, professional tax, TDS, labour law registers — generated, validated, and filed automatically.",
    outcomes: [
      "Zero missed statutory deadlines",
      "AI catches gaps before audit",
      "Single dashboard for all filings",
    ],
    features: [
      "PF & ESI e-filing",
      "TDS computation & returns",
      "Professional tax by state",
      "Labour law register automation",
      "Compliance calendar & alerts",
      "Audit-ready documentation",
    ],
    icon: FileCheck,
    keywords: ["compliance automation", "statutory compliance India", "PF ESI filing software"],
  },
  analytics: {
    slug: "analytics",
    title: "Workforce Analytics",
    headline: "Predict churn. Optimize costs. Decide faster.",
    description:
      "Executive dashboards and AI models that turn workforce data into strategic advantage.",
    outcomes: [
      "Predict attrition 90 days ahead",
      "Real-time cost & headcount visibility",
      "Board-ready workforce reports",
    ],
    features: [
      "Executive dashboards",
      "Attrition & hiring forecasts",
      "Compensation benchmarking",
      "Department cost breakdowns",
      "Custom report builder",
      "API export to BI tools",
    ],
    icon: BarChart3,
    keywords: ["workforce analytics", "HR analytics", "people analytics platform"],
  },
};

export const productList = Object.values(products);
