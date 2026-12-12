# Dr. Ayman El-Tanany — Orthopedic Surgeon Website

A premium, bilingual (Arabic/English) medical website built with Next.js 16
(App Router), React 19 and TypeScript, with six pages: Home, About, Services,
Videos, Articles and Contact, plus a CMS at `/admin`.

**Before launch:** [CONTENT-NEEDED.md](CONTENT-NEEDED.md) lists everything still
to be supplied by the doctor, and [SETUP.md](SETUP.md) covers connecting this
site's own Supabase project and hosting.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it redirects to
`/en` or `/ar` based on the browser's language.

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # ESLint
```

## Internationalization

Every route lives under `app/[locale]/` (`en` | `ar`), pre-rendered for both
locales. On the host, `public/.htaccess` (copied into `out/`) detects the
visitor's preferred language and redirects `/` and bare paths (`/services`)
to their localized form (`/en/services`); on Vercel, `vercel.json` does the same.
Under `npm run dev`, open `/en` or `/ar` directly. `app/[locale]/layout.tsx` sets `dir`/`lang` and is the app's
root layout.

RTL is handled with CSS logical properties (`ms-*`, `me-*`, `start-*`,
`end-*`, `text-start`, `rtl:` variants) rather than per-locale conditional
classes, so two-column sections mirror automatically based on DOM order.

## Content and the CMS

Everything on the site is managed in the CMS at `/admin`, backed by Supabase
(Postgres, Auth, Storage, Row Level Security). The CMS mirrors the site: **Pages**
lists the six pages with their sections in on-page order, **Content** holds the
shared records (services, conditions, videos, articles…, each stored once and
shown wherever it's used), then **Global Settings**, **SEO** and the **Media
Library**. Every save triggers a rebuild of the pre-rendered site. The full
reference — what is edited where, the data model, RLS and storage policies — is
in [docs/CMS.md](docs/CMS.md); setup is in [SETUP.md](SETUP.md).

`/data/*.ts` holds the same content as a typed fallback: it's what the site
renders until Supabase is connected (and what the seed migrations load into
the database). Every string is `{ en, ar }`. Components only receive data
through props.

Services, conditions and articles each also get their own page
(`/services/<slug>`, `/conditions/<slug>`, `/articles/<slug>`) with its own SEO;
their cards still open the same pop-up. `sitemap.xml` and `robots.txt` are
generated from the CMS at every build.

## Images

The doctor's photos are in `public/images/doctor/`, prepared for each slot
(WebP, sized for retina): the hero (2800×1600, with a separate composition for
the Arabic layout, where the text is on the right), the About and "Why choose"
portraits (3:4), the Contact card (4:3) and the introduction video cover (16:9).
The social sharing image is `public/og-image-v3.jpg`.

Other images are temporary on-brand SVGs under `public/images/**`. In the CMS,
every image is a Media Library file that can be replaced without code. Facts
the doctor still has to supply are left empty and hidden, never guessed; see
[CONTENT-NEEDED.md](CONTENT-NEEDED.md).

## Design system

- **Brand colors**: all defined once in the `@theme` block of
  `app/globals.css`. The official palette is navy `#1C2A54`
  (`brand-navy`), terracotta `#DE633A` (`brand-accent`) with hover
  `#AE594A` (`brand-accent-hover`), white `#FFFFFF` (`surface`), alternate
  background `#F7F5F6` (`surface-alt`) and text `#34313B` (`brand-ink`).
  Every other brand token is a mix of those (`brand-ink-soft`,
  `brand-muted`, `brand-line`, `brand-accent-strong` for small accent text,
  `brand-accent-light` for accent text on navy, `brand-accent-soft` for
  tints). `danger` / `danger-ring` are functional error colors, not brand
  colors. Components use these tokens only; no hardcoded colors.
- **Surfaces & utilities**: `app/globals.css` (`.glass-card`, `.glass-panel`,
  `.glass-card-strong`, `.chip`, `.hero-overlay`, `.text-gradient-brand`,
  `.bg-gradient-brand`, animation keyframes). Page sections alternate
  between `surface` and `surface-alt` automatically; `data-band="alt"` or
  `"plain"` on a section pins it.
- **UI primitives**: `components/ui/*` (`Button`, `GlassCard`,
  `SectionHeader`, `IconBadge`, `Modal`, `VideoThumbnail`, `VideoModal`,
  `ComingSoon`).
- **Icons**: `components/icons/Icon.tsx` — one dependency-free line-icon set.
- **Motion**: `components/motion/*` (`Reveal`, `Stagger`/`StaggerItem`,
  `Counter`, `PageTransition`, `MotionProvider`). All animation respects
  `prefers-reduced-motion` via `MotionConfig reducedMotion="user"`.
- **Layout**: `components/layout/*` (`Navbar`, `MobileMenu`,
  `LanguageSwitcher`, `Footer`).
- **Home sections**: `components/home/*`, composed in `app/[locale]/page.tsx`.

## Tech notes

This project runs on Next.js 16 / React 19, which introduced some breaking
changes versus older Next.js knowledge (see `AGENTS.md`): `middleware.ts` is
renamed `proxy.ts`, route `params`/`searchParams` are Promises, and
`PageProps<'/route'>` / `LayoutProps<'/route'>` are auto-generated global
type helpers (run `next dev`/`next build` to (re)generate them).
