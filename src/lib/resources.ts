export interface ResourceArticle {
  slug: string;
  title: string;
  description: string;
  keywords: string[];
  readTime: string;
  category: string;
  excerpt: string;
  sections: { heading: string; body: string }[];
}

export const resources: Record<string, ResourceArticle> = {
  payroll: {
    slug: "payroll",
    title: "Payroll Software India — Complete Guide",
    description:
      "Everything enterprises need to know about AI payroll automation, statutory compliance, and choosing payroll software in India.",
    keywords: ["payroll software India", "AI payroll platform", "payroll automation"],
    readTime: "12 min read",
    category: "Payroll",
    excerpt:
      "Indian payroll is uniquely complex — multi-state professional tax, PF, ESI, TDS, and labour law registers demand automation, not spreadsheets.",
    sections: [
      {
        heading: "Why traditional payroll breaks at scale",
        body: "Manual payroll across locations creates reconciliation errors, delayed filings, and audit risk. Modern teams need a single system that calculates, validates, and files — automatically.",
      },
      {
        heading: "What AI payroll actually does",
        body: "AI payroll doesn't replace your HR team — it eliminates repetitive work. Anomaly detection catches variances before disbursement. Compliance engines map every statutory rule to your employee data in real time.",
      },
      {
        heading: "Choosing payroll software in India",
        body: "Look for multi-entity support, statutory auto-filing, bank integrations, and APIs. AVISOFT combines payroll, HRMS, and compliance in one platform so data never silos.",
      },
    ],
  },
  compliance: {
    slug: "compliance",
    title: "Compliance Automation for Indian Enterprises",
    description:
      "How to automate PF, ESI, TDS, and labour law compliance — and stay audit-ready year-round.",
    keywords: ["compliance automation", "statutory compliance India", "PF ESI filing"],
    readTime: "10 min read",
    category: "Compliance",
    excerpt:
      "Statutory compliance isn't a quarterly project — it's a continuous obligation. Automation turns compliance from a risk into a competitive advantage.",
    sections: [
      {
        heading: "The cost of manual compliance",
        body: "Missed deadlines trigger penalties, interest, and reputational damage. Manual registers across departments create inconsistencies that auditors love to find.",
      },
      {
        heading: "Building a compliance operating system",
        body: "Centralize employee data, payroll outputs, and filing history. Automate generation of challans, returns, and registers. Use AI to flag gaps before they become findings.",
      },
      {
        heading: "AVISOFT compliance automation",
        body: "Our compliance engine covers PF, ESI, PT, TDS, and labour registers — with a real-time calendar, proactive alerts, and audit trails for every action.",
      },
    ],
  },
  hr: {
    slug: "hr",
    title: "Modern HRMS — Workforce Playbook",
    description:
      "Best practices for HRMS selection, digital onboarding, and workforce analytics for growing companies.",
    keywords: ["HRMS software", "workforce automation", "enterprise HR platform"],
    readTime: "8 min read",
    category: "HR",
    excerpt:
      "Your HRMS is the system of record for your most valuable asset — people. Choose infrastructure, not another spreadsheet with a UI.",
    sections: [
      {
        heading: "HRMS vs. point solutions",
        body: "Point solutions create data silos. An integrated HRMS connected to payroll, attendance, and compliance eliminates re-entry and errors.",
      },
      {
        heading: "Onboarding that scales",
        body: "Digital onboarding with KYC verification, document collection, and role-based workflows cuts time-to-productivity and improves employee experience.",
      },
      {
        heading: "From HR admin to strategic HR",
        body: "When operations run on autopilot, HR leaders focus on culture, retention, and workforce planning — backed by predictive analytics.",
      },
    ],
  },
};
