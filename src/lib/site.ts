export const site = {
  name: "AVI HR Software",
  legalName: "AVI HR Software Pvt. Ltd.",
  tagline: "Enterprise HRMS, Payroll, Biometric Attendance & Compliance Solutions",
  url: "https://avihrsoftware.com",
  email: "info@avihrsoftware.com",
  salesEmail: "sales@avihrsoftware.com",
} as const;

export type ProductSlug =
  | "biometric-attendance"
  | "tally-prime"
  | "kyc-solutions"
  | "hrms"
  | "taxation-software"
  | "school-erp";

export type ServiceSlug =
  | "payroll-outsourcing"
  | "epf-resolution"
  | "development-it"
  | "accounts-tax";
