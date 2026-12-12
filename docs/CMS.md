# CMS reference

How the content management system at `/admin` is built: where every part of
the website is edited, how data flows from the CMS to the live site, and the
complete database, security and storage design. Setup steps are in
[SETUP.md](../SETUP.md).

## How it works

```
CMS (/admin, in the browser) ──writes──▶ Supabase (Postgres + Storage)
                                              │  a database trigger asks the host to rebuild
                                              ▼
                     Next.js build reads published content ──▶ static website (Vercel)
```

- The CMS is a set of browser screens. It signs in with **Supabase Auth** and
  reads and writes **directly to Supabase** with the signed-in user's session.
  Row Level Security in Postgres decides what each request may do; nothing in
  the browser code is trusted for that.
- The public website is **pre-rendered**. Each build reads the published
  content from Supabase with the public (anon) key, which can only see what
  the "public can read" policies allow: visible items, published articles,
  visible page sections.
- Every save fires a statement-level trigger (`request_site_rebuild`) that
  calls the host's deploy hook. The live site shows the change once the
  build finishes, typically 2–4 minutes. Saves within 30 seconds of the
  previous request share one rebuild. The dashboard shows the last request
  and has **Publish changes now** for a manual rebuild.
- If Supabase is not configured or can't be reached, the site still builds
  from the bundled copy in `/data`. Production builds set
  `CMS_STRICT_BUILD=1`, which fails the build instead, so placeholder copy is
  never published over real content. An **empty** table is a real answer:
  hiding every FAQ shows no FAQs, it does not bring back placeholders.
- No service-role key is used anywhere in the site or the CMS.

## Where everything is edited

### Pages (sections in on-page order)

| Page | Sections |
|---|---|
| Home | Hero · Statistics · Doctor Introduction · Top Medical Specialties · What Are You Suffering From? · Why Choose (with its points) · Featured Videos · FAQ · Featured Articles · Our Clinics · Final CTA (shared) |
| About | Hero · About the Doctor · Certificates · Statistics · Career Journey · Top Medical Specialties · Patient Reviews · Doctor Photo Gallery · Research Papers · Final CTA (shared) |
| Services | Hero · All Services · Conditions We Treat · Doctor Videos (2) · Final CTA (shared) |
| Videos | Hero · the Video Library · Final CTA (shared) |
| Articles | Hero · newest article + all others · Final CTA (shared) |
| Contact Us | Hero · Call-to-Action Card · Location & Contact Form |

Each section editor has English and Arabic tabs (the Arabic tab edits
right-to-left), its images with alt text, its buttons (label + link), and a
Visible switch. The hero also takes an optional second photo for the Arabic
layout, where the text sits on the right. The hero can't be hidden. Sections that show shared records
link to where those records are edited.

### Content (shared records, each exists once)

| Collection | Shown on | Notes |
|---|---|---|
| Services | Services page (all visible), Home + About (★ Featured), own page `/services/<slug>` | Card + pop-up: description, "What It Covers" list, diagnosis & treatment, when to see a specialist, button, related conditions. Preview. |
| Conditions | Services page (all), Home (★ Featured), own page `/conditions/<slug>` | Same shape as services; the list block is headed "Common Symptoms". Related services. |
| Certificates | About slider | Image, title, institution, year, optional description. |
| Career Journey | About timeline | Year (or a short stage label) in English and Arabic, position, institution, description, icon, optional image. |
| Statistics | Home + About | Number, prefix, suffix, label, optional description, icon. 0 shows "—". |
| FAQs | Home | Question, answer. |
| Videos | Videos page (all), Home (★ Featured), 2 picked on Services | Cover image and video file are separate; or a YouTube/Vimeo link. |
| Articles | Articles page (newest first, then all others), Home (★ Featured), own page `/articles/<slug>` | Draft / Published / Archived. Rich text editor (headings, lists, bold, italic, links, quotes, images). |
| Why Choose Us Points | Home | Also editable inside Pages → Home → Why Choose. |
| Clinic Locations | Home ("Two Clinics Near You"), Contact page, footer | Address, hours, map link, optional image. With a map link the card opens the map; without one it shows the phone numbers. With two or more clinics the booking form asks which one. |
| Doctor Photo Gallery, Research Papers, Patient Reviews | About | Start empty; their sections stay hidden until they have visible items. |

