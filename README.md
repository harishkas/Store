# Waterproofing Company Website (Chennai) — Next.js + Tailwind

Production-ready lead-generation website focused on calls, WhatsApp enquiries, and form submissions.

## Pages Included

- Home (conversion-focused)
- About
- Services
- Gallery
- Testimonials
- Contact

## Features Included

- Sticky responsive header + mobile menu
- Hero with strong CTA: Call + WhatsApp
- Service cards + detailed service sections
- Before/After comparison slider
- Why choose us + 3-step process
- Testimonials carousel + dedicated testimonials page
- Gallery with category filters + lightbox
- FAQ section
- Google Maps embed (Chennai)
- Floating WhatsApp and call buttons
- Enquiry form with client-side validation
- API route (`POST /api/lead`) with server-side validation
- SEO metadata, LocalBusiness schema, sitemap.xml, robots.txt

## Run Locally

```bash
npm install
npm run dev
```

Open: `http://localhost:3000`

## Deploy on Vercel

1. Push this project to GitHub.
2. Import the repository into Vercel.
3. Deploy with defaults (`npm run build`).

## Replace for Real Business Use

### 1) Business Name / Phone / WhatsApp / Location
- Edit: `app/components/data.js`

### 2) Site Base URL (for SEO)
- Edit: `app/layout.js`, `app/sitemap.js`, `app/robots.js`

### 3) Images
- Replace placeholders in `public/images/*`
- Gallery and before/after components are already wired to these files

## Lead Storage Note

Current API writes leads to `/tmp/waterproofing-leads.json` (good for local/testing).
For production persistence, replace with a DB (e.g., Supabase, PostgreSQL, Airtable, Google Sheets API, etc.).
