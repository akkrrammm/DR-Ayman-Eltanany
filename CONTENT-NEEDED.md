# Content needed from Dr. Ayman El-Tanany

Every page now has real copy in English and Arabic, built only from the facts
below. Nothing beyond them has been invented: no extra degrees, fellowships,
hospital posts, memberships, awards, success rates, reviews, addresses or
working hours. Where a fact is missing, the slot is left empty and hidden
rather than filled with a guess.

**Before launch:** the doctor (or someone medically qualified on his behalf)
should read and approve the medical copy in section 3, and the open questions
in section 2 should be answered.

Two places to enter content:

- **Before a CMS is connected:** edit the files in [data/](data/), named below.
  Every string has an English and an Arabic version.
- **After a CMS is connected** (see [SETUP.md](SETUP.md)): use `/admin`. The
  screen for each item is named below. The CMS then overrides the files.
  Migration `0021_content.sql` loads the same content into the database.

## 1. Verified facts used on the site

| Fact | Where it appears |
|---|---|
| Dr. Ayman El-Tanany (د. أيمن الطناني), Consultant Orthopedic Surgeon (استشاري جراحة العظام) | Navbar, footer, every hero, About, structured data |
| Specialties: orthopedic surgery, joint surgery, spine surgery, sports injuries, musculoskeletal conditions | Services, About, Home, structured data (`knowsAbout`) |
| 30 years of experience | Hero, statistics, About, "Why choose", career |
| About 6,500 successful operations (always shown as "about" / "حوالي" / "≈") | Hero, statistics, About, career |
| Graduate of Kasr Al Ainy Faculty of Medicine, Cairo University | About, "Why choose", career, structured data (`alumniOf`) |
| Has worked at Nasser Institute Hospital for Research and Treatment, Red Crescent Hospital, Agouza Hospital and Al Haram Hospital | About biography and career timeline, Home "Why choose", About search description |
| Clinics in Madinaty and in Shibin El Qanater, Qalyubia (town only) | Home "Two Clinics Near You", Contact, footer |
| Phones 0100 300 6307 and 0122 340 6728 | Hero panel, Contact, footer, clinic cards, structured data |

## 2. Still needed

| Needed | What the site does now | File | CMS screen |
|---|---|---|---|
| **Confirm WhatsApp is on 0100 300 6307.** The booking form sends its messages there | WhatsApp buttons and the form use that number | [data/contact.ts](data/contact.ts) | Settings → Contact |
| Street address of each clinic | Only the town is shown | [data/contact.ts](data/contact.ts) | Content → Clinic Locations |
| Google Maps link of each clinic | Cards show the phone numbers instead of "Open in Maps" | [data/contact.ts](data/contact.ts) | Content → Clinic Locations |
| Visiting days and hours of each clinic, and general booking hours | Hidden | [data/contact.ts](data/contact.ts) | Content → Clinic Locations; Settings → Contact |
| Which number belongs to which clinic, if they differ | Both numbers are shown for both clinics | [data/contact.ts](data/contact.ts) | Content → Clinic Locations |
| Email address | Hidden. The booking form offers WhatsApp or a phone call as the reply method (it has no email field) | [data/contact.ts](data/contact.ts) | Settings → Contact |
| Facebook, Instagram or YouTube accounts | Not shown (only phone and WhatsApp) | [data/contact.ts](data/contact.ts) | Settings → Social |
| Confirm the Arabic name spelling **د. أيمن الطناني** | Used everywhere | [data/site.ts](data/site.ts) | Settings → Website |
| Career details: his post and years at each of the four hospitals, and whether he still works at any of them | The timeline uses stage labels ("Kasr Al Ainy", "Hospitals", "30 Years", "Today") instead of years, and the hospitals are described as past experience only | [data/career.ts](data/career.ts) | Content → Career Journey |
| Certificates, with a scan of each | The section is hidden while empty | [data/certificates.ts](data/certificates.ts) | Content → Certificates |
| **Which procedures he performs** (for example joint replacement, arthroscopy, ACL reconstruction, spinal fixation) | The copy names conditions and the five specialties, never a specific operation. Procedure pages can be added once confirmed | [data/specialties.ts](data/specialties.ts) | Content → Services |
| Clinic policy: referral needed? remote consultations? | Not mentioned | [data/faq.ts](data/faq.ts) | Content → FAQs |
| Patient reviews, supplied **with each patient's consent** | The section is hidden while empty | [data/reviews.ts](data/reviews.ts) | Content → Reviews |
| Published research, if any | Hidden while empty | [data/research.ts](data/research.ts) | Content → Research Papers |
| Gallery photos, 3:4 | Hidden while empty | [data/doctorGallery.ts](data/doctorGallery.ts) | Content → Doctor Gallery |
| Introduction video (its cover is already set) | Shows "coming soon" on play | [data/doctorIntro.ts](data/doctorIntro.ts) | Pages → Home |
| The 11 videos, with durations | Titles and descriptions are written; each shows "coming soon". The covers are stock photos in the brand grade (the "Meet the doctor" cover is his own portrait) | [data/videos.ts](data/videos.ts) | Content → Videos |
| The clinic's own photos for services, conditions and articles, 4:3 (optional) | Free-licence Pexels stock photos in the brand grade, one per card. They illustrate the topic and don't show the doctor, his patients or his clinics. Sources: [docs/IMAGE-CREDITS.md](docs/IMAGE-CREDITS.md) | [data/specialties.ts](data/specialties.ts), [data/conditions.ts](data/conditions.ts), [data/articles.ts](data/articles.ts) | Content → each |
| Logo | Typographic name; the icons in `public/` are stand-ins | `public/` | Settings → Website → Logo; SEO → Global SEO → Favicon |