Every collection: add, edit, delete, reorder (▲▼), hide/show, search and
filters (status, visibility, featured, category where relevant).

### Global Settings

| Screen | Controls |
|---|---|
| Navbar | Appointment button label + link, navigation links (also used by the mobile menu and footer). |
| Footer | Description, copyright line. |
| Final CTA | Heading, description, two buttons, optional background image + alt text, show/hide. |
| Contact Information | Main phone and an optional second phone (shown + tel: link), WhatsApp number, optional email, optional booking hours. Empty optional fields are hidden on the site. |
| Contact Form | Each field's label, placeholder and required/optional (including Preferred Clinic); error and success messages; WhatsApp message template with a live example (`{{clinic}}` inserts the chosen clinic). |
| Social Media | Platform, link, accessible name, order, visibility. |
| Buttons & Labels | All small shared text: Learn More, View All…, Booking times, form messages, footer headings, accessible names. |
| Website Settings | Doctor name, professional title, logo. |

### SEO

| Screen | Controls |
|---|---|
| Global SEO | Website title, website address (base of every canonical, sitemap and share link), default description, default share image, favicon, default language (hreflang x-default), site-wide index/follow. |
| Page SEO | Per page and language: SEO title, meta description, Open Graph title/description/image, X title/description/image, canonical override, index/follow. |
| Service / Condition SEO | Per item and language: SEO title, meta description, share image, canonical, index/follow. |
| Article SEO | As above plus Open Graph title/description. Article structured data is generated from the article. |

`sitemap.xml` and `robots.txt` are generated at every build from the CMS:
the six pages plus every visible service and condition and every published
article, in both languages, minus anything set to noindex or canonicalised
elsewhere. "Hide the whole site" in Global SEO empties the sitemap.

### Media Library

All files in Supabase Storage, with category, alt text (EN/AR), type, size,
upload date and **where each file is used**. Upload (category chosen first;
images, videos and PDFs go to their own buckets automatically), search,
filter by type and category, preview, replace in place (every page using the
file updates), delete (warns when the file is still used).

## Database

Migrations live in `supabase/migrations/` (0001–0021), numbered and run in order.
`0021_content.sql` loads the site's written content (it adds two optional
columns, `contact_settings.phone_2_display/phone_2_href` and
`career_items.year_ar`). It is generated from `/data` by
`npx tsx scripts/generate-content-migration.ts`; rerun that after changing
`/data` so a fresh database matches the fallback site. Every
table has `created_at`/`updated_at` (auto-stamped by `set_updated_at()`),
UUID primary keys (singletons use `id boolean = true`), and RLS enabled.

### Tables

