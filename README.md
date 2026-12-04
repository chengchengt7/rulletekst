# Rulletekst

[Live site](https://rulletekst.vercel.app)

A film-club website built with Next.js, TypeScript, Payload CMS and PostgreSQL.

## Run locally

Requires Node.js 24.22.1 or newer, npm, and Docker.

```bash
npm install
cp .env.example .env
```

Fill in `PAYLOAD_SECRET`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, and `POSTGRES_DB` in `.env`. Keep the local `DATABASE_URL` template from `.env.example`.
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

Open [localhost:3000](http://localhost:3000) and [Payload admin](http://localhost:3000/admin). Use the demo login credentials provided in the reflection.pdf.

Created based on the [Payload CMS Docker starter](https://github.com/vegarcodes/payload-cms-docker-starter).
