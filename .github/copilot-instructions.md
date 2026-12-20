# Project brief

## Goal
Cafe management software (orders, kitchen, billing, stock, expenses,
vendors, staff, reports). Sold as a one-time license to cafe owners.
Each cafe gets its own copy and its own data. No central server.

## Constraints
- Runs on the cafe's own Windows PC over LAN; must work without internet.
- Single-tenant. No Vercel, no Supabase, no external services.
- Stack: TypeScript, Next.js (standalone build), SQLite (WAL) + Drizzle,
  Tailwind, SSE for realtime.
- Roles: Owner, Manager, Cashier, Kitchen (+ waiter via phone).
- Use port 3100. Node 22. No global installs.
- GST/tax rates are configurable settings, never hardcoded.

## v1 scope
See docs/spec.md. If a feature is not listed there, do not build it.

## Working rules
- Small commits, one feature per commit.
- Ask before changing the database schema.
- Money is stored as integer paise, never floats.
- Every feature needs a test and a role-permission check.
- Do not touch anything outside this repo.

## Decisions log
(Add dated decisions here so every assistant sees them.)