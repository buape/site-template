# Buape - Site Template

Minimal Bun + React Router + React Query + Hono + Drizzle template.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/buape/site-template)

## Setup Instructions

1. Install Bun and Node.js 24, then run `bun install`.
2. Set the package name in `package.json` and the Worker and D1 database names in `cloudflare.config.ts`.
3. Leave the D1 ID unset to let Cloudflare provision a database on deploy. For an existing database, set `id` in `bindings.d1(...)` to its UUID.

## Database migrations

Set `id` on the `DB` binding in `cloudflare.config.ts` before running migrations. If Cloudflare provisioned the database on deploy, get its UUID with `bun x cf d1 list --name <database-name>`.

After changing the Drizzle schema, generate SQL and apply it locally using that same UUID:

```bash
bun run db:generate
bun run db:migrate:local <database-id>
```

When ready to apply the same SQL to Cloudflare D1, run `bun run db:migrate:remote <database-id>`.

## Development

```bash
bun install
bun run dev
```

## Repository Rules

- Use `src/lib/api-client.ts` for internal API calls from the client.
- Use `apiQueryOptions(...)` with React Query for reads.
- Use `apiJson(...)` for JSON mutations.
- Avoid raw `fetch("/api/...")` in pages/components unless the API client cannot cover the case.
- Keep route modules in `src/pages`.
- Keep global providers and document shell in `src/root.tsx`.
- Keep API entrypoint wiring in `src/server/api.ts`.
- Add small API endpoints directly in `src/server/api.ts`; when a domain grows, move it to `src/server/<domain>.ts` and mount it from `src/server/api.ts`.
- Return minimal API payloads. Prefer `{ data: ... }` for success and `{ error: { message } }` for failures.
- Read server bindings from Hono context (`c.env`) and create DB clients with `getDb(c.env.DB)`.
- Keep Drizzle schema in `src/server/db/schema.ts` and DB setup in `src/server/db/index.ts`.
- Generate migrations with `bun run db:generate`; do not hand-edit generated migrations unless intentionally reviewing generated output.
- Keep styling simple in `src/globals.css`; add design tokens only when the app actually needs them.
- Add reusable components only when reuse exists; otherwise keep route-specific UI in the page file.

## Scripts

- `bun run dev`: Start the local dev server.
- `bun run build`: Build the app.
- `bun run lint`: Apply available Slopbasher fixes and format files.
- `bun run lint:check`: Check the project with Slopbasher.
- `bun run format`: Format files with Slopbasher.
- `bun run format:check`: Check formatting without writing files.
- `bun run prepare`: Install Lefthook Git hooks.
- `bun run postinstall`: Regenerate Worker types.
- `bun run typecheck`: Run TypeScript.
- `bun run db:generate`: Generate Drizzle migrations.
- `bun run deploy`: Build and deploy with the Cloudflare CLI.

## Layout

- `src/pages/home.tsx`: Stub home page.
- `src/lib/api-client.ts`: React Query API client.
- `src/server/api.ts`: Base API route.
- `src/server/db/schema.ts`: Empty Drizzle schema.
- `src/worker.ts`: Cloudflare Worker entry.
