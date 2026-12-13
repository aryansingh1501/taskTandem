# Contributing

## Requirements

- Node.js 20.9 or later and npm
- A Supabase project for authenticated workflows

## Local setup

1. Copy `.env.example` to `.env.local` and fill in Supabase URL, anon key and `APP_URL`.
2. Run `npm ci` (use `npm install` once if creating the initial lockfile).
3. Apply the Supabase migration in `supabase/migrations/` to a development project.
4. Run `npm run dev`.

Before opening a pull request, run `npm run typecheck` and `npm run build`. Keep secrets out of commits. Never add real student documents or credentials to fixtures.

