# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Artifacts

- **FindTheHoop** (`artifacts/findthehoop`) — React + Vite web app for discovering basketball camps, tournaments, and teams across all 50 states + DC. Brand colors: deep maroon (`#2a0a14` / `#4a1825`) with orange accent. Features player/coach/director registration, profile dashboard, film upload, program search/filter, iMessage-style threaded chat with auto-replies, and a Coach "My Team" section (player roster, assistants, team location, upcoming games, practice schedule). Frontend-only (in-memory data). All program images are HTTP-verified AND visually confirmed basketball/youth-camp photos — see `BBALL_IMAGES` and `NAMED_CAMP_IMAGES` in `src/data.ts`. Never add unverified Unsplash IDs to `BBALL_IMAGES`; broken or off-topic IDs cause the placeholder fallback to show.
- **API Server** (`artifacts/api-server`) — shared Express API (currently unused by FindTheHoop).
- **Canvas / Mockup Sandbox** (`artifacts/mockup-sandbox`) — design prototyping sandbox.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React 19 + Vite + Tailwind CSS v4 + lucide-react icons
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
