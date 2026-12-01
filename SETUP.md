# Connecting a real Supabase project

The website and the CMS at `/admin` are fully built and wired to Supabase, but
no real Supabase project has been connected yet. Until you do, the public site
renders the bundled content in `/data` and `/admin` can't sign in. Nothing in
the code needs to change; this is a one-time setup of about 20 minutes, done
in the browser (no Supabase CLI or Docker needed).

How the CMS is organized, and the full database and security design, are in
[docs/CMS.md](docs/CMS.md).

## 1. Create a Supabase project

> **This site must have its own Supabase project.** Never point it at a project
> used by another website: a shared project would mix their content and media,
> and saving in one CMS would change the other site.

1. Go to [supabase.com](https://supabase.com) → **New project**.
2. Pick a name and a region close to Egypt (e.g. Frankfurt), and set a database
   password (keep it somewhere safe).
3. Wait for the project to finish provisioning (~2 minutes).

## 2. Run the migrations, in order

The whole schema — tables, Row Level Security, storage buckets, triggers and
seed data matching the current site — is in `supabase/migrations/`, 20
numbered files.

1. In the Supabase Dashboard, open **SQL Editor** → **New query**.
2. Open `supabase/migrations/0001_extensions_and_helpers.sql`, copy all of it,
   paste it into the SQL Editor and click **Run**.
3. Repeat for every file **in numeric order**, one at a time, through
   `0020_doctor_photos.sql`. Later files build on earlier ones.

   (`0018_rebuild_trigger.sql` contains a `REPLACE_WITH_OWNER/REPLACE_WITH_REPO`
   placeholder. Leave it: `0019` replaces that function with one configured
   through Vault secrets, step 7.)

If a file fails partway, fix the cause and run that file again; for a fully
clean retry, use a fresh project.

With the Supabase CLI instead: `supabase init`, `supabase link --project-ref
<ref>`, then `supabase db push` runs the same files in order.

When they finish, the database holds the CMS user system, the media library
(including the doctor's photos), global settings, the six pages and their
sections, every content collection pre-filled with the site's current content
(including its `[bracketed]` placeholders — see CONTENT-NEEDED.md), the shared
Buttons & Labels, and all SEO rows. Reviews, the photo gallery and research
papers start empty on purpose.

## 3. Get the API keys

In the Dashboard, **Project Settings → API**:

| Value | Where |
|---|---|
| Project URL | "Project URL" |
| `anon` `public` key | "Project API keys" → `anon` `public` |

The `service_role` key is **not** used by the site or the CMS. Never put it in
Vercel, GitHub or any file in this repository.

## 4. Local environment (optional)

To run the site against Supabase on your own computer, create `.env.local` in
the project root (it's git-ignored):

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...your-anon-key
```

Restart `npm run dev` after changing it.

## 5. Create the first CMS user

There's no public sign-up page, on purpose.

1. Dashboard → **Authentication → Users → Add user**.
2. Enter an email and a strong password, tick **Auto Confirm User**, **Create user**.

A trigger gives this first user `role = 'admin'`. Users created afterwards
start as `editor` (same CMS access, no special powers); there is deliberately
no way to change roles from the CMS — use **Table Editor → profiles**.

A signed-up account without a `profiles` row can't open or change anything.

## 6. Connect the live site (Vercel)

The site is deployed on Vercel from the `main` branch.

1. Vercel → the project → **Settings → Environment Variables**, for
   Production (and Preview if you use it):

   | Name | Value |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | the Project URL |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | the anon public key |
   | `CMS_STRICT_BUILD` | `1` |

   `CMS_STRICT_BUILD=1` makes a build fail instead of publishing placeholder
   copy if Supabase can't be reached, so an outage never overwrites the live
   content.
2. **Deployments** → the latest one → **Redeploy**.
3. Sign in at `https://<your site>/admin/login` with the user from step 5.

## 7. Automatic rebuild after CMS edits

The public pages are pre-rendered, so an edit reaches visitors after a
rebuild. Set this up once and every CMS save rebuilds the site by itself
(about 2–4 minutes):

1. Vercel → **Settings → Git → Deploy Hooks** → create a hook named `cms`
   for branch `main`, and copy its URL.
2. Supabase → **SQL Editor**, run (with your URL):

   ```sql
   select vault.create_secret('https://api.vercel.com/v1/integrations/deploy/...', 'vercel_deploy_hook_url');
   ```

That's all: the triggers installed by `0019` call the hook after every save.
Saves within 30 seconds of each other share one rebuild. The CMS dashboard
shows when the last rebuild was requested and has **Publish changes now**.

Each build clears Next's fetch cache first (`scripts/clear-fetch-cache.mjs`),
because Vercel restores `.next/cache` between builds and a cached response
would otherwise publish old content.

## 8. Verify

1. Sign in to `/admin`: the dashboard shows real counts (6 services,
   6 conditions, 11 videos, 7 published articles…).
2. Change something small (e.g. **Global Settings → Buttons & Labels**), save,
   wait for the Vercel deployment to finish, and check the live site.

If a page looks like it went back to placeholder content, look for
`[cms] … failed` lines in the Vercel build log.

## Optional: Hostinger instead of Vercel

`npm run build` writes the whole site to `out/` (static export).
`public/.htaccess` (copied into `out/`) handles HTTPS, language redirects,
clean URLs and caching on Hostinger.

The **Deploy to Hostinger** workflow (`.github/workflows/deploy-hostinger.yml`)
builds and uploads on every push to `main` once these GitHub settings exist
(repo → Settings → Secrets and variables → Actions):

| Secret | Value |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | as above |
| `HOSTINGER_SSH_HOST`, `HOSTINGER_SSH_PORT`, `HOSTINGER_SSH_USER` | hPanel → Advanced → SSH Access |
| `HOSTINGER_SSH_KEY` | a private deploy key (`ssh-keygen -t ed25519 -f hostinger_deploy -N ""`; add the public half in hPanel) |
| `HOSTINGER_SSH_KNOWN_HOSTS` | output of `ssh-keyscan -p <port> <host>` |
| `HOSTINGER_DEPLOY_PATH` | the domain's document root, used only for this site |

and the variable `HOSTINGER_DEPLOY_ENABLED` = `true`. To rebuild it after CMS
edits, store a fine-grained GitHub token (Actions: read and write, this repo
only) and the repository name in Vault:

```sql
select vault.create_secret('<token>', 'github_rebuild_token');
select vault.create_secret('<owner>/<repo>', 'github_rebuild_repo');
```

## Regenerating the TypeScript types (optional)

`lib/supabase/types.ts` is hand-written to match the migrations. Once a
project is connected you can replace it with generated types:

```bash
npx supabase gen types typescript --project-id <your-project-ref> > lib/supabase/types.ts
```
