# Bitmore — Virtual Crypto Trading & Learning Platform

This Repository contains the project I was working on. Its about creating a virtual crypto trading platform.

Built with React + TypeScript, Vite, Tailwind CSS and Supabase (auth + Postgres).

## Layout

```
src/                 React app (pages/, components/, contexts/AuthContext.tsx, lib/supabase.ts, lib/api.ts)
supabase/migrations/ SQL migrations for the Supabase database
index.html, vite.config.ts, tailwind.config.js, postcss.config.js
_redirects           SPA fallback rule for static hosting
```

## Setup

```bash
npm ci
cp .env.example .env      # then fill in your Supabase project URL and anon key
npm run dev               # local dev server
npm run build             # production build into dist/
```

The app throws `Missing Supabase environment variables` at start-up if `.env` is not filled in.
Apply the SQL files in `supabase/migrations/` to your Supabase project (e.g. `supabase db push`).

## Author

Punya Malaiya Jain, IIT Madras · https://punya-personal-site.vercel.app

## License

MIT License, see [`LICENSE`](LICENSE). © 2026 Punya Malaiya Jain.
