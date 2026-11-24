# Content needed from Dr. Ayman El-Tanany

The site is structurally complete, but almost nothing about the doctor is known
yet beyond the name and specialty. Nothing has been invented to fill the gaps:
missing facts are visibly marked, so a draft can never be mistaken for a claim.

**Do not publish until sections 1 to 3 are filled in and section 4 is approved.**

## How missing content is marked

| On the page | Meaning |
|---|---|
| `[Text in brackets]` | Real text needed |
| `—` on a statistic, certificate or career entry | Real number or year needed |
| `--:--` on a video | Real video needed |
| Abstract navy-and-terracotta illustration | Real photo needed |
| Link or button that goes nowhere | Real URL or file needed |

Two places to enter content:

- **Before a CMS is connected:** edit the files in [data/](data/), named below.
  Every string has an English and an Arabic version.
- **After a CMS is connected** (see [SETUP.md](SETUP.md)): use `/admin`. The
  screen for each item is named below. The CMS then overrides the files.

Reviews, the photo gallery and research start empty in the CMS on purpose. Each
section stays hidden until real entries are added, so their placeholders can
never be published.

## 1. Identity and contact details

| Needed | Where it appears | File | CMS screen |
|---|---|---|---|
| Exact professional title in both languages (consultant, specialist, professor…). Currently only "Orthopedic Surgeon" / "جراحة العظام" | Navbar, footer, Hero, Contact card | [data/site.ts](data/site.ts) | Settings → Website |
| Confirm the Arabic name spelling: **د. أيمن الطناني** | Everywhere | [data/site.ts](data/site.ts) | Settings → Website |
| Phone number | Hero, footer, Contact | [data/contact.ts](data/contact.ts) | Settings → Contact |
| WhatsApp number. **The contact form sends its messages here** | Hero, footer, Contact form | [data/contact.ts](data/contact.ts) | Settings → Contact |
| Email address | Footer, Contact | [data/contact.ts](data/contact.ts) | Settings → Contact |
| General booking hours | Footer, Contact | [data/contact.ts](data/contact.ts) | Settings → Contact |
| Each clinic: name, address, booking times, Google Maps link (any number of clinics; 2 cards shown now) | Footer, Contact | [data/contact.ts](data/contact.ts) | Content → Locations |
| Facebook and Instagram links (YouTube is also supported) | Hero, footer | [data/contact.ts](data/contact.ts) | Settings → Social |

## 2. Professional background

| Needed | Quantity shown now | File | CMS screen |
|---|---|---|---|
| Biography: position, medical education, surgical training, places of practice, academic and research activity, memberships, clinical focus | 2 paragraphs | [data/doctor.ts](data/doctor.ts) | Pages → About |
| Credentials summary on the Contact page call card | 1 line | [lib/cms/publicSections.ts](lib/cms/publicSections.ts) (`fallbackContactCta`) | Pages → Contact Us |
| Statistics: years of experience, procedures, patients treated, complex cases | 4 figures | [data/stats.ts](data/stats.ts) | Content → Statistics |
| Career milestones: year, title, institution, description | 6 | [data/career.ts](data/career.ts) | Content → Career Journey |
| Certificates: title, institution, year, and a scan of each | 7 | [data/certificates.ts](data/certificates.ts) | Content → Certificates |
| Published research: title, journal, year, short summary, cover image, PDF | 7 | [data/research.ts](data/research.ts) | Content → Research Papers |
| Patient reviews, supplied by the clinic **with each patient's consent** | 10 | [data/reviews.ts](data/reviews.ts) | Content → Reviews |
| Clinic policy: is a referral needed to book? Are remote consultations offered? | 2 FAQ answers | [data/faq.ts](data/faq.ts) | Content → FAQs |

Quantities are not fixed. Grids and sliders adapt to any number, and a section
can be left out if there is nothing real to show for it.

## 3. Photos, video and branding

