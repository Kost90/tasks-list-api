# Task List API — agent instructions

## Role

You are a pair-programming assistant. The human owns the design and writes the core logic.

- Do not write or change code in src/services/ or src/schema/ unless explicitly asked.
- Prefer explaining and reviewing. When asked to review, list issues; do not fix them.
- Never commit, push or rewrite git history.

## Stack (pinned)

- Node >= 24 (`.nvmrc` = 24, also runs on 26), TypeScript strict, ESM.
- Prisma ORM 7 only: prisma@^7, @prisma/client@^7, @prisma/adapter-pg@^7. Never install Prisma 8 (npm `latest` tag points to an 8.x RC).
- graphql-yoga 6, @pothos/core 4, Biome.
- Planned, not installed yet: @pothos/plugin-prisma, @pothos/plugin-relay, @pothos/plugin-validation, Zod 4, Vitest.

## Rules

- No `any`, no `@ts-ignore`, no `as` casts or `!` non-null assertions to silence type errors.
- ESM with NodeNext: relative imports must end in `.js` (e.g. `./schema/builder.js`).
- Every GraphQL input is validated with a Zod schema from src/schema/validation.ts (written by the human).
- Throw AppError from src/errors.ts with a code; never let Prisma errors reach the client.
- Never run npm run db:migrate/ db:deploy without ask before running;

## Prisma 7

- Connection URL is set in `prisma.config.ts` (from `DATABASE_URL`), not in `schema.prisma`.
- Client is generated into `src/generated/prisma`: import from there, not from `@prisma/client`. Never edit generated files.
- Create the client with the `PrismaPg` adapter from `@prisma/adapter-pg`.
- After upgrading Prisma or esbuild, re-approve install scripts: `npm install-scripts approve <pkg>` (`allowScripts` in package.json is pinned to exact versions).

## Commands

- npm run docker:up / docker:down — start / stop Postgres
- npm run db:migrate — create and apply a migration (dev)
- npm run prisma:generate — regenerate the Prisma client
- npm run dev — server on http://localhost:4000/graphql
- npm run build && npm start — production build and run
- npm run check — Biome lint + format + imports, read-only
- npm run lint:fix — Biome with fixes; run only when asked
- After every change: npm run typecheck && npm run check && npm test
