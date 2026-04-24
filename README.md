# ShieldPro Waterproofing - Chennai Lead Generation Website

Production-ready Next.js + Tailwind CSS website designed for waterproofing lead generation in Chennai.

## Features

- Conversion-focused pages: Home, About, Services, Gallery, Testimonials, Contact
- WhatsApp floating CTA and click-to-call buttons
- Enquiry form with validation and API lead capture
- SEO setup with metadata, sitemap, robots, and LocalBusiness schema
- Google Maps embed for Chennai
- FAQ section and testimonial carousel
- Vercel-ready setup

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm run start
```

## Deploy on Vercel

1. Push this repo to GitHub.
2. Import the repo in Vercel.
3. Deploy with default Next.js settings.

## Replace business details

- **Business name / phone / WhatsApp / email / location:** `lib/constants.ts`
- **Domain for SEO metadata, sitemap, robots:** `app/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`

## Replace images

Current gallery and slider images use placeholder Unsplash URLs.
- Update images in: `components/BeforeAfterSlider.tsx`, `components/GalleryGrid.tsx`
- For local image assets, place files inside `public/images/`

## Lead storage notes

Leads are written to `data/leads.json` via API route (`app/api/leads/route.ts`).
For production at scale, connect this endpoint to a CRM, email service, or database.
