# RESEARCH ACADEMIC

**Academic Research & Intelligence Platform**

A personal academic research workspace for discovering literature, organizing references, developing academic documents, planning research methodology, and preparing scholarly publications.

## Technology

- React + Vite + TypeScript
- Supabase: PostgreSQL, Auth, Storage, and Edge Functions
- GitHub for source control and GitHub Pages hosting
- AI provider integration through Supabase Edge Functions

## Getting started

Requirements: Node.js 20 or later and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open the local URL printed by Vite.

## Environment variables

Set these in `.env.local` for local development:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY` (or Supabase publishable key)

Never put a Supabase service-role key or an AI provider secret in frontend environment variables. Keep privileged secrets in Supabase Edge Function secrets. Enable Row Level Security (RLS) on user-owned tables.

## Build

```bash
npm run build
npm run preview
```

## Project principles

- One repository for the whole Research Academic application.
- Supabase is the backend platform and source of truth for user data.
- Dashboard figures are sample UI values until connected to Supabase.
- AI requests will be routed through Supabase Edge Functions.
- Private research documents must be stored in Supabase Storage with access policies, not committed to this public repository.

## Current status

Initial responsive dashboard and navigation foundation are on the `feat/initial-app-foundation` branch. Supabase credentials, authentication, live database data, document editor, and AI provider integration are planned next.
