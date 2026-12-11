# Tasks List API

A GraphQL API for managing a tasks list, built with **GraphQL Yoga**, **Pothos** (code-first schema builder), **Prisma** and **PostgreSQL**.

## Tech stack

| Area           | Tool                                                      |
| -------------- | --------------------------------------------------------- |
| Runtime        | Node.js ≥ 24, TypeScript (ESM)                            |
| GraphQL server | [GraphQL Yoga](https://the-guild.dev/graphql/yoga-server) |
| Schema builder | [Pothos](https://pothos-graphql.dev/)                     |
| ORM            | [Prisma 7](https://www.prisma.io/) + `@prisma/adapter-pg` |
| Database       | PostgreSQL 18 (via Docker Compose)                        |
| Lint / format  | [Biome](https://biomejs.dev/)                             |
| Dev runner     | [tsx](https://tsx.is/)                                    |

## Prerequisites

- Node.js **24 or newer** (`nvm use` picks up the version from `.nvmrc`)
- npm
- Docker + Docker Compose (for the local database)

## Getting started

```bash
# 1. Use the project Node version
nvm use

# 2. Install dependencies
npm install

# 3. Create your local env file and adjust values if needed
cp .env.example .env

# 4. Start PostgreSQL
npm run docker:up

# 5. Apply database migrations and generate the Prisma client
npm run db:migrate

# 6. Start the dev server (watch mode)
npm run dev
```

## Scripts

| Script                    | Description                                                    |
| ------------------------- | -------------------------------------------------------------- |
| `npm run dev`             | Start the server in watch mode with `tsx`, loading `.env`      |
| `npm run build`           | Generate the Prisma client and compile TS to `dist/`           |
| `npm start`               | Run the compiled server from `dist/` (production)              |
| `npm run typecheck`       | Type-check the project without emitting files                  |
| `npm run lint`            | Lint with Biome                                                |
| `npm run format`          | Format files with Biome                                        |
| `npm run check`           | Check lint, formatting and import order with Biome (read-only) |
| `npm run lint:fix`        | Lint, format and organize imports with Biome (writes fixes)    |
| `npm run prisma:generate` | Generate the Prisma client into `src/generated/prisma`         |
| `npm run db:migrate`      | Create and apply a migration in development                    |
| `npm run db:deploy`       | Apply pending migrations (production / CI)                     |
| `npm run db:studio`       | Open Prisma Studio                                             |
| `npm run docker:up`       | Start the PostgreSQL container                                 |
| `npm run docker:down`     | Stop the PostgreSQL container                                  |

> In production, environment variables are expected to be provided by the host (`npm start` does not read `.env`).

## Environment variables

| Variable            | Description                        | Example                                                                  |
| ------------------- | ---------------------------------- | ------------------------------------------------------------------------ |
| `NODE_ENV`          | Runtime environment                | `development`                                                            |
| `PORT`              | HTTP port of the GraphQL server    | `4000`                                                                   |
| `POSTGRES_USER`     | Database user (Docker Compose)     | `postgres`                                                               |
| `POSTGRES_PASSWORD` | Database password (Docker Compose) | `postgres`                                                               |
| `POSTGRES_DB`       | Database name (Docker Compose)     | `tasks_list`                                                             |
| `POSTGRES_PORT`     | Host port mapped to PostgreSQL     | `5432`                                                                   |
| `DATABASE_URL`      | Prisma connection string           | `postgresql://postgres:postgres@localhost:5432/tasks_list?schema=public` |

## Project structure

```text
.
├── prisma/
│   ├── schema.prisma      # Prisma data model
│   └── migrations/        # Generated SQL migrations
├── src/
│   ├── schema/            # Pothos builder and GraphQL types
│   ├── services/          # Business logic / data access
│   ├── generated/         # Generated Prisma client (git-ignored)
│   └── test/              # Tests
├── prisma.config.ts       # Prisma CLI configuration
├── docker-compose.yml     # Local PostgreSQL
├── biome.json             # Biome lint/format config
└── tsconfig.json
```
