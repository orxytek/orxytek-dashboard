# Orxytek Dashboard (Next.js + Supabase)

A starter dashboard for Orxytek with email/password auth and a Leads table viewer.

## Quick start

1) **Create a GitHub repo** called `orxytek-dashboard` and upload all files in this folder.
2) **Create a Supabase project** and a table named `leads` with at least these columns:
   - `id` (uuid, default `gen_random_uuid()` or `uuid_generate_v4()`)
   - `created_at` (timestamp with time zone, default `now()`)
   - `company_name` (text)
   - `contact_first_name` (text)
   - `contact_last_name` (text)
   - `email` (text)

3) **Environment variables** (Vercel -> Project -> Settings -> Environment Variables):
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_NAME` (optional)
   - `NEXT_PUBLIC_ENV` (e.g. `production`)

4) **Deploy on Vercel**
   - Import the GitHub repo
   - Framework: Next.js (auto-detected)
   - Deploy

5) **Local dev (optional)**
   ```bash
   npm install
   npm run dev
   ```

**Routes**  
- `/login` — email/password login & sign up  
- `/dashboard` — simple stats  
- `/leads` — shows leads from Supabase  
- `/settings` — placeholder page

Brand colors are set in `tailwind.config.js` and used throughout.