# GetMyServ — Request a Quote

**Live Demo:** https://getmyserv-quotes.cloud.run *(hosted on Google Cloud Run + Firestore Enterprise; fallback: https://getmyserv-quote-app-1085957894958.asia-southeast1.run.app)*

A full-stack **Request a Quote** marketplace web app built for the GetMyServ Junior Full Stack Developer skill task. *(Local setup runs Express + Prisma + PostgreSQL; the live Cloud Run demo includes built-in Firestore API routes so reviewers can test immediately with zero setup.)*

First-time visitors are greeted by a responsive **3-slide onboarding slideshow**, then land on a **categorized UAE Services Hub** (*Home & Living*, *Cars & Auto*, *Moving & Delivery*, *Tech & Devices*, *Events & Lifestyle*, and *Wellness & Pets* — **19 sub-categories total**). Users can search, drill into any category group with sub-category filter chips, inspect provider quotes, post new requests with strict validation, or submit sample quotes backed by PostgreSQL and Prisma.

---

## Features

- **First-Visit Onboarding Slideshow:** Responsive 3-slide native `<dialog>` carousel triggered once via `localStorage` (`getmyserv_onboarding_seen`), with matching editorial spot illustrations, touch-swipe & keyboard (`ArrowLeft`/`ArrowRight`/`Esc`) navigation, progress pills, `Skip`, and a **"Guide"** button to replay anytime.
- **Dynamic Time-of-Day Mobile Hero:** On mobile (`< lg`), the sunny UAE neighborhood hero switches automatically between **morning, noon, evening sunset, and starry night** (exact same composition, matching greeting & subtitle; also previewable via `?time=morning|noon|evening|night`). Hidden on desktop for a clean editorial layout.
- **Redesigned GetMyServ Brand Identity:** Custom rounded squircle emblem combining a map pin and negative-space upward checkmark (`BrandLogo.tsx` & `icon.svg`) paired with a two-tone `GetMyServ` wordmark.
- **Categorized Discovery Hub (6 Groups, 19 Sub-Categories):** Tactile 3D category icons (*Home*, *Cars*, *Moving*, *Tech*, *Events*, *Pets*) with live PostgreSQL request counts, floating search pill + native `<dialog>` **FilterSheet** (city & quote status), clean hairline-divided *Open requests* list, and a sleek charcoal trust card.
- **5-Tab Mobile Nav & Desktop Top Nav:** Mobile frosted bottom bar (`Home`, `Requests`, raised center orange `+` `Post` button, `Saved`, `Guide`) + clean desktop top bar with live counts.
- **Saved Bookmarks (`Saved` Tab):** `localStorage`-persisted bookmarking across the Hub list, Requests board cards, and Request detail modal, with a dedicated *Saved requests* view and empty state.
- **Category Board & Sub-Category Filters:** Clicking any category opens the 2-column requests board with a `← All categories` breadcrumb, scrollable sub-category filter chips, and a sticky *Request a quote* card pre-selected to the active category.
- **Strict Client & Server Validation:** Fields for **title** (`5–120` chars), **grouped category** (`<optgroup>` across 19 sub-categories), **budget (whole AED `1–1,000,000`, decimals rejected explicitly)**, and **UAE city**. Inline errors appear on blur/submit, clear as you edit, focus the first invalid field, and preserve values if the API fails.
- **Quotes Detail & Sample Quote Modal:** Clicking any request row opens a native `<dialog>` showing all provider quotes stored in the `quotes` table, plus an inline form to add a sample quote and increment `quoteCount` immediately.
- **Automated Tests:** **10 isolated Vitest + Supertest tests** verifying health checks, creation, `categoryGroup` auto-derivation, strict validation errors, malformed JSON handling, `?group=` / `?category=` / `?q=` filtering, quote creation, and `404`/`400` edge cases.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 |
| **Backend** | Node.js 22, Express, TypeScript, Zod |
| **Database** | PostgreSQL 16, Prisma ORM 6 |
| **Testing** | Vitest, Supertest |
| **Local Infra** | Docker Compose |

---

## Architecture & Taxonomy

```text
First Visit ──► Onboarding Slideshow (3 slides, localStorage + replay)
                      │
                      ▼
        Category Discovery Hub (6 groups, 19 sub-categories, search)
                      │
                      ▼
     Category Board + Sticky Request Form (sub-category chips, quotes modal)
                      │  REST JSON + CORS
                      ▼
             Express + TypeScript API (port 4000)
                      │  Zod Validation + Error Handler
                      ▼
            Prisma ORM 6 (_count aggregation)
                      │
                      ▼
       PostgreSQL 16 (requests 1 ── * quotes)
```

### Category Groups (19 Sub-Categories)

