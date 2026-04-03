# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### SENSE — Clarity Layer (`artifacts/sense-v1`)
- **Type**: react-vite web app
- **Preview path**: `/`
- **Purpose**: Third product completing the CAPTURE / CONTROL / SENSE system. A calm, dark-mode sensemaking layer that makes observable business patterns visible without analysis, recommendations, or advice.
- **Screens**:
  - First Use Screen (`/sense-entry`): checklist-gated entry with localStorage persistence
  - Main SENSE Screen (`/sense-main`): three Clarity Cards with real API data
  - Completion Bridge (`/sense-bridge`): reflection-focused closing screen
- **Style**: forced dark mode, deep charcoal background, subtle purple/blue glow accents, mobile-first

### API Server (`artifacts/api-server`)
- **Type**: Express 5 API
- **Preview path**: `/api`
- **Routes**:
  - `GET /api/sense/enquiry-signals` — returns enquiry signal categories and counts
  - `GET /api/sense/job-flow-signals` — returns job flow stage counts
  - `GET /api/sense/summary` — returns combined summary (incoming vs completed, top category, stalled stage)

## Database Schema

- **enquiry_signals**: id, category (text), count (integer)
- **job_flow_signals**: id, stage (text), count (integer)

Seeded with: boiler repair (7), boiler service (2), radiator fault (1) for enquiries; in progress (5), awaiting parts (3), completed (3) for job flow.
