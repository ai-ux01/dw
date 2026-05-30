import type { ProductSlug } from "./site";
import {
  Clock,
  Fingerprint,
  Wallet,
  GraduationCap,
  Users,
  FileText,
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
  "biometric-attendance": {
    slug: "biometric-attendance",
    title: "Biometric Attendance & Access Control",
    headline: "Authorized Matrix COSEC Partner — Enterprise People Mobility Solutions",
    description:
      "Enterprise-grade Time-Attendance, Access Control, Visitor Management, and Cafeteria Management syncing directly with your payroll and IT systems.",
    outcomes: [
      "Eliminate buddy punching & payroll leakages",
      "Fully configurable Time-Attendance and leave policies",
      "Custom reporting and automated templates with 200+ filters",
    ],
    features: [
      "Face recognition & biometric fingerprint credentials",
      "RFID Cards (Proximity, Smart Cards) & BLE (Bluetooth) check-ins",
      "Flexible connectivity: USB, Ethernet, PoE, Wi-Fi & Mobile Broadband",
      "Late-in, Early-out, Overtime, and C-OFF rule configurations",
      "Employee self-service portals and mobile attendance",
      "Direct API integration with Payroll, ERPs, active directories, or shared DBs",
    ],
    icon: Fingerprint,
    keywords: ["biometric attendance India", "Matrix COSEC access control", "workforce mobility system"],
  },
  "tally-prime": {
    slug: "tally-prime",
    title: "TallyPrime ERP Software",
    headline: "Accounting, GST, Inventory, and Payroll in one powerful package",
    description:
      "The most simplified business management software for Indian SMBs. Create GST bills, track inventory, and generate 400+ insightful reports.",
    outcomes: [
      "Instant GST-compliant invoicing with logo customization",
      "Real-time multi-godown, rack, and bin stock tracking",
      "Over 400+ business reports for 360-degree executive control",
    ],
    features: [
      "Single-user and Multi-user license options",
      "Instant E-invoicing & bulk E-way bill generation built-in",
      "Flexible purchase, sales, and credit management",
      "Lot, batch, and inventory expiry date tracking",
      "Auto-filled GST returns (3B, 1) and 2A/2B reconciliations",
      "Share invoices instantly via WhatsApp and Email integration",
    ],
    icon: Wallet,
    keywords: ["TallyPrime software price", "GST billing software", "Tally ERP India"],
  },
  "kyc-solutions": {
    slug: "kyc-solutions",
    title: "KYC Solutions - AVIHRIDSYS",
    headline: "Instant Aadhaar & PAN verification APIs for secure onboarding",
    description:
      "Secure, developer-ready API services for immediate identity checks. Prevent fraud and ensure compliance with EPF/ESI return filing.",
    outcomes: [
      "Verify Aadhaar, PAN, and link status in real-time",
      "OTP-based identity checks under regulated government frameworks",
      "Filing EPF and ESI returns seamlessly following departmental schemas",
    ],
    features: [
      "OTP-based Aadhaar eKYC validation on linked mobile number",
      "PAN verification via Income Tax / NSDL databases",
      "AI-powered OCR for extracting info from PAN card images",
      "EPF/ESI electronic return filing using Excel upload",
      "Real-time PAN-Aadhaar connection status check",
      "Centralized KYC management and auditable logging system",
    ],
    icon: FileText,
    keywords: ["KYC verification API", "Aadhaar eKYC API", "EPF return filing portal"],
  },
  hrms: {
    slug: "hrms",
    title: "HRMS Solution",
    headline: "Comprehensive People Management System — From Hire to Retire",
    description:
      "Unified HRMS dashboard hosted on-premise (AVIHR) or cloud (Pocket HRMS authorized channel partner). Automate employee lifecycles easily.",
    outcomes: [
      "Central repository for all personal, salary, and policy records",
      "Robust leave approvals, attendance syncing, and reimbursement engine",
      "Strict security controls preventing unauthorized payroll or data access",
    ],
    features: [
      "Employee onboarding, document vaults & exit checklists",
      "Leave management with multi-level manager approval hierarchies",
      "CTC Reimbursements: online claims validation & tax working integration",
      "Asset management: allocations, assignments, returns & history logs",
      "Internal ticketing helpdesk with categories and query tracking",
      "Performance appraisals: KRA/KPI settings, 360 evaluations, and appraisals",
    ],
    icon: Users,
    keywords: ["pocket HRMS partner", "on-premise HRMS software", "employee lifecycle management"],
  },
  "taxation-software": {
    slug: "taxation-software",
    title: "Taxation Software Solutions",
    headline: "Authorized Relyon Softech Partner — simplify returns and filings",
    description:
      "Proven eTDS, Income Tax, GST, and XBRL return-filing tools trusted by thousands of Tax practitioners, CAs, and bankers across India.",
    outcomes: [
      "Reliable, widely adopted billing and tax solutions for Indian CAs",
      "Effortless XBRL annual report validations as per MCA guidelines",
      "One-click returns upload to Income Tax Department web portals",
    ],
    features: [
      "Saral TDS: the leading eTDS/TCS returns filing solution in India",
      "Saral TaxOffice: complete taxation and back-office tools for CAs",
      "Saral GST: automated GST filings and in-built e-invoicing",
      "Saral XBRL: seamless financial to XBRL instance conversions",
      "Saral TDS Web: centralized TDS return tool optimized for banks",
      "Saral IncomeTax: fast tax files and direct access to assessee profiles",
    ],
    icon: FileText,
    keywords: ["Relyon Saral TDS price", "Saral GST software CA", "e-TDS return filing software"],
  },
  "school-erp": {
    slug: "school-erp",
    title: "School Management ERP",
    headline: "Complete ERP software to streamline administration & academics",
    description:
      "A comprehensive tool to manage admissions, student databases, tuition fee collections, transport routing, exams, and employee payroll.",
    outcomes: [
      "Streamlined pre-admissions, registration form issues & strength reports",
      "Automatic arrear paid/unpaid calculation and ledger audit logs",
      "House/club entries, results sheets, marks, and report card generations",
    ],
    features: [
      "Pre-Admission: registration updates and point-based selection reports",
      "Admission: student details (house, transport, warning money, certificates)",
      "Fee Management: collections, cancellations, slips, ledger & audit",
      "Transport Route & timing processes with timing list exports",
      "Attendance: employee, teacher (daily/in-out), student attendance profiles",
      "Backups, restores, circulars, remarks, user permissions & configurations",
    ],
    icon: GraduationCap,
    keywords: ["school management software", "school ERP billing transport", "admission registration database"],
  },
};

export const productList = Object.values(products);
