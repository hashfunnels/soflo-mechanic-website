# SOFLO MECHANIC Website

A responsive business website for SOFLO MECHANIC, with towing and mechanic service requests, a confirmed ZIP-code coverage checker, click-to-call contact links, and MySQL-backed inquiry storage.

## Stack

- React 19, TypeScript, and Vite
- Hono and tRPC
- Drizzle ORM and MySQL
- Zod validation and Superjson serialization
- Custom responsive CSS with hosted photography and Google Fonts

## Local setup

Requirements: Node.js 20+ and a MySQL-compatible database.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a local `.env` file. Do not commit it.

   ```dotenv
   APP_ID=local-development
   APP_SECRET=replace-with-a-long-random-local-secret
   DATABASE_URL=mysql://user:password@localhost:3306/soflo_mechanic
   ```

3. Create or update the database table:

   ```bash
   npm run db:push
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

   Open `http://localhost:3000`.

## Production

```bash
npm run check
npm run build
npm start
```

The production server listens on port `3000`. The frontend is emitted to `dist/public`, and the bundled server entry is `dist/boot.js`.

## GitHub Pages

This repository uses classic branch-based GitHub Pages publishing from `main`. The root `index.html` is a prerendered static homepage, and `index.source.html` is the editable Vite HTML entry used by the full-stack application.

The root `assets/` directory contains the Pages-specific stylesheet, standalone browser interactions, and shared logo loader. These files are intentionally different from the bundled output in `dist/public`: do not overwrite them by copying the Vite build into the repository root. When changing the frontend, regenerate and browser-test the prerendered homepage and its Pages assets together, and keep `CNAME` and `.nojekyll` at the repository root.

`npm run check` and `npm run build` validate the full-stack application; they do not regenerate the root Pages files.

GitHub Pages serves only the static frontend. It does not run the Hono/tRPC server or connect to MySQL. The complete inquiry workflow requires the full-stack production hosting described above; on a static-only Pages deployment, the request form displays an error and visitors can use the click-to-call contact option until the API is hosted at the same origin or connected to a separate public API.

## Form submissions

Service requests are validated in the browser and on the server, then inserted into the MySQL `service_requests` table. Each inquiry stores the supplied contact information, service category, ZIP code, vehicle details, message, status, and creation time. The UI returns a reference such as `SM-00001`.

Email/SMS notifications and an administration dashboard are not included. Set up appropriate database access controls, backups, secrets management, and lead-handling procedures before production use.

## Environment variables

| Variable       | Purpose                                                |
| -------------- | ------------------------------------------------------ |
| `APP_ID`       | Application identifier required by the server template |
| `APP_SECRET`   | Application secret required by the server template     |
| `DATABASE_URL` | MySQL connection string                                |

Never commit real credentials. `.env`, local environment files, dependencies, logs, and build output are ignored by Git.

## Project structure

```text
api/                 Hono server and tRPC procedures
api/queries/         Type-safe database queries
contracts/           Shared server/client contracts
db/                  Drizzle schema and migrations
src/data/            Verified business information and supplied logo
src/components/      Header, ZIP checker, and request form
src/pages/           Homepage composition
```

See [CREDITS.md](./CREDITS.md) for asset attribution.
