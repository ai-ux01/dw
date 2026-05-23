# AVISOFT Brand Assets

Enterprise SaaS logo system for HRMS, payroll, compliance, and identity infrastructure.

## Concept

**Combination mark:** Geometric shield (trust, compliance, access control) enclosing an abstract **“A”** (AVISOFT) with an emerald **biometric scan line** and verification node (identity / KYC).

## Palette

| Token | Hex | Usage |
|-------|-----|--------|
| Navy | `#0F172A` | Primary stroke, wordmark (light mode) |
| Electric Blue | `#2563EB` | Letterform fill, shield accent |
| Emerald | `#10B981` | Scan line, verified state |
| White | `#F8FAFC` | Dark-mode wordmark / mark inner |

## Files

| File | Use |
|------|-----|
| `logo-horizontal-light.svg` | Header, marketing (light backgrounds) |
| `logo-horizontal-dark.svg` | Header, marketing (dark backgrounds) |
| `logo-mark.svg` | Icon-only, light UI |
| `logo-mark-dark.svg` | Icon-only, dark UI |
| `favicon.svg` | Browser tab (32×32 optimized) |

## Usage

- **Minimum clear space:** ½× mark height on all sides
- **Minimum width (horizontal):** 120px digital / 25mm print
- **Minimum icon:** 24px favicon, 28px app chrome
- Do not apply gradients, drop shadows, or stretch non-uniformly

## React

```tsx
import { Logo, LogoMark } from "@/components/brand/logo";

<Logo variant="horizontal" size="md" />
<Logo variant="icon" size="sm" />
<LogoMark theme="dark" />
```
