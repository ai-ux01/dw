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
    title: "Enterprise Payroll & Compliance in India — Complete Guide",
    description:
      "Everything enterprises need to know about salary processing, statutory compliance, and choosing payroll software in India.",
    keywords: ["payroll software India", "AVI payroll platform", "payroll automation"],
    readTime: "12 min read",
    category: "Payroll",
    excerpt:
      "Indian payroll is uniquely complex — multi-state professional tax, PF, ESI, TDS, and labour law registers demand robust expertise and automation, not basic spreadsheets.",
    sections: [
      {
        heading: "Why traditional payroll breaks at scale",
        body: "Manual payroll across multiple locations creates reconciliation errors, delayed statutory filings, and high audit risks. Modern teams need a single centralized system that calculates, validates, and manages compliance effortlessly.",
      },
      {
        heading: "Statutory Compliance Integration",
        body: "Outsourcing payroll shouldn't mean losing control. AVI HR Software integrates monthly salaries, PF, ESI, Professional Tax, and Labour Welfare Fund computations seamlessly, ensuring 100% legislative compliance.",
      },
      {
        heading: "Choosing the Right Model for India",
        body: "Look for comprehensive partner support, tax auto-filings, and bank integrations. AVI HR Software combines rugged in-house platforms (AVIHR) with white-glove payroll outsourcing services to deliver unmatched flexibility.",
      },
    ],
  },
  compliance: {
    slug: "compliance",
    title: "Statutory Compliance & Return Filings for Businesses",
    description:
      "How to manage EPF, ESI, TDS, and labour law compliance — and stay audit-ready year-round.",
    keywords: ["compliance automation", "statutory compliance India", "PF ESI filing"],
    readTime: "10 min read",
    category: "Compliance",
    excerpt:
      "Statutory compliance isn't a quarterly project — it's a continuous obligation. Structured management turns compliance from a risk into a clear business advantage.",
    sections: [
      {
        heading: "The cost of manual statutory mistakes",
        body: "Missed deadlines trigger major interest, penalties, and reputational damage. Manual registers across departments create discrepancies that auditors love to flag. Professional return filing services guarantee peace of mind.",
      },
      {
        heading: "Building a compliance operating system",
        body: "Centralize employee KYC verification (Aadhaar/PAN APIs), payroll inputs, and statutory filing records. Automate electronic submission preparations following precise governmental schemas.",
      },
      {
        heading: "Complete Taxation Integration",
        body: "Leverage reliable partners for Saral TDS, Saral GST, and Income Tax filing. Comprehensive reconciliation is vital to eliminate mismatches before uploading returns to governmental databases.",
      },
    ],
  },
  hr: {
    slug: "hr",
    title: "Modern HRMS Playbook — From Hire to Retire",
    description:
      "Best practices for HRMS selection, digital onboarding, and workforce management for growing companies.",
    keywords: ["HRMS software", "workforce automation", "enterprise HR platform"],
    readTime: "8 min read",
    category: "HR",
    excerpt:
      "Your HRMS is the system of record for your most valuable asset — people. It should be a robust, enterprise-class platform, not another spreadsheet with a UI.",
    sections: [
      {
        heading: "Centralized employee repository",
        body: "Modern HRMS platforms like AVIHR provide a single source of truth for personal data, salary cards, documents, and exit checklists, eliminating redundant data entry.",
      },
      {
        heading: "Streamlined pre-admissions & admissions",
        body: "For specialized sectors like education, managing school admissions, fee ledgers, transport routes, and student databases under one ERP ensures consistent administration and audit-readiness.",
      },
      {
        heading: "On-Premise vs. Cloud HRMS",
        body: "Whether you need strict security via browser-based on-premise installations (AVIHR integrated on IIS) or flexible subscription cloud apps (Pocket HRMS), matching organizational policies is key to adoption.",
      },
    ],
  },
  "cosec-device-api": {
    slug: "cosec-device-api",
    title: "MATRIX COSEC DEVICE API — Technical Integration Guide",
    description:
      "A complete guide to accessing, monitoring, and managing Matrix COSEC biometric devices directly using HTTP APIs.",
    keywords: ["Matrix COSEC device API", "biometric API integration", "COSEC device HTTP requests"],
    readTime: "15 min read",
    category: "Technical Guide",
    excerpt:
      "Device API enables clients to access and monitor COSEC devices directly, without installing COSEC Monitor or COSEC Server. Send HTTP requests directly, execute configurations, and receive immediate responses.",
    sections: [
      {
        heading: "Understanding Matrix COSEC Device API",
        body: "Using this API, third-party software can send direct HTTP GET/POST requests to the COSEC device. The biometric device executes the commands locally and returns structured XML or JSON responses. This completely bypasses the need for middle servers, making integrations extremely fast.",
      },
      {
        heading: "User Configuration & Face Enrollment",
        body: "Set details like names, active states, and facial recognition flags directly via URL endpoints: \n\n" +
          "• Set User Details (Name: Himanshu1, User ID: 3041, Enable Facial Recognition):\n" +
          "`http://192.168.1.11/device.cgi/users?action=set&user-id=3041&ref-user-id=3041&name=Himanshu1&user-active=1&enable-fr=1` \n\n" +
          "• Enroll User Face Credentials:\n" +
          "`http://192.168.1.11/device.cgi/enrolluser?action=enroll&type=7&user-id=3041` \n\n" +
          "Note on Enrollment Types: (1) Read Only Card, (2) Smart Card, (3) Biometric, (4) Biometric Then Card, (5) Mobile Device, (6) Face, (7) Duress Finger.",
      },
      {
        heading: "Managing Credentials & Card Operations",
        body: "Retrieve, assign, and delete cards across devices with pure HTTP commands:\n\n" +
          "• Get Card Number from Device (User 3034):\n" +
          "`http://192.168.1.11/device.cgi/credential?action=get&type=2&user-id=3034` \n\n" +
          "• Set Card Number to Another Device (User 3034, Card: 856475433):\n" +
          "`http://192.168.1.12/device.cgi/users?action=set&user-id=3034&card1=856475433` \n\n" +
          "• Delete Credential (Type 2, User 3034):\n" +
          "`http://192.168.1.11/device.cgi/credential?action=delete&type=2&user-id=3034`",
      },
      {
        heading: "Advanced User Configuration & Validity Periods",
        body: "Initialize user details including a security PIN and validity dates:\n\n" +
          "`http://10.0.44.30/device.cgi/users?action=set&user-id=3041&ref-user-id=3041&name=Himanshu1&user-active=1&user-pin=5431&validity-enable=1&validity-date-dd=28&validity-date-mm=12&validity-date-yyyy=2022` \n\n" +
          "To completely remove a user:\n" +
          "`http://10.0.44.30/device.cgi/users?action=delete&user-id=3041`",
      },
      {
        heading: "Retrieving Events & Logs from Devices",
        body: "Retrieve historical logs and device check-ins in structured XML format:\n\n" +
          "• Get events from main device:\n" +
          "`http://192.168.50.12/device.cgi/events?action=getevent&roll-over-count=0&seq-number=1&no-of-events=100&format=xml` \n\n" +
          "• Get events from another device with high roll-over:\n" +
          "`http://192.168.50.13/device.cgi/events?action=getevent&roll-over-count=1&seq-number=1&no-of-events=100&format=xml` \n\n" +
          "These real-time pushes enable automatic synchronization with local attendance sheets.",
      },
    ],
  },
};
