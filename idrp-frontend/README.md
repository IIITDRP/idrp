# IDRP Frontend

Vue 3 + TypeScript + Vite frontend for the IIIT Dharwad Research Park (IDRP) website — public site and admin panel.

## Tech stack

- Vue 3 (`<script setup>`) + Vue Router + Pinia
- TypeScript, Vite 7, Tailwind CSS 4
- vue-tsc for type-checking, Prettier for formatting

## Setup

```bash
npm install
cp .env.example .env   # then fill in values, see below
npm run dev
```

Requires Node `^20.19.0 || >=22.12.0` (see `engines` in `package.json`).

## Environment variables

Copy `.env.example` to `.env` and set:

| Variable | Purpose | Default if unset |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Base URL of `idrp-backend` (no trailing slash). Leave **empty** in production: nginx serves the site and proxies `/api` and `/uploads` on the same domain. | `http://localhost:8080` |
| `VITE_CONTENT_SOURCE` | `api`: pages show the bundled static data instantly, then live data from the backend. `static`: never call the API. | `api` |
| `VITE_SITE_URL` | Public site origin, used for canonical URLs, OpenGraph tags and `sitemap.xml`. | `https://www.idrp.in` |
| `VITE_WEB3FORMS_ACCESS_KEY` | [Web3Forms](https://web3forms.com) key, used **only** as a fallback when the backend cannot accept a form submission. | — (fallback disabled) |
| `VITE_CLARITY_PROJECT_ID` | Microsoft Clarity project id. Clarity loads only after the visitor allows analytics in the consent banner. | — |

In production these come from `/etc/idrp/frontend.env` on the VPS, read by `deploy/deploy.sh` at build time.

All env vars must be prefixed with `VITE_` to be exposed to the client (Vite convention).

## Build commands

```bash
npm run dev          # start dev server
npm run type-check   # vue-tsc --build (no-emit type checking)
npm run build        # sitemap + type-check + production build (dist/)
npm run preview      # preview the production build locally
npm run export-seed  # regenerate ../idrp-backend/src/main/resources/seed/*.json from src/data
npm run format       # prettier --write src/
```

`npm run build` runs `type-check` and `build-only` in parallel; both must pass for the build to succeed.
CI also fails if the backend seed JSON is out of date, so run `npm run export-seed` and commit the
result whenever you change anything in `src/data`.

## Project structure

- `src/views` — route-level pages (public + `Admin*View.vue`)
- `src/components` — page sections, grouped by feature area (e.g. `startups/`, `mentors/`, `admin/`)
- `src/data` — bundled content snapshot (bios, program copy, startup portfolio, etc.), shown instantly and used as the fallback when the API is down; also the source of the backend seed JSON
- `src/services` — API clients. `*AdminService.ts` files call JWT-protected admin endpoints; `contentService.ts` loads public content; `inquiryService.ts` submits public forms
- `src/types` — shared TypeScript types, mirrored where possible against backend request/response DTOs
- `src/router` — route table, including the admin auth guard

## Admin workflow

- Admin login: `/admin/login` → `POST /api/auth/login`. On success the access token, refresh token, and admin user are stored in `localStorage` (see `src/services/authService.ts`).
- Route guard (`src/router/index.ts`): any `/admin/*` route other than `/admin/login` redirects to the login page if there's no stored access token; visiting `/admin/login` while already authenticated redirects to `/admin/dashboard`.
- `src/services/authService.ts` exports `adminFetch<T>()`, a shared fetch wrapper used by every admin service. It attaches the `Authorization: Bearer <token>` header, unwraps the backend's `ApiResponse<T>` envelope, and on a `401` response clears the stored session and redirects to `/admin/login` — so an expired/invalid token always bounces the admin back to login instead of leaving them on a broken page.
- Logout (`logoutAdmin()`) calls `POST /api/auth/logout` with the refresh token (best-effort) and always clears local session state.
- Admin CRUD pages live at `/admin/{events,startups,programs,resources,partners,mentors,team-members,board-members,impact-numbers}`, all wrapped in `AdminLayout.vue` (sidebar nav + logout). Each page follows the same pattern: load list on mount, inline create/edit form, delete with a confirm dialog, and loading/error/empty states.
- `/admin/inquiries` is the inbox for every public form submission (contact, partnership, programme and startup applications, and so on), with status and notes per inquiry.
- File/image uploads (mentor & team/board member photos, partner & startup logos, resource covers/PDFs, program brochures, event cover/gallery images) go through `src/services/fileUploadService.ts` (`POST /api/files/upload`) via the reusable `src/components/admin/AdminFileUploadField.vue` component, which also accepts a manual URL/path as a fallback to actually uploading a file.

## Backend integration notes

- **Public content** (`src/services/contentService.ts`): each public page renders its `src/data/*.ts` snapshot immediately, then swaps in live data from the backend (`useRemoteContent`). If the API is unreachable or errors, the snapshot stays on screen. Wired this way: Startups, Events, Mentors, Partners, Team, Investment Committee, Newsletters and impact stats. Set `VITE_CONTENT_SOURCE=static` to build a site that never calls the API.
- **Public forms** (`src/services/inquiryService.ts`): every form posts to `POST /api/inquiries` and shows up in **Admin → Inquiries**. Web3Forms is used only if the backend is unreachable or returns a 5xx.
- **Startups** carry `statuses: StartupStatus[]` (`PRE_INCUBATED`, `INCUBATED`, `FUNDED`; a startup can hold several, shown as badges in stage order) and `domains: StartupDomain[]` (the PRD domain taxonomy plus `OTHER`). See `src/types/startups.ts`.
- Types in `src/types/` mirror the backend DTOs. All responses use the `ApiResponse<T>` envelope (`{ success, message, data }`, with `data` sometimes a `{ content: T[] }` page).
- Careers is intentionally not wired to the backend: the jobs list (`src/data/careers.ts`) is empty on purpose, and the page/route/detail view are kept so `GET /api/jobs` can be connected later without touching page structure.
- To wire another page to live data, add a loader in `contentService.ts` and use `useRemoteContent(key, staticFallback, loader)` in the page, following the existing ones.

## Deployment

Production is the Hostinger VPS, not Vercel (`vercel.json` is a leftover). Pushing to `main` builds and deploys automatically; see the root [README](../README.md#deployment) and [deploy/README.md](../deploy/README.md).
