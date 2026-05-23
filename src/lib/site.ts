export const site = {
  name: "AVISOFT",
  legalName: "AVI HR Software Pvt. Ltd.",
  tagline: "AI-first Workforce, Payroll & Compliance Infrastructure",
  url: "https://avi.hr",
  email: "hello@avi.hr",
  salesEmail: "sales@avi.hr",
} as const;

export type ProductSlug =
  | "ai-payroll"
  | "hrms"
  | "kyc-apis"
  | "attendance"
  | "access-control"
  | "compliance"
  | "analytics";
