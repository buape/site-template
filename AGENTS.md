Read `README.md` first.

Keep changes small, direct, and easy to verify.

## Rules

- Keep `isbot` installed; React Router needs it at runtime.
- Stack: Bun + React Router + React Query + Hono + Drizzle + Cloudflare Workers/D1.
- Pages live in `src/pages`; API routes live in `src/server/api.ts`; Drizzle schema lives in `src/server/db/schema.ts`.
- Use package-manager commands for dependency changes.
- Use `package.json` scripts for verification; prefer `bun run <script>`.
- Create migrations with Drizzle tooling only.
- Do not write tests unless specifically instructed.
- Never commit or expose secrets.
- Do not create extra types or functions unless they have to be exported.
- Follow the KISS principle.

<!-- hono-cli:start -->

## Hono CLI

- Run `bunx hono --help` first. Prefer Hono CLI for API verification instead of starting a long-running dev server.
- The Hono app is the default export of `src/server/api.ts`; the full Worker in `src/worker.ts` also routes pages through React Router.
- List API routes with `bunx hono routes src/server/api.ts`. Send requests with `bunx hono request /api src/server/api.ts`; use `bunx hono batch <file.jsonl> src/server/api.ts` for multiple requests or flows.
- `c.env` has the local bindings (KV, D1, R2, vars) from `wrangler.jsonc`. Do not create remote resources just to validate locally.
- Use `bunx hono request /api --runtime vite` to check the full Worker through the existing Vite integration. Use a real browser for visual layout and client-interaction verification; direct API checks do not prove the React UI works. Clean up any dev server you start without stopping unrelated work.

<!-- hono-cli:end -->

## Hono v5

- Keep this template on React JSX; Hono JSX signals and the experimental `hono/handler` API are not required for ordinary routes.
- Hono is ESM-only. Preserve the existing `esnext` module and `bundler` resolution settings.
- Runtime adapters moved from `hono/<runtime>` to separate `@hono/*` packages. This template uses `api.fetch` directly and needs no adapter.
- Validate request input: `c.req.json()` returns `unknown`, and query values can be `undefined`. Return JSON-serializable values from `c.json()`.
- Fetch https://hono.dev/llms.txt to find documentation, then request the relevant page with `Accept: text/markdown`. For Cloudflare bindings and Workers APIs, start from https://developers.cloudflare.com/llms.txt.
- Upstream guidance: https://github.com/honojs/starter/blob/main/templates/cloudflare-workers/AGENTS.md. This template intentionally retains Wrangler and React Router; do not copy upstream's `cf` CLI/config instructions into it.
