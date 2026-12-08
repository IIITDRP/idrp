# IDRP

Monorepo for the IIIT Dharwad Research Park website and its backend.

```
idrp/
  idrp-frontend/   Vue 3 + Vite + TypeScript site and admin panel
  idrp-backend/    Spring Boot 4 + PostgreSQL API (Flyway migrations)
  deploy/          VPS deployment kit: nginx, systemd, deploy/rollback/backup scripts, guide
  .github/         CI/CD: backend tests, seed-sync check, frontend build, auto-deploy of main
```

Live at **https://www.idrp.in**, served from a single Hostinger VPS (nginx + Spring Boot +
PostgreSQL 16). Every push to `main` that passes CI is deployed automatically.

## How the pieces fit

- **Content**: public pages render the bundled snapshot in `idrp-frontend/src/data/*.ts`
  immediately, then replace it with live data from the API. If the API is unreachable the
  snapshot stays on screen (`src/services/contentService.ts`).
- **Single source for content**: edit `src/data/*.ts`, then run `npm run export-seed`; this
  regenerates `idrp-backend/src/main/resources/seed/*.json`, which the backend imports
  when `app.seed-static-data=true`. CI fails if the two drift apart.
- **Forms**: every public form posts to `POST /api/inquiries`; submissions appear in
  **Admin → Inquiries**. Web3Forms is used only if the backend cannot accept the
  submission (`src/services/inquiryService.ts`).
- **Schema**: Flyway owns it (`idrp-backend/src/main/resources/db/migration`); Hibernate only
  validates. Add a new `V<n>__description.sql` for every change.

## Local development

Needs Java 17+ (the build targets 17; production runs 21), Node 22, and Docker (for the tests and the simplest local database).

```bash
# 1. Database (throwaway PostgreSQL 16, same as production)
docker run -d --name idrp-local-db -e POSTGRES_USER=idrp_app -e POSTGRES_PASSWORD=local-dev-only \
  -e POSTGRES_DB=idrp_db -p 127.0.0.1:6543:5432 -v idrp-local-pgdata:/var/lib/postgresql/data postgres:16-alpine

# 2. Backend: copy and fill application.properties (gitignored), then run.
#    First run: add --app.seed-static-data=true to import the site content.
cd idrp-backend
cp src/main/resources/application.properties.example src/main/resources/application.properties
./mvnw spring-boot:run

# 3. Frontend
cd ../idrp-frontend
cp .env.example .env
npm install
npm run dev            # http://localhost:5173, admin at /admin
```

| Command | Where | What |
|---|---|---|
| `./mvnw test` | idrp-backend | All backend tests (starts PostgreSQL in Docker) |
| `npm run build` | idrp-frontend | Sitemap + type-check + production build |
| `npm run export-seed` | idrp-frontend | Regenerate backend seed JSON from `src/data` |

Secrets (DB password, JWT secret) are never committed: `application.properties` and `.env`
are gitignored.

## Deployment

Merging or pushing to `main` is a release. The **IDRP CI** workflow
(`.github/workflows/ci.yml`) runs on every push and pull request to `main`:

1. **Backend**: `./mvnw verify` against PostgreSQL 16 (Flyway migrations + tests).
2. **Frontend**: `npm ci`, checks the backend seed JSON matches `src/data`, `npm run build`.
3. **Deploy** (pushes to `main` only, after both jobs pass): SSHes into the VPS and runs
   `deploy/deploy.sh <commit-sha>`, which builds that exact commit, health-checks the new
   backend and only then switches the site over. A failed deploy restores the previous
   release automatically.

Pull requests get steps 1 and 2 only. Work on a branch, open a PR, merge when green.
The SSH credentials live in the repository secrets `VPS_SSH_KEY`, `VPS_KNOWN_HOSTS`,
`VPS_HOST` and `VPS_USER`; the manual **VPS SSH Connection Test** workflow checks them.

Server setup, rollback and backups: [deploy/README.md](deploy/README.md).
