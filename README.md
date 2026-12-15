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
