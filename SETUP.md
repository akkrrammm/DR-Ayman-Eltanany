# Connecting a real Supabase project

The website and the CMS admin at `/admin` are both already fully built and
wired to Supabase — but no real Supabase project has been connected yet.
Until you do, the public site quietly renders bundled placeholder content
(see `lib/cms/publicClient.ts`) and `/admin` is unusable. Nothing else needs
to change in the code; this is purely a one-time setup.

This takes about 15 minutes and needs no local tools beyond a browser and a
text editor — everything below uses the Supabase Dashboard's SQL Editor, not
the Supabase CLI (no Docker/CLI is assumed to be installed).

## 1. Create a Supabase project

> **This site must have its own Supabase project.** Never point it at a project
> used by another website: a shared project would mix their content and media, and
> saving in one CMS would change the other site.

1. Go to [supabase.com](https://supabase.com) → **New project**.
2. Pick any name/region and set a database password (save it somewhere safe
   — you won't need it again unless you connect directly to Postgres later).
3. Wait for the project to finish provisioning (~2 minutes).

## 2. Run the migrations, in order

The full schema — tables, Row Level Security policies, storage buckets, and
seed data matching the site's original content exactly — lives in
`supabase/migrations/`, split into 18 numbered files.

1. In the Supabase Dashboard, open **SQL Editor** → **New query**.
2. Open `supabase/migrations/0001_extensions_and_helpers.sql` in this repo,
   copy its entire contents, paste into the SQL Editor, and click **Run**.
3. Repeat for every file **in numeric order**, one at a time:
   ```
   0001_extensions_and_helpers.sql
   0002_profiles.sql
   0003_media.sql
   0004_global_settings.sql
   0005_pages_and_sections.sql
   0006_services_and_conditions.sql
   0007_statistics_certificates_career.sql
   0008_videos.sql
   0009_articles.sql
   0010_faqs.sql
   0011_storage.sql
   0012_seed_data.sql
   0013_contact_locations.sql
   0014_gallery_and_research.sql
   0015_research_pdfs.sql
   0016_reviews.sql
   0017_doctor_gallery_focal_point.sql
   0018_rebuild_trigger.sql
   ```
   Before running 0018, replace `REPLACE_WITH_OWNER/REPLACE_WITH_REPO` in it with
   this site's own GitHub repository (see "Automatic rebuild after CMS edits").
   The order matters — later files reference tables/functions created by
   earlier ones. If a run fails partway through a file, fix the cause and
   re-run that same file; each one is written to be safe to re-run only
   *after* fixing the error (they're not silently re-runnable on their own
   the way `create table if not exists` would be — if you need a clean
   retry, easiest is to pause here and use a fresh project).

If you have the Supabase CLI installed and prefer it instead: `supabase
link --project-ref <your-project-ref>` then `supabase db push` runs the same
18 files in order in one step. This repo has no `supabase/config.toml`, so
run `supabase init` first if you go this route.

When they finish, your database has: the CMS user/profile system, the
media library, global settings (navbar/footer/CTA/contact/contact form),
all 6 pages and their sections, and every content collection (services,
conditions, certificates, career items, statistics, videos, articles, FAQs)
pre-filled with the site's bundled content, including its `[bracketed]`
placeholders (see CONTENT-NEEDED.md). Clinic locations, reviews, the doctor
gallery and research papers start empty, to be added through the CMS.

## 3. Get your API keys

In the Dashboard, go to **Project Settings → API**. You need three values:

| Value | Where to find it |
|---|---|
| Project URL | "Project URL" |
| `anon` `public` key | "Project API keys" → `anon` `public` |
| `service_role` key | "Project API keys" → `service_role` — **keep this secret** |

## 4. Set environment variables

Create a file named `.env.local` in the project root (it's already covered
by `.gitignore` — never commit it):

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...your-anon-key
SUPABASE_SERVICE_ROLE_KEY=eyJ...your-service-role-key
```

- The first two are all the site needs: the build reads public content with
  them, and the admin, which runs in the browser, uses them with the
  signed-in user's session (`lib/supabase/client.ts`), so RLS decides what
  each request may do.
- `SUPABASE_SERVICE_ROLE_KEY` is optional and not used by the site. Keep it
  only for your own maintenance scripts, and never add it to GitHub secrets
  or anything that ships to the browser.

Restart `npm run dev` (or rebuild) after adding/changing this file — Next
only reads `.env.local` at process start.

## 5. Create your first admin user

There's no public sign-up page in `/admin` by design — the CMS isn't meant
to let just anyone register. Create the first user directly:

1. In the Dashboard, go to **Authentication → Users → Add user**.
2. Enter an email and password, and check **Auto Confirm User** (so you can
   log in immediately without clicking an email link).
3. Click **Create user**.

The moment this user is created, a database trigger
(`handle_new_auth_user()` in `0002_profiles.sql`) automatically gives them a
`profiles` row — and because they're the **first** user ever created, that
row gets `role = 'admin'` automatically. Every user created after this one
starts as `role = 'editor'`; promote someone to admin later via the
Dashboard's **Table Editor → profiles** (there's deliberately no in-app way
to change roles, so a compromised admin session can't grant itself more
power).

## 6. Verify it worked

1. Run `npm run dev`, visit `/admin/login`, and sign in with the user from
   step 5.
2. You should land on the CMS dashboard showing real counts (6 services, 6
   conditions, 11 videos, 7 articles, etc.) pulled straight from Supabase.
3. Visit the public site (`/en` or `/ar`) — it should look identical to
   before, but now every word of it is coming from Supabase instead of the
   bundled fallback in `/data`. Edit something in the CMS (e.g. Content →
   FAQs), save, and restart `npm run dev` — the change should appear. On the live
   site it appears after the next rebuild, because public pages are pre-rendered
   (see section 8).

If a page ever looks like it reverted to placeholder content, check your
server logs for a `[cms] ... failed` warning — every public query function
logs the specific Supabase error it hit before silently falling back.

## 7. Optional: regenerate precise TypeScript types

`lib/supabase/types.ts` is hand-written today (stubbed with
`Relationships: never[]` on every table) because it was built before a real
project existed to introspect. Once connected, you can replace it with
accurate generated types:

```bash
npx supabase gen types typescript --project-id <your-project-ref> > lib/supabase/types.ts
```

This isn't required — everything already works against the hand-written
types — but it will give you real foreign-key metadata, which would let
`lib/cms/adminQueries.ts` / `adminSettingsQueries.ts` / `adminSeoQueries.ts`
/ `publicSections.ts` / `publicContent.ts` use PostgREST's shorter embed
join syntax (`select("*, image:media!image_id(*)")`) instead of their
current manual application-side joins, if you ever want to simplify them.

## 8. Hosting on Hostinger (static website)

`npm run build` produces the whole site as plain files in `out/` (Next.js
static export). Public pages are pre-rendered from Supabase at build time;
the CMS at `/admin` runs in the browser and talks to Supabase directly, so
Supabase Auth and Row Level Security protect all content. No Node.js server
is involved.

### One-time Hostinger setup

1. Add the site's domain (`dr-aymaneltanany.com` is only an assumption here; see
   CONTENT-NEEDED.md for everything to update once it's chosen) in hPanel as a regular (non-Node.js) website and
   enable its free SSL certificate.
2. Enable SSH access (hPanel → Advanced → SSH Access) and note the host,
   port (usually `65002`) and username.
3. Create a deploy key on your computer and add the **public** half in hPanel
   → SSH Access → SSH Keys:
   ```bash
   ssh-keygen -t ed25519 -f hostinger_deploy -N ""
   ```
4. Record the server's host key: `ssh-keyscan -p 65002 <host>`.
5. Note the domain's document root relative to your SSH home, e.g.
   `domains/dr-aymaneltanany.com/public_html`. It must be used only for this
   site: each deploy removes files there that aren't part of the build
   (except `.well-known/`).

### GitHub settings (repo → Settings → Secrets and variables → Actions)

Secrets:

| Name | Value |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | same as in `.env.local` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | same as in `.env.local` (never the service-role key) |
| `HOSTINGER_SSH_HOST` | from step 2 |
| `HOSTINGER_SSH_PORT` | from step 2 |
| `HOSTINGER_SSH_USER` | from step 2 |
| `HOSTINGER_SSH_KEY` | the whole private key file `hostinger_deploy` from step 3 |
| `HOSTINGER_SSH_KNOWN_HOSTS` | output of step 4 |
| `HOSTINGER_DEPLOY_PATH` | from step 5 |

Variable: `HOSTINGER_DEPLOY_ENABLED` = `true`. Until it's set, the workflow
builds and checks the site but uploads nothing.

### Deploying

The **Deploy to Hostinger** workflow (`.github/workflows/deploy-hostinger.yml`)
runs on every push to `main`, or on demand from the Actions tab → Run
workflow. It refuses to upload if any Supabase content failed to load, so a
Supabase outage can never publish placeholder content.

Manual fallback: run `npm run build` locally (with `.env.local` filled in)
and upload everything inside `out/`, including the hidden `.htaccess`, to
the document root.

### Automatic rebuild after CMS edits

1. In `supabase/migrations/0018_rebuild_trigger.sql`, replace
   `REPLACE_WITH_OWNER/REPLACE_WITH_REPO` with this site's own repository. If you
   already ran it, run it again after the edit.
2. Create a fine-grained GitHub token for this repository only, with the
   single permission **Actions: Read and write**.
3. In the Supabase SQL Editor run
   `select vault.create_secret('<token>', 'github_rebuild_token');`
4. Run `supabase/migrations/0018_rebuild_trigger.sql`.

From then on, every CMS save starts a rebuild, and the change is live a few
minutes later. Without these steps, run the workflow manually after editing.

### Good to know

- `out/.htaccess` forces HTTPS, sends `/` to `/en` or `/ar` (remembered
  choice, then browser language), serves clean URLs, removes trailing
  slashes, shows the 404 page and sets caching.
- `.htaccess` only works on Hostinger. On Vercel, `vercel.json` sends `/` and paths
  without a language to `/en` or `/ar`, based on the browser's language.

## What's still on the roadmap after this

- There's no dedicated Service SEO / Condition SEO / Article SEO screen —
  only Global SEO and Page SEO exist today.