## 3. Copy to review and approve

This copy is general patient education, written without invented credentials,
but it appears under the doctor's name, so he should read it first.

| Copy | File | What to check |
|---|---|---|
| 6 specialties and their detail pages | [data/specialties.ts](data/specialties.ts) | Medical accuracy; that each area matches his practice |
| 8 conditions and their detail pages (symptoms, diagnosis and treatment, when to see a specialist) | [data/conditions.ts](data/conditions.ts) | Medical accuracy and the red-flag advice |
| 12 FAQ answers | [data/faq.ts](data/faq.ts) | Medical accuracy; recovery wording is deliberately general |
| 8 articles | [data/articles.ts](data/articles.ts) | Medical accuracy. No author is shown; add him as author once approved. The publish dates (October to December 2026) can be changed |
| Hero lines, "Why choose" points, statistics wording | [data/hero.ts](data/hero.ts), [data/trustPoints.ts](data/trustPoints.ts), [data/pages.ts](data/pages.ts), [data/stats.ts](data/stats.ts) | That he is comfortable standing behind them |
| Page titles and search descriptions | [lib/seo.ts](lib/seo.ts) | Wording only; they use the verified facts |

## 4. A lead to verify

One public listing appears to match the name. It is **not used anywhere on the
site**, because it is a single unconfirmed source and may not be the same person.
If the doctor confirms it, it can fill some of section 2:

- [Vezeeta: Dr. Ayman El-Tanany](https://www.vezeeta.com/en/dr/doctor-ayman-eltanany-orthopedics) lists a consultant in
  orthopedic, joint and spine surgery; a fellowship of the European Orthopedic
  Society; a consultant post at Heliopolis Specialized Hospital; and a clinic at
  All Season Mall, Madinaty.

## 5. Technical decisions

| Needed | Notes |
|---|---|
| **The real domain** | Links, canonicals, the sitemap and sharing previews use the temporary address `dr-ayman-eltanany.vercel.app`. Once the domain is live, change it in the CMS under **SEO → Global SEO → Website Address** (and `DEFAULT_SITE_URL` in [lib/seo.ts](lib/seo.ts), used only before Supabase is connected). For Hostinger, also update [public/.htaccess](public/.htaccess) |
| A Supabase project of its own | See [SETUP.md](SETUP.md). The CMS at `/admin` cannot sign in until this exists and the Vercel environment variables and deploy hook are set |
| Hostinger site and deploy secrets (only if moving off Vercel) | See [SETUP.md](SETUP.md), “Optional: Hostinger” |
