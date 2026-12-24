# CAMVORY AI

CAMVORY AI is a React single-page website built with Vite, TypeScript, React Router, and Tailwind CSS.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```sh
npm install
npm run dev
```

Vite prints the local URL after the development server starts. Use `npm run build` to create the production site in `dist/`, and `npm run preview` to serve that build locally.

## Routes

- `/` - Marketing home page
- `/insights/footfall-counting-guide` - Footfall counting guide
- `/insights/ai-footfall-accuracy` - Counting accuracy guide
- `/case-studies/store-journey` - Store journey example
- `/case-studies/public-space-flow` - Public-space flow example

Deployments must serve `index.html` as the fallback for these client-side routes.

## Backend (Express + SQLite)

The `server/` folder is a small API that backs the site's dynamic parts. It needs Node 22.5+ (it uses the built-in `node:sqlite`).

```sh
cp .env.example .env      # then set ADMIN_TOKEN to 24+ random characters (never commit .env)
npm run dev:server        # API on http://localhost:3001 (auto-restarts)
npm run dev               # site on Vite; /api is proxied to the API
npm start                 # production: builds the site, then serves site + API from one process
npm run typecheck:server
```

| Endpoint | Purpose |
| --- | --- |
| `GET /api/health` | Liveness and enquiry count |
| `POST /api/enquiries` | Contact form. Validated with the same zod schema as the form, rate-limited (5 per 10 min per IP), honeypot field `website` |
| `POST /api/events` | Cookie-free, IP-free analytics (`page_view`, `cta_click`, `pdf_open`, `enquiry_started`) |
| `GET /api/solutions`, `/api/solutions/:group/:slug` | Use-case, role and industry page content |
| `GET /api/research`, `/api/research/:slug`, `/api/research/:slug/pdf` | Research papers (filter with `?topic=` and `?q=`) and their PDFs |
| `GET /api/dashboard/snapshot?store=`, `/api/dashboard/stream?store=` | Sample dashboard feed (JSON, or server-sent events every 2 s). Always flagged `sample: true` |
| `GET /api/admin/enquiries`, `PATCH/DELETE /api/admin/enquiries/:id`, `GET /api/admin/enquiries/export.csv`, `GET /api/admin/stats` | Admin only, `Authorization: Bearer <ADMIN_TOKEN>`. Disabled until `ADMIN_TOKEN` is set |

Notes:
- Enquiries are stored in `data/camvory.sqlite` (git-ignored). Back this file up and decide a retention period before collecting real enquiries.
- The site still works if the API is down: the enquiry form falls back to preparing a WhatsApp message.
- Dashboard numbers are sample data, not real camera data.