| Table | Purpose | Key columns / relations |
|---|---|---|
| `profiles` | CMS users | `id` → `auth.users`, `role` admin/editor. First user becomes admin. |
| `media` | Every file | `bucket_id` + `storage_path` (uploaded) **or** `external_url` (bundled placeholder); `kind`, `category`, `alt_text_en/ar`, `file_size`, `uploaded_by` → profiles |
| `pages` | The six routes | `slug` unique ('' = home) |
| `page_sections` | Section instances | `page_id` → pages, `section_type` (unique per page), `display_order`, `is_visible`, `content` jsonb (bilingual copy, CTAs, media ids) |
| `page_seo` | SEO per page | `page_id` → pages (unique), OG/Twitter fields, image ids → media |
| `services`, `conditions` | Care items | `slug` unique, `icon`, bilingual title/descriptions, text[] blocks (details, benefits, treatment, additional), `image_id` → media, CTA, `is_active`, `is_featured`, `display_order` |
| `service_condition_links` | Related content | PK (`service_id` → services, `condition_id` → conditions), both ON DELETE CASCADE |
| `service_seo`, `condition_seo` | Item SEO | owner id (unique) → item, `og_image_id` → media, robots |
| `articles` | Articles | `slug` unique, `content_en/ar` jsonb (rich text), `status` draft/published/archived, `published_at`, `is_featured`, `image_id` → media |
| `article_seo` | Article SEO | `article_id` (unique), OG fields, robots |
| `statistics`, `certificates`, `career_items`, `faqs`, `trust_points` | Simple ordered collections | `display_order`, `is_active`, media ids where relevant |
| `videos` | Video library | `cover_media_id` and `video_media_id` (separate) → media, `external_url`, `is_featured` |
| `contact_locations` | Clinic branches | address, hours, `map_url`, `image_id` → media |
| `doctor_gallery`, `research_papers`, `reviews` | About page collections | media ids (photo, cover, PDF, icon) |
| `site_settings`, `navbar_settings`, `footer_settings`, `cta_settings`, `contact_settings`, `contact_form_settings` | Singletons | `id boolean = true` |
| `navigation_items`, `social_links` | Ordered global lists | `display_order`, `is_active` |
| `ui_labels` | Buttons & Labels | `key` (used by the code), `group_name`, `description`, `value_en/ar` |
| `site_rebuild_requests` | Rebuild log | `requested_at`, `source` (table or "manual"), `targets` |

All media foreign keys are `ON DELETE SET NULL`, so deleting a file leaves a
placeholder rather than breaking a card.

### Indexes

`display_order` on every ordered collection; `is_featured` (partial) on
services, conditions, videos and articles; `status` and `published_at` on
articles; `page_id` on page_sections; `condition_id` on
service_condition_links; `category` and `kind` on media; `requested_at` on
site_rebuild_requests. Unique: every `slug`, `pages.slug`,
`(page_id, section_type)`, each SEO table's owner id, `(bucket_id, storage_path)`.

### Row Level Security

`is_admin()` = the signed-in user has a `profiles` row (admin or editor).

| Data | Public (anon) can read | CMS users |
|---|---|---|
| Settings singletons, pages, page_seo, ui_labels, media metadata | all rows | read + write (ui_labels: update only — keys come from migrations) |
| Collections with `is_active` | visible rows only | everything |
| page_sections | visible sections only | everything |
| articles | `status = 'published'` only | everything |
| service_seo / condition_seo / article_seo | only while the item is visible / published | everything |
| service_condition_links | only between two visible items | everything |
| profiles | — | own row; admins see all. **Nobody** can change roles through the API. |
| site_rebuild_requests | — | read only (written by a security-definer function) |

Functions: `request_rebuild_now()` (CMS users only), `send_site_rebuild()`
and `request_site_rebuild()` (not callable through the API).

### Storage

| Bucket | Allowed | Max size |
|---|---|---|
| `media` | PNG, JPEG, WebP, SVG, GIF | 10 MB |
| `video-covers` | PNG, JPEG, WebP | 5 MB |
| `videos` | MP4, WebM, MOV | 500 MB |
| `documents` | PDF | 20 MB |

Every bucket is publicly readable (it serves a public website). Upload,
update and delete require `is_admin()`. The CMS also checks type, extension
and size before uploading, and shows upload progress.

## Verified

Tested end to end against Postgres 17 + PostgREST with these migrations:
anonymous visitors and signed-up non-CMS users can't write, upload, read
drafts, read hidden items' SEO or trigger rebuilds; editors can't promote
themselves; storage rejects wrong types and oversize files; saves trigger a
throttled rebuild. The CMS screens were driven in Chrome, the site rebuilt,
and every edit checked on the public pages.
