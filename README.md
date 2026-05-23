# AVISOFT Platform — Marketing Website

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
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Deploy (GitHub Pages)

Pushes to `main` run `.github/workflows/nextjs.yml` with static export (`output: "export"`).

## Structure

```
src/
├── app/              # Routes, SEO (sitemap, robots)
├── components/
│   ├── brand/        # Logo system
│   ├── layout/       # Header, Footer
│   ├── motion/       # FadeIn, counters
│   ├── sections/     # Homepage sections
│   └── ui/           # Design system primitives
├── lib/              # utils, products, site config
└── providers/        # Theme
```

## SEO pages

- `/resources/payroll` — Payroll software India
- `/resources/compliance` — Compliance automation
- `/resources/hr` — HRMS guides
- `/enterprise` — Enterprise landing
- `/demo` · `/trial` — Conversion flows
