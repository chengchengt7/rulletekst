# Rulletekst

A film-club website built for the Advanced Frontend Development exam, autumn 2026.

## Technology and structure

Next.js, React, TypeScript, Payload CMS, PostgreSQL, plain CSS, and Vercel Blob for uploaded media.

```text
src/app/(frontend)/  Pages, shared components, and reservation action
src/app/(payload)/   Payload admin and API routes
src/collections/     Articles, reviews, film nights, users, media, and reservations
src/blocks/          Homepage block definitions
src/globals/         Homepage configuration
src/lib/             Shared server-side reservation utilities
src/migrations/      Original starter migration and final schema migration
```

## Run locally

Requires Node.js 24.22.1 or newer, npm, Docker, and a Vercel Blob token for uploads.

```bash
npm ci
cp .env.example .env
```

Fill in `PAYLOAD_SECRET`, `BLOB_READ_WRITE_TOKEN`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, and `POSTGRES_DB` in `.env`. Keep the local `DATABASE_URL` template from `.env.example`.

```bash
docker compose up -d
```

For a populated exam copy, restore `database.sql` into the new, empty database before starting:

```bash
docker compose exec -T postgres sh -c 'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB" -v ON_ERROR_STOP=1' < database.sql
```

```bash
npm run dev
```

Open [localhost:3000](http://localhost:3000) and [Payload admin](http://localhost:3000/admin). Use the demo account details supplied privately with the submission.

**Content:** the repository currently does not include `database.sql`. Docker stores existing content in a separate volume; copying the source files does not copy that content. Include the local `media/` folder in an offline project ZIP; externally hosted images require the Blob URLs to remain available.

## CMS editing

Edit the homepage under **Globals → Homepage**. Add, remove, and reorder blocks there. Manage stories, reviews, events, and related authors/directors/actors through their collections.

Admins and editors can create, edit, and delete content. Only admins can manage user accounts and view, edit, or delete reservations. Editors can update their own profile. Public bookings use a dedicated server action rather than direct reservation API access.

## Verification

```bash
npx tsc --noEmit --incremental false
```

## Production

Production uses Vercel, Neon PostgreSQL, and Vercel Blob. Set `PRODUCTION_DATABASE_URL`, `PAYLOAD_SECRET`, and `BLOB_READ_WRITE_TOKEN` for the Vercel Production environment. Payload prefers `PRODUCTION_DATABASE_URL`; `DATABASE_URL` remains the local-development fallback.

The production database `rulletekst_prod_20261204` was initialized with the two migrations and populated from the local Docker database, excluding local `payload_migrations` records. Locally stored images were copied to Blob for production. The older Neon database remains intact. These migrations are a baseline for empty databases, not an upgrade for the older Neon database or the populated local database.

After configuring the production database and importing content, `npm run build` creates the production build; `npm start` serves it locally. Vercel manages production serving.

## Exam hand-in

Before packaging, export the populated local database:

```bash
docker compose exec -T postgres sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" --no-owner --no-acl' > database.sql
```

Submit through **Wiseflow**:

1. Project ZIP with this README and the populated database backup. Supply required environment values and demo logins privately; omit `node_modules`, `.next`, and `.git`. Test setup from a newly extracted copy.
2. A short reflection: **3** things learned, **2** topics to learn more about, and **1** particular challenge and how it was approached.
3. A video of **at most five minutes** demonstrating both the frontend and Payload admin, without a code walkthrough.

Based on the [Payload CMS Docker starter](https://github.com/vegarcodes/payload-cms-docker-starter).