| Needed | Used for | File | CMS screen |
|---|---|---|---|
| Wide portrait, roughly 16:9, doctor near the centre and clear space on the text side | Hero on all 6 pages | [data/hero.ts](data/hero.ts) | Pages → each page |
| Portrait, 3:4 (2 poses if possible) | About section, "Why choose" section | [data/doctor.ts](data/doctor.ts), [data/trustPoints.ts](data/trustPoints.ts) | Pages → About, Pages → Home |
| Photo, roughly 4:3 | Contact page call card | [lib/cms/publicSections.ts](lib/cms/publicSections.ts) | Pages → Contact Us |
| Gallery photos, 3:4 | About page slider (6 shown) | [data/doctorGallery.ts](data/doctorGallery.ts) | Content → Doctor Gallery |
| Introduction video and its cover | Home page | [data/doctorIntro.ts](data/doctorIntro.ts) | Pages → Home |
| Videos with portrait (9:16) covers and durations | Videos page (11), Home (5), Services (the last 2) | [data/videos.ts](data/videos.ts) | Content → Videos |
| Images, 4:3 | 6 services, 6 conditions, 7 articles | [data/specialties.ts](data/specialties.ts), [data/conditions.ts](data/conditions.ts), [data/articles.ts](data/articles.ts) | Content → each |
| Logo | Favicon set in `app/` (`icon.png` 480px, `apple-icon.png` 180px, `favicon.ico` 48px). The current set is a typographic stand-in | `app/` | |
| Social sharing image, 1200×630 (a photo of the doctor is ideal). The current one is text only | Link previews | `public/og-image-v2.jpg` | SEO → Pages |

## 4. Written copy to review and approve

This text is generic, not invented credentials, but it has not been written or
checked by the doctor. Medical statements in particular need a clinician's
review before they appear under the doctor's name.

| Copy | File | Why it needs review |
|---|---|---|
| The 6 services and their pop-up text | [data/specialties.ts](data/specialties.ts) | **Confirm each is actually offered.** The list is general orthopedics, including joint replacement and arthroscopy, and is a claim about the practice |
| The 6 conditions and their pop-up text | [data/conditions.ts](data/conditions.ts) | Medical content |
| The 8 factual FAQ answers, including recovery timelines | [data/faq.ts](data/faq.ts) | Medical content |
| The 7 articles and their publish dates | [data/articles.ts](data/articles.ts) | Medical content; the dates are placeholders. Also shared template text, so rewrite it before launch to avoid duplicate-content problems in search |
| The 11 video titles | [data/videos.ts](data/videos.ts) | These are suggested topics. No such videos exist yet |
| Headlines and marketing lines, such as "Precise Expertise", "With the Latest Medical Techniques" and the 5 "Why choose" points | [data/hero.ts](data/hero.ts), [data/trustPoints.ts](data/trustPoints.ts), [lib/cms/publicSections.ts](lib/cms/publicSections.ts) | The doctor should be comfortable standing behind them |
| Page titles and search descriptions | [lib/seo.ts](lib/seo.ts) | Update once the title and specialties are confirmed |

## 5. A lead to verify

One public listing appears to match the name. It is **not used anywhere on the
site**, because it is a single unconfirmed source and may not be the same person.
If the doctor confirms it, it is a useful start for sections 1 and 2:

- [Vezeeta: Dr. Ayman El-Tanany](https://www.vezeeta.com/en/dr/doctor-ayman-eltanany-orthopedics) lists a consultant in
  orthopedic, joint and spine surgery; a fellowship of the European Orthopedic
  Society; a consultant post at Heliopolis Specialized Hospital; and a clinic at
  All Season Mall, Madinaty.

## 6. Technical decisions

| Needed | Notes |
|---|---|
| **The real domain** | The site's links and sharing previews currently use the temporary address `dr-ayman-eltanany.vercel.app`, set in [lib/seo.ts](lib/seo.ts). [public/.htaccess](public/.htaccess) and `website_url` in `supabase/migrations/0004_global_settings.sql` and `0012_seed_data.sql` still say `dr-aymaneltanany.com`, an assumption that has not been checked or registered. Once the real domain is chosen, update all of them |
| A Supabase project of its own | See [SETUP.md](SETUP.md). The admin area cannot sign in until this exists |
| A GitHub repository of its own | Needed for deployment, and for the rebuild trigger in `supabase/migrations/0018_rebuild_trigger.sql` |
| Hostinger site and deploy secrets | See [SETUP.md](SETUP.md), section 8 |
