# Rulletekst

[Live site](https://rulletekst.vercel.app)

A film-club website built with Next.js, TypeScript, Payload CMS and PostgreSQL.

## Run locally

Requires Node.js 24.22.1 or newer, npm, and Docker.

```bash
npm install
cp .env.example .env
```

Choose your own values for `PAYLOAD_SECRET`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, and `POSTGRES_DB` in `.env`to initialize a fresh Docker volume.

```bash
docker compose up -d
```

Once PostgreSQL accepts connections, run `npm run dev` and open [localhost:3000](http://localhost:3000/) to check that the site loads with an empty database.

### Optional demo content

Stop the dev server with Ctrl+C and leave PostgreSQL running. Run this import once from the project folder:

```bash
docker compose exec -T postgres sh -c '
  createdb -U "$POSTGRES_USER" rulletekst_exam &&
  psql -U "$POSTGRES_USER" -d rulletekst_exam -v ON_ERROR_STOP=1 --single-transaction
' < database.sql
```

After the import succeeds, set `POSTGRES_DB=rulletekst_exam` in `.env` and run `npm run dev` again.

Open [localhost:3000](http://localhost:3000/) to view the demo content. To sign in to [Payload admin](http://localhost:3000/admin), use the demo login in `reflection.pdf`.

Created based on the [Payload CMS Docker starter](https://github.com/vegarcodes/payload-cms-docker-starter).
