# XXXX Coal Supply Website

Standard Next.js website prepared for deployment on Vercel.

## Requirements

- Node.js 20.9 or later
- npm

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Validate before deployment

```bash
npm run check
```

This runs ESLint, TypeScript validation and a production Next.js build.

## Deploy to Vercel

1. Upload this folder to a GitHub repository.
2. In Vercel, select **Add New > Project**.
3. Import the GitHub repository.
4. Keep the detected framework as **Next.js**.
5. Keep the project root as the repository root.
6. Deploy. No environment variables are required for the current website.

Vercel should use these defaults automatically:

- Install command: `npm install`
- Build command: `npm run build`
- Output: Next.js default

## Main editable files

- `app/page.tsx` — homepage
- `app/[slug]/page.tsx` — menu pages
- `app/globals.css` — website styling
- `app/components/SiteChrome.tsx` — shared navigation and footer
- `public/coal-hero-banner.png` — homepage banner

## Before going live

Replace all content inside square brackets with the final company information, including the address, phone number, email address, coal specifications and team details. The demonstration quote form currently shows an on-screen confirmation; connect it to an email or form service before collecting live enquiries.
