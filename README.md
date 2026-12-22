# True Star Dry Cleaners — Website

Specialist dry-cleaning and fabric-care website built with **Next.js 15 (App Router)**, **React 19**, **TypeScript (strict)**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide Icons**.

Self-hosted variable fonts (`Manrope` + `Inter`) via `next/font/local` and optimized local WebP imagery keep builds deterministic, fast, and independent of external font CDNs.

## Verified Local Setup

```bash
npm install
npm run dev       # Local dev server (http://localhost:3000)
npm run typecheck # TypeScript strict check
npm run lint      # ESLint check
npm run build     # Production static + server build
npm run start     # Serve production build
```

## Where to Edit Business Details (No Component Rewrites Needed)

| What you want to update | File to edit |
| :--- | :--- |
| Business name, tagline, address, brand promises, logo, socials | `src/config/site.ts` |
| Phone numbers, email, **WhatsApp enable flag & number**, Maps/GBP link, **working hours**, coordinates | `src/config/contact.ts` |
| Navigation & footer links | `src/config/navigation.ts` |
| Confirmation flags (pickup/delivery, intake protocol, turnaround, liability cap, SLA targets, pricing approval) | `src/config/operations.ts` |
| Verified Google Reviews & rating (leave empty until real GBP reviews are supplied) | `src/config/reviews.ts` |
| Canonical URL & optional GA4 / Search Console env refs | `src/config/seo.ts` |
| Services copy, FAQs, SEO metadata & images | `src/content/services.ts` |
| **Itemized Pricing Matrix** (`minPriceInr` / `maxPriceInr` — currently `null`) | `src/content/pricing.ts` |
| South Delhi service areas (`published: false` expansion rows stay hidden) | `src/content/areas.ts` |
| Categorized FAQs | `src/content/faq.ts` |
| 6-step process timeline | `src/content/process.ts` |
| Compensation & Liability Policy / Complaints SLA copy | `src/content/policies.ts` |
| Fabric-care educational guides | `src/content/blog.ts` |

## Optional Environment Variables

Copy `.env.example` to `.env.local` if you want automated email delivery or analytics:

- `RESEND_API_KEY` + `ENQUIRY_FROM_EMAIL` + `ENQUIRY_TO_EMAIL` — enables automated server-side email dispatch from `POST /api/enquiry`. When omitted, forms use an honest email-draft (`mailto:`) and direct-call fallback.
- `NEXT_PUBLIC_GA_MEASUREMENT_ID` — loads GA4 only when set.
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — emits Search Console verification meta when set.
- `NEXT_PUBLIC_SITE_URL` — canonical origin (defaults to `https://www.truestardrycleaners.com`).

## Replacing Placeholder Editorial Photography

Current images under `public/images/` are cohesive editorial visuals generated specifically for True Star Dry Cleaners. Swap them with authentic store, garment-finishing, and item photography whenever ready—keeping the same filenames (or updating `src/content/services.ts` and `src/content/blog.ts`).
