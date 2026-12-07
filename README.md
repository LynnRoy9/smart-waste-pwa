# EcoWatch — Smart Waste Management PWA

A Next.js Progressive Web App for reporting, tracking, and managing urban waste issues. Built with a green/orange design system inspired by the EcoWatch Stitch concept.

## Features

- **Citizen reporting**: submit waste reports with photo, GPS/location, category, and AI-style classification hint.
- **Report tracking**: view report status (Pending / In Progress / Resolved), timeline, and crew replies.
- **Operator console**: live map view, complaints queue, dispatch/resolve actions.
- **Notifications**: operator inbox for urgent reports, replies, and cleanup confirmations.
- **Admin dashboard**: city overview, citizen counts, open complaints, and resolution metrics.
- **PWA support**: web manifest + service worker for installability and basic offline caching.

## Tech stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4 (with custom CSS)
- No backend required for demo (sample data in `src/lib/data.ts`)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Project structure

- `src/app/` — routes (home, report, updates, report details, operator, notifications, admin)
- `src/components/` — app shell and service worker registration
- `src/lib/data.ts` — sample reports/notifications/cities
- `public/manifest.json` + `public/sw.js` — PWA assets

## Notes

This is a front-end demo PWA. To make it production-ready, connect it to an API/database for reports, authentication (citizen/operator/admin roles), real file uploads, and push notifications.
