Tests: one file: none (no test suite) | by name: none | full: cd client && npx tsc --noEmit && npm run lint && npm run build

## Reservation  (source: server/src/db/sqllite.js:15)
Statuses: reminder_sent 0 -> 1  (reminder job after the email is sent, server/src/index.js:232)
Relations: none (service_type is free text; no FK)
Rules:
- Create is public and needs name, email, phone, reservation_date, service_type, else 400 (2026-11-30; from: code; untested)
- One reservation per (reservation_date, service_type), else 409; app-level check only, no UNIQUE constraint (2026-11-30; from: code; untested)
- List, read one and delete need an admin JWT; delete of a missing id is 404 (2026-11-30; from: code; untested)
- Public GET by date exposes only reservation_date and service_type (2026-11-30; from: code; untested)
- Reservations in the past (Vilnius time) are deleted at startup and every 24h (2026-11-30; from: code; untested)
- A reminder email is sent once, 25-35 min before the reservation, while reminder_sent is 0 (2026-11-30; from: code; untested)
- A failed shop notification email does not fail the reservation (2026-11-30; from: code; untested)

## Admin  (source: server/src/db/sqllite.js:28)
Statuses: none
Relations: none
Rules:
- username is unique; the admin comes from ADMIN_USERNAME / ADMIN_PASSWORD (min 10 chars): set = created or its password replaced on every start; unset or too short = nothing created or changed, a warning is logged (2026-11-30; from: task; L0; untested)
- Login with a wrong user or password returns the same 401; success returns a JWT valid 1h (2026-11-30; from: code; untested)
- Protected routes: no Bearer token 401, invalid or expired token 403 (2026-11-30; from: code; untested)

## Photo  (source: server/src/db/sqllite.js:36)
Statuses: none (photo_type is 'before' or 'after', fixed by the upload endpoint)
Relations: none; the gallery groups photos by identical caption (client/app/galerija/page.tsx)
Rules:
- Upload and delete need an admin JWT; list and read are public (2026-11-30; from: code; untested)
- Upload: max 10 files per request, 10MB each, image/* only, else 400 (2026-11-30; from: code; untested)
- Delete removes the file, then the row; a failed file removal still deletes the row (2026-11-30; from: code; untested)

## Contact request  (no table; server/src/index.js:693)
Statuses: none
Relations: none
Rules:
- Public; needs name and phone, else 400; only emails the shop, nothing is stored (2026-11-30; from: code; untested)

## Site-wide
Rules:
- Rate limit: 100 requests per 15 min per client on all API routes (2026-11-30; from: code; untested)
- CORS allows only the PAGE_URL origin (2026-11-30; from: code; untested)
- Services (7) are static client config in client/app/components/utils/servicesConfig.ts, not in the DB (2026-11-30; from: code; untested)
