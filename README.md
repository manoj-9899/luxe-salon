# Luxe Studio Salon & Spa

Premium luxury salon website — Next.js marketing site, lead capture, email notifications, and admin CMS.

> **Client / feature guide:** [docs/ClientGuide.md](docs/ClientGuide.md) — every feature and how to test it (for salon owners, QA, and handoff).

## Stack

- **Next.js 16** (App Router)
- **TypeScript** (strict)
- **Tailwind CSS v4**
- **Supabase** (PostgreSQL, Auth, storage)
- **Zod** (API validation)
- **Nodemailer** (SMTP email)
- **Radix UI** + **Framer Motion**

## Quick start

```bash
npm install
cp .env.example .env.local
# Edit .env.local — see Required environment variables below
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Supabase setup

1. Create a project at [supabase.com](https://supabase.com)
2. Run migrations in `supabase/migrations/` in order (`001` → `005`) via SQL Editor or `supabase db push`
3. Seed content and admin user:

```bash
npm run db:seed        # services, gallery, staff, business settings (needs 003 + 004)
npm run db:seed-admin  # first admin user (needs 005)
```

4. Sign in at [http://localhost:3000/auth/login?next=/admin](http://localhost:3000/auth/login?next=/admin)

## Required environment variables

See [.env.example](.env.example) for the full list.

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-side DB access (forms, admin APIs) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Browser auth for admin login |
| `ADMIN_EMAIL` / `ADMIN_INITIAL_PASSWORD` | One-time bootstrap for `db:seed-admin` |

**Recommended:** `NEXT_PUBLIC_SITE_URL`, `ALLOWED_ORIGINS`, SMTP vars (`SMTP_*`, `OWNER_NOTIFICATION_EMAIL`).

Without Supabase URL + service role key, form APIs return **503** and show a WhatsApp fallback. Without the anon key, admin login does not work.

## Scripts

| Command | Purpose |
|---------|---------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Run production build |
| `npm run lint` | ESLint |
| `npm run db:seed` | Seed CMS content |
| `npm run db:seed-admin` | Create first admin user |
| `npm run verify:images` | Check image references |
| `npm run audit:contrast` | Color contrast audit |
| `npm run audit:e2e` | Route smoke audit |

## API routes

**Public (POST)**

| Endpoint | Purpose |
|----------|---------|
| `POST /api/appointments` | Booking wizard |
| `POST /api/contact` | Contact form |
| `POST /api/bridal-inquiries` | Bridal consultation |
| `POST /api/service-inquiries` | Service detail inquiries |

**Admin** — all `/api/admin/*` routes require authenticated `profiles.role = admin`.

## Project structure

```
src/
├── app/              # Pages, API routes, auth, admin, sitemap, robots, OG
├── components/       # UI, sections, forms, layout, admin
├── data/             # Static site config and copy fallbacks
└── lib/              # API, Supabase, auth, email, content, SEO
supabase/migrations/  # Database schema (001–005)
scripts/              # Seed and audit scripts
docs/                 # ClientGuide, LaunchChecklist, requirements, SEO
```

## Documentation

| Document | Audience | Purpose |
|----------|----------|---------|
| [docs/Operations.md](docs/Operations.md) | Everyone | Full list of operations in the project |
| [docs/ClientGuide.md](docs/ClientGuide.md) | Client / QA | Features and testing guide |
| [docs/LaunchChecklist.md](docs/LaunchChecklist.md) | Developer / deploy | Production launch steps |
| [docs/ClientRequirements.md](docs/ClientRequirements.md) | Stakeholders | Original requirements |
| [docs/SEO.md](docs/SEO.md) | Developer | SEO architecture |
| [docs/ImageRequirements.md](docs/ImageRequirements.md) | Client / photographer | Production photography brief |
| [docs/ProductionAudit.md](docs/ProductionAudit.md) | Developer | Technical audit log |

## Notes

- Forms persist to Supabase via server API routes (service role; RLS locked down).
- Admin auth uses Supabase Auth + `profiles.role` (not cookie passwords).
- Images use placeholders — replace with client photography for production.
- Set `ALLOWED_ORIGINS` in production to restrict API cross-origin requests.
