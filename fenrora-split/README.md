# Fenrora Technologies — split React apps

This repository contains **two independent Vite + React applications** that share one Supabase backend. Deploy them separately.

## Structure

```text
fenrora-split/
├── apps/
│   ├── website/       # Public company website
│   └── admin/         # Private content/enquiry dashboard
├── supabase/
│   └── schema.sql     # Run once in Supabase SQL Editor
└── README.md
```

## 1. Public website

```powershell
cd apps/website
npm install
Copy-Item .env.example .env
npm run dev
```

Build: `npm run build`. Deploy this folder as its own Vercel project.

## 2. Admin application

```powershell
cd apps/admin
npm install
Copy-Item .env.example .env
npm run dev
```

Build: `npm run build`. Deploy this folder as a second Vercel project, ideally at `admin.your-domain.com`. The dashboard is at `/` and sign-in is at `/login`.

## 3. Supabase configuration

1. Create one Supabase project.
2. Run `supabase/schema.sql` once in its SQL Editor.
3. Create an admin account in Supabase Authentication.
4. Follow the SQL comments in the schema to add that account to `admin_users`.
5. Create the `project-images` storage bucket if it is not created by the schema.
6. Copy the same `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` into both apps' `.env` files.
7. Set `VITE_SITE_URL` in admin to the public website URL. Set `VITE_ADMIN_URL` in website to the admin URL.

**Security:** only use the Supabase anon/publishable key in browser apps. Never put the service-role key in either `.env` file. The schema's RLS policies must remain enabled.

## Deployment domains example

- Public website: `https://fenrora.com`
- Admin dashboard: `https://admin.fenrora.com`

Set each Vercel project's Root Directory to `apps/website` or `apps/admin` respectively. Build command `npm run build`, output directory `dist`. Add the relevant environment variables in each Vercel project.

## Notes

- The two apps have independent `package.json`, dependencies, routes, and build outputs.
- Both apps connect to the same Supabase database so projects published in admin appear on the public site.
- Demo projects are sample content; replace them with actual work from the admin dashboard.
