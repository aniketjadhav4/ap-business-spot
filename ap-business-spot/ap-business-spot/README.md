# AP Business Spot website

Marketing site for AP Business Spot. Built with Next.js (App Router), TypeScript and Tailwind CSS.

## Run it

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## How inquiries work

There is no form and no pricing. Every service has **Inquire on WhatsApp** and **Inquire by Email** buttons that open WhatsApp or the visitor's email app with a message pre-filled for that service. Nothing needs a server or webhook.

## Your details

Set in `src/config/site.ts` (or override with `.env.local`, see `.env.example`):

- Agency name: AP Business Spot
- Email: apbusinessspot@gmail.com
- WhatsApp: +91 97669 95624
- `NEXT_PUBLIC_SITE_URL`: set to your real domain before launch (used for SEO, sitemap and share previews)

## Where to edit things

- `src/content/services.ts`: the services and what each includes
- `src/content/*.ts`: all other copy (solutions, process, FAQ, about, projects)
- `src/content/projects.ts`: placeholder projects. Replace with real work when you have it
- `src/lib/inquiry.ts`: the pre-filled WhatsApp and email messages
- `src/app/globals.css`: colors, fonts, animation

## Structure

```
src/app          routes, metadata, sitemap, robots, OG image
src/components   ui/, layout/, sections/ (homepage blocks), services/, work/, contact/
src/content      typed content, separate from components
src/config       site-wide configuration
src/lib          SEO and inquiry helpers
```
