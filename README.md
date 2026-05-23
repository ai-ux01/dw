# AVI Platform — Marketing Website

AI-first workforce, payroll & compliance infrastructure for **AVI HR Software Pvt. Ltd.**

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Shadcn-style UI (Radix + CVA)
- Lucide icons
- next-themes (dark/light)

## Getting started

```bash
cd avi-platform
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Structure

```
src/
├── app/              # Routes, SEO (sitemap, robots)
├── components/
│   ├── layout/       # Header, Footer
│   ├── motion/       # FadeIn, counters
│   ├── sections/     # Homepage sections
│   └── ui/           # Design system primitives
├── lib/              # utils
└── providers/        # Theme
```

## SEO pages

- `/resources/payroll` — Payroll software India
- `/resources/compliance` — Compliance automation
- `/resources/hr` — HRMS guides
- `/enterprise` — Enterprise landing

## Customize

- Update `metadataBase` in `src/app/layout.tsx` with your production domain
- Replace trust logos and case studies with real client data
- Connect CTA links to your demo booking / trial signup flow