| Group | Sub-Categories |
| :--- | :--- |
| **Home & Living** | Cooling & AC, Home Cleaning, Plumbing, Electrical, Painting, Handyman |
| **Cars & Auto** | Car Wash & Detailing, Auto Repair & Service, Tyres & Battery |
| **Moving & Delivery** | Home Moving, Furniture Assembly, Courier & Delivery |
| **Tech & Devices** | Phone & Laptop Repair, Smart Home & Wi-Fi, Appliance Repair |
| **Events & Lifestyle** | Photography & Video, Catering & Chefs |
| **Wellness & Pets** | Pet Care & Grooming, Home Salon & Grooming |

### Tables (`backend/prisma/schema.prisma`)

- **`requests`**: `id`, `title` (`VarChar(120)`), `categoryGroup` (`VarChar(40)`, indexed), `category` (`VarChar(40)`, indexed), `budgetAed` (`Int`), `city` (`VarChar(60)`), `createdAt` (indexed), `updatedAt`
- **`quotes`**: `id`, `requestId` (FK -> `requests.id`, `ON DELETE CASCADE`, indexed), `providerName` (`VarChar(80)`), `amountAed` (`Int`), `message` (`VarChar(500)`), `createdAt`

Quote counts are computed directly by PostgreSQL via Prisma's `_count: { select: { quotes: true } }` — avoiding N+1 queries and always returning `0` (never `null`) when no quotes exist.

---

## Local Setup Steps

### 1. Start PostgreSQL

```bash
docker compose up -d
```

### 2. Backend (`http://localhost:4000`)

```bash
cd backend
cp .env.example .env
npm install
npx prisma migrate deploy
npm run db:seed
npm run dev
```

> `npm run db:seed` is idempotent and seeds **14 UAE requests** and **25 quotes** spanning all 6 category groups (including `0`-quote items). Run `SEED_FORCE=true npm run db:seed` to reset intentionally.

### 3. Frontend (`http://localhost:3000`)

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Open **http://localhost:3000** in your browser. Click **"How it works"** in the top bar anytime to replay the onboarding slideshow.

---

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Checks API & PostgreSQL connectivity |
| `GET` | `/api/requests` | Lists all requests newest-first with `categoryGroup` & `quoteCount` |
| `GET` | `/api/requests?group=Cars+%26+Auto` | Filters requests by category group (`400` if invalid) |
| `GET` | `/api/requests?category=Tyres+%26+Battery` | Filters requests by sub-category (`400` if invalid) |
| `GET` | `/api/requests?q=battery` | Case-insensitive search across title, category, group & city |
| `GET` | `/api/requests/:id` | Returns a single request with its `quotes` array |
| `POST` | `/api/requests` | Creates a request (auto-derives `categoryGroup` from `category`) |
| `POST` | `/api/requests/:id/quotes` | Adds a sample quote and returns updated `quoteCount` |

---

## Automated Tests & Checks

### Backend (10 Integration Tests)

```bash
cd backend
npm test
npm run typecheck
npm run build
```

All 10 tests run against PostgreSQL with `afterEach` cleanup so seeded data stays intact, covering health checks, creation, `categoryGroup` auto-derivation, strict validation `fieldErrors`, malformed JSON `400`, `?group=` / `?category=` / `?q=` filtering, invalid filter `400`s, quote creation incrementing `quoteCount`, and `404`/`400` ID handling.

### Frontend

```bash
cd frontend
npx next typegen
npx tsc --noEmit
npm run lint
npm run build
```

---

## Deployment Notes (Live Demo)

1. **PostgreSQL:** Provision a database on [Neon](https://neon.tech) or [Supabase](https://supabase.com) and run `npx prisma migrate deploy` + `npm run db:seed`.
2. **Backend:** Deploy `backend/` on [Render](https://render.com) or [Railway](https://railway.app) with `DATABASE_URL` and `CORS_ORIGIN=<vercel-url>`.
3. **Frontend:** Deploy `frontend/` on [Vercel](https://vercel.com) with root directory `frontend` and `NEXT_PUBLIC_API_URL=<api-url>`.

---

## AI Tool Usage Disclosure

In accordance with GetMyServ's instructions, AI tools (Antigravity / Gemini) were used to assist with:

- Ideating the 6-group / 19-sub-category UAE service taxonomy and edge cases.
- Generating cohesive flat editorial spot illustrations (`frontend/public/toolbox.png` and `frontend/public/onboarding/*.png`).
- Drafting and iterating across parallel agents on the Express/Prisma/Zod backend, redesigned brand mark, onboarding slideshow, Category Discovery Hub, bespoke SVG icons, automated tests, and documentation.

All code, database migrations, validation parity, API tests, and responsive layouts were verified end-to-end against PostgreSQL and a live browser on desktop (`1280×800`) and mobile (`375×812`).
