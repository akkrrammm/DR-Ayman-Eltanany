-- ============================================================================
-- 0019: CMS completion — every visible element gets a controller
-- ============================================================================
-- Fills the gaps found by auditing the live site page by page against the
-- CMS:
--
--   1. trust_points            — the "Why choose" points become records
--   2. ui_labels               — shared button/link/label text (Learn More,
--                                View All Services, Booking times, ...)
--   3. service_condition_links — "related content" between services and
--                                conditions (many-to-many, real FKs)
--   4. services / conditions   — treatment + additional information blocks
--                                for the pop-up
--   5. cta_settings            — alt text for the optional background image
--   6. contact_locations       — optional location image (opens the map), and
--                                the two placeholder branches as real rows
--   7. SEO RLS                 — SEO rows of hidden services/conditions and
--                                unpublished articles are no longer public
--   8. about_doctor            — its button gets its own label + URL
--   9. site_settings           — website_url matches the live address
--  10. Rebuilds               — Vercel deploy hook support, a 30-second
--                                throttle, a log the dashboard can show, a
--                                manual "publish now" for admins, and
--                                triggers on every table the site reads
--
-- Safe to run on a database that already ran 0001–0018.

-- ----------------------------------------------------------------------------
-- 1. Trust points — the icon + title + description list in "Why choose"
-- ----------------------------------------------------------------------------
create table if not exists public.trust_points (
  id uuid primary key default gen_random_uuid(),
  icon text not null default 'experience',
  title_en text not null,
  title_ar text not null,
  description_en text not null default '',
  description_ar text not null default '',
  display_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.trust_points is
  'The points listed in the Home page''s "Why choose" section (Pages -> Home -> Why Trust). Ordered, individually hideable.';

create index if not exists trust_points_display_order_idx on public.trust_points (display_order);

drop trigger if exists set_trust_points_updated_at on public.trust_points;
create trigger set_trust_points_updated_at
  before update on public.trust_points
  for each row execute function public.set_updated_at();

alter table public.trust_points enable row level security;

drop policy if exists "Public can read active trust_points" on public.trust_points;
create policy "Public can read active trust_points"
  on public.trust_points for select
  using (is_active = true);

drop policy if exists "Admins can manage trust_points" on public.trust_points;
create policy "Admins can manage trust_points"
  on public.trust_points for all
  using (public.is_admin())
  with check (public.is_admin());

insert into public.trust_points (id, icon, title_en, title_ar, description_en, description_ar, display_order) values
  ('36000000-0000-0000-0000-000000000001', 'experience', 'Focused Orthopedic Care', 'رعاية متخصصة في جراحة العظام',
   'Dedicated to diagnosing and treating bone, joint and sports-related conditions.',
   'تركيز على تشخيص وعلاج حالات العظام والمفاصل والإصابات الرياضية.', 1),
  ('36000000-0000-0000-0000-000000000002', 'patient', 'Patient-Centered Care', 'رعاية تتمحور حول المريض',
   'Every treatment plan starts with truly listening to your story and goals.',
   'تبدأ كل خطة علاجية بالاستماع الحقيقي لقصتك وأهدافك.', 2),
  ('36000000-0000-0000-0000-000000000003', 'technique', 'Modern Treatment Techniques', 'تقنيات علاجية حديثة',
   'Minimally invasive and arthroscopic methods for faster, safer recovery.',
   'أساليب طفيفة التوغل وجراحة المناظير لتعافٍ أسرع وأكثر أمانًا.', 3),
  ('36000000-0000-0000-0000-000000000004', 'plan', 'Personalized Treatment Plans', 'خطط علاج مخصصة',
   'No two patients are alike — care is tailored to your body and lifestyle.',
   'لا يوجد مريضان متشابهان، لذا تُصمَّم الرعاية بما يناسب جسمك وأسلوب حياتك.', 4),
  ('36000000-0000-0000-0000-000000000005', 'safety', 'Precision and Safety', 'الدقة والأمان',
   'Rigorous surgical standards and post-operative monitoring at every step.',
   'معايير جراحية دقيقة ومتابعة حريصة بعد العملية في كل خطوة.', 5)
on conflict (id) do nothing;

-- ----------------------------------------------------------------------------
-- 2. UI labels — small shared text with no other home (button labels, link
--    labels, form messages, accessible names). One row per label; the `key`
--    is what the code looks up, so admins edit values but never add or
--    delete rows (no insert/delete policy — only migrations do that).
-- ----------------------------------------------------------------------------
create table if not exists public.ui_labels (
  key text primary key check (key ~ '^[a-z0-9_]+$'),
  group_name text not null,
  description text not null,
  value_en text not null,
  value_ar text not null,
  display_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

comment on table public.ui_labels is
  'Shared interface text (Global Settings -> Buttons & Labels). Keys are referenced by the site''s code; admins can change the wording, not add or remove keys.';
comment on column public.ui_labels.description is
  'Where the label appears, shown next to it in the CMS.';

drop trigger if exists set_ui_labels_updated_at on public.ui_labels;
create trigger set_ui_labels_updated_at
  before update on public.ui_labels
  for each row execute function public.set_updated_at();

alter table public.ui_labels enable row level security;

drop policy if exists "Public can read ui_labels" on public.ui_labels;
create policy "Public can read ui_labels"
  on public.ui_labels for select
  using (true);

drop policy if exists "Admins can update ui_labels" on public.ui_labels;
create policy "Admins can update ui_labels"
  on public.ui_labels for update
  using (public.is_admin())
  with check (public.is_admin());

insert into public.ui_labels (key, group_name, description, value_en, value_ar, display_order) values
  -- Cards and section buttons
  ('learn_more', 'Cards & section buttons', 'Link at the bottom of every service and condition card', 'Learn More', 'اعرف المزيد', 10),
  ('read_more', 'Cards & section buttons', 'Link at the bottom of every article card', 'Read More', 'اقرأ المزيد', 20),
  ('read_article', 'Cards & section buttons', 'Button on the large featured article (Articles page)', 'Read Article', 'اقرأ المقال', 30),
  ('view_all_services', 'Cards & section buttons', 'Button under the specialties cards (Home, About)', 'View All Services', 'عرض كل الخدمات', 40),
  ('explore_all_conditions', 'Cards & section buttons', 'Button under the conditions cards (Home)', 'Explore All Conditions', 'استكشف كل الحالات', 50),
  ('view_all_videos', 'Cards & section buttons', 'Button under the featured videos (Home)', 'View All Videos', 'عرض كل الفيديوهات', 60),
  ('view_all_articles', 'Cards & section buttons', 'Button under the featured articles (Home)', 'View All Articles', 'عرض كل المقالات', 70),
  ('call_us_now', 'Cards & section buttons', 'Phone tile in the contact panel under every page''s hero', 'Call us now', 'اتصل بنا الآن', 80),
  -- Pop-ups and detail pages
  ('key_benefits', 'Pop-ups & detail pages', 'Heading of the benefits list (service and condition pop-ups)', 'Key Benefits', 'أبرز المزايا', 110),
  ('treatment_info', 'Pop-ups & detail pages', 'Heading of the treatment information block (service and condition pop-ups)', 'Treatment', 'العلاج', 120),
  ('additional_info', 'Pop-ups & detail pages', 'Heading of the additional information block (service and condition pop-ups)', 'Additional Information', 'معلومات إضافية', 130),
  ('related_conditions', 'Pop-ups & detail pages', 'Heading of the related conditions list (service pop-up)', 'Related Conditions', 'حالات ذات صلة', 140),
  ('related_services', 'Pop-ups & detail pages', 'Heading of the related services list (condition pop-up)', 'Related Services', 'خدمات ذات صلة', 150),
  ('min_read', 'Pop-ups & detail pages', 'After the reading time on articles, e.g. "4 min read"', 'min read', 'دقائق قراءة', 160),
  ('video_coming_soon', 'Pop-ups & detail pages', 'Shown in the video player while a video has no file yet', 'Full video coming soon.', 'الفيديو الكامل قريبًا.', 170),
  ('close', 'Pop-ups & detail pages', 'Accessible name of every pop-up''s close button', 'Close', 'إغلاق', 180),
  ('back_to_services', 'Pop-ups & detail pages', 'Link back from a service or condition page', 'Back to Services', 'العودة إلى الخدمات', 190),
  ('back_to_articles', 'Pop-ups & detail pages', 'Link back from an article page', 'Back to Articles', 'العودة إلى المقالات', 200),
  -- Contact
  ('booking_times', 'Contact', 'Label before booking hours (Contact page, footer, location cards)', 'Booking times', 'مواعيد الحجز', 310),
  ('open_in_maps', 'Contact', 'Button on each clinic location card', 'Open in Maps', 'افتح في الخرائط', 320),
  ('reach_us_directly', 'Contact', 'Text next to the phone and WhatsApp buttons under the form', 'Or reach us directly', 'أو تواصل معنا مباشرة', 330),
  ('form_submit', 'Contact', 'Contact form submit button', 'Send via WhatsApp', 'إرسال عبر واتساب', 340),
  ('form_success_title', 'Contact', 'Title of the message shown after the form opens WhatsApp', 'Ready to Send', 'جاهز للإرسال', 350),
  ('form_required', 'Contact', 'Error under a required field left empty', 'This field is required.', 'هذا الحقل مطلوب.', 360),
  ('form_invalid_phone', 'Contact', 'Error under a phone number that is too short', 'Please enter a valid phone number.', 'يرجى إدخال رقم هاتف صحيح.', 370),
  ('contact_method_phone', 'Contact', 'Contact form: preferred contact method option', 'Phone Call', 'مكالمة هاتفية', 380),
  ('contact_method_whatsapp', 'Contact', 'Contact form: preferred contact method option', 'WhatsApp', 'واتساب', 390),
  ('contact_method_email', 'Contact', 'Contact form: preferred contact method option', 'Email', 'البريد الإلكتروني', 400),
  -- Footer
  ('footer_quick_links', 'Footer', 'Footer column heading', 'Quick Links', 'روابط سريعة', 510),
  ('footer_contact', 'Footer', 'Footer column heading', 'Get in Touch', 'تواصل معنا', 520),
  ('footer_follow', 'Footer', 'Footer column heading', 'Follow', 'تابعنا', 530),
  -- About page
  ('download_pdf', 'About page', 'Button on each research paper card', 'Download PDF', 'تحميل الملف', 610),
  ('view_published_paper', 'About page', 'Link on each research paper card', 'View Published Paper', 'عرض البحث المنشور', 620),
  ('previous_certificate', 'About page', 'Accessible name of the certificates slider''s back arrow', 'Previous certificate', 'الشهادة السابقة', 630),
  ('next_certificate', 'About page', 'Accessible name of the certificates slider''s next arrow', 'Next certificate', 'الشهادة التالية', 640),
  ('previous_photo', 'About page', 'Accessible name of the photo gallery''s back arrow', 'Previous photo', 'الصورة السابقة', 650),
  ('next_photo', 'About page', 'Accessible name of the photo gallery''s next arrow', 'Next photo', 'الصورة التالية', 660),
  -- Accessibility
  ('skip_to_content', 'Accessibility', 'Hidden link for keyboard users, first thing on every page', 'Skip to content', 'تخطَّ إلى المحتوى', 710),
  ('menu', 'Accessibility', 'Accessible name of the mobile menu button', 'Menu', 'القائمة', 720),
  ('play_video', 'Accessibility', 'Accessible name of every video play button, before the video title', 'Play video', 'تشغيل الفيديو', 730)
on conflict (key) do nothing;

-- ----------------------------------------------------------------------------
-- 3. Related content: services <-> conditions (many-to-many)
-- ----------------------------------------------------------------------------
create table if not exists public.service_condition_links (
  service_id uuid not null references public.services (id) on delete cascade,
  condition_id uuid not null references public.conditions (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (service_id, condition_id)
);

comment on table public.service_condition_links is
  'Which conditions a service treats. Shown as "Related Conditions" in a service''s pop-up and "Related Services" in a condition''s pop-up — one link, both directions. Starts empty: the current design shows no related items until an admin adds some.';

create index if not exists service_condition_links_condition_idx on public.service_condition_links (condition_id);

alter table public.service_condition_links enable row level security;

drop policy if exists "Public can read links between visible items" on public.service_condition_links;
create policy "Public can read links between visible items"
  on public.service_condition_links for select
  using (
    exists (select 1 from public.services s where s.id = service_id and s.is_active)
    and exists (select 1 from public.conditions c where c.id = condition_id and c.is_active)
  );

drop policy if exists "Admins can manage service_condition_links" on public.service_condition_links;
create policy "Admins can manage service_condition_links"
  on public.service_condition_links for all
  using (public.is_admin())
  with check (public.is_admin());

-- ----------------------------------------------------------------------------
-- 4. Pop-up blocks: treatment information and additional information
-- ----------------------------------------------------------------------------
alter table public.services
  add column if not exists treatment_info_en text[] not null default '{}',
  add column if not exists treatment_info_ar text[] not null default '{}',
  add column if not exists additional_info_en text[] not null default '{}',
  add column if not exists additional_info_ar text[] not null default '{}';

alter table public.conditions
  add column if not exists treatment_info_en text[] not null default '{}',
  add column if not exists treatment_info_ar text[] not null default '{}',
  add column if not exists additional_info_en text[] not null default '{}',
  add column if not exists additional_info_ar text[] not null default '{}';

comment on column public.services.treatment_info_en is
  'Optional "Treatment" block in the pop-up, one paragraph per item. Hidden while empty.';
comment on column public.services.additional_info_en is
  'Optional "Additional Information" block in the pop-up, one paragraph per item. Hidden while empty.';

create index if not exists services_is_featured_idx on public.services (is_featured) where is_featured = true;
create index if not exists conditions_is_featured_idx on public.conditions (is_featured) where is_featured = true;

-- ----------------------------------------------------------------------------
-- 5. Final CTA background image alt text
-- ----------------------------------------------------------------------------
alter table public.cta_settings
  add column if not exists background_image_alt_en text,
  add column if not exists background_image_alt_ar text;

-- ----------------------------------------------------------------------------
-- 6. Clinic location image — shown on the location card, which opens map_url
-- ----------------------------------------------------------------------------
alter table public.contact_locations
  add column if not exists image_id uuid references public.media (id) on delete set null,
  add column if not exists image_alt_en text,
  add column if not exists image_alt_ar text;

comment on column public.contact_locations.image_id is
  'Optional photo or map image for the location card. The whole card links to map_url. Without one, the card shows its drawn map pattern.';

-- The site used to fall back to two bracketed placeholder clinic cards while
-- this table was empty; it now shows exactly what the table holds, so the
-- same two placeholders become real rows the admin can fill in or replace.
insert into public.contact_locations (id, name_en, name_ar, address_en, address_ar, hours_en, hours_ar, map_url, display_order)
select * from (values
  ('42000000-0000-0000-0000-000000000001'::uuid, '[Clinic branch 1]', '[فرع العيادة ١]', '[Clinic address to be provided]', '[عنوان العيادة قيد الإضافة]', '[Booking times]', '[مواعيد الحجز]', '#', 1),
  ('42000000-0000-0000-0000-000000000002'::uuid, '[Clinic branch 2]', '[فرع العيادة ٢]', '[Clinic address to be provided]', '[عنوان العيادة قيد الإضافة]', '[Booking times]', '[مواعيد الحجز]', '#', 2)
) as seed (id, name_en, name_ar, address_en, address_ar, hours_en, hours_ar, map_url, display_order)
where not exists (select 1 from public.contact_locations);

-- ----------------------------------------------------------------------------
-- 7. SEO rows are public only while their item is
-- ----------------------------------------------------------------------------
drop policy if exists "Public can read service_seo" on public.service_seo;
create policy "Public can read service_seo of active services"
  on public.service_seo for select
  using (exists (select 1 from public.services s where s.id = service_id and s.is_active));

drop policy if exists "Public can read condition_seo" on public.condition_seo;
create policy "Public can read condition_seo of active conditions"
  on public.condition_seo for select
  using (exists (select 1 from public.conditions c where c.id = condition_id and c.is_active));

drop policy if exists "Public can read article_seo" on public.article_seo;
create policy "Public can read article_seo of published articles"
  on public.article_seo for select
  using (exists (select 1 from public.articles a where a.id = article_id and a.status = 'published'));

-- Every service, condition and article gets an SEO row, so the SEO screens
-- always have one to edit (new items get theirs from the CMS on save).
insert into public.service_seo (service_id)
  select id from public.services s where not exists (select 1 from public.service_seo x where x.service_id = s.id);
insert into public.condition_seo (condition_id)
  select id from public.conditions c where not exists (select 1 from public.condition_seo x where x.condition_id = c.id);
insert into public.article_seo (article_id)
  select id from public.articles a where not exists (select 1 from public.article_seo x where x.article_id = a.id);

-- ----------------------------------------------------------------------------
-- 8. About the Doctor: its button gets a CMS label and URL
-- ----------------------------------------------------------------------------
update public.page_sections
set content = content || '{"cta":{"label":{"en":"Book an Appointment","ar":"احجز موعدك"},"url":"/contact"}}'::jsonb
where section_type = 'about_doctor' and not (content ? 'cta');

-- ----------------------------------------------------------------------------
-- 9. Website URL: the canonical address every SEO URL is built from. The
--    seed assumed a domain that was never registered; the site is live on
--    Vercel. Only changes the untouched seed value.
-- ----------------------------------------------------------------------------
update public.site_settings
set website_url = 'https://dr-ayman-eltanany.vercel.app'
where website_url = 'https://dr-aymaneltanany.com';

-- ----------------------------------------------------------------------------
-- 10. Rebuilding the live site after CMS edits
-- ----------------------------------------------------------------------------
-- The public site is pre-rendered, so a save reaches visitors after a
-- rebuild. Configure one or both targets with Supabase Vault secrets (SQL
-- Editor):
--
--   Vercel (current host) — Project -> Settings -> Git -> Deploy Hooks:
--     select vault.create_secret('<deploy hook URL>', 'vercel_deploy_hook_url');
--
--   GitHub Actions (Hostinger workflow), optional:
--     select vault.create_secret('<fine-grained token, Actions: read & write>', 'github_rebuild_token');
--     select vault.create_secret('<owner>/<repo>', 'github_rebuild_repo');
--
-- Saves within 30 seconds of the previous request share one rebuild: a
-- build reads the CMS well after that, so no edit is left out, and a
-- reorder of ten rows doesn't start ten builds.

create table if not exists public.site_rebuild_requests (
  id bigint generated always as identity primary key,
  requested_at timestamptz not null default now(),
  source text not null,
  targets text[] not null default '{}',
  requested_by uuid
);

comment on table public.site_rebuild_requests is
  'One row per rebuild request sent to the host (Vercel deploy hook and/or GitHub Actions). source = the table whose change asked for it, or "manual". targets is empty when no hook is configured yet.';

create index if not exists site_rebuild_requests_requested_at_idx on public.site_rebuild_requests (requested_at desc);

alter table public.site_rebuild_requests enable row level security;

drop policy if exists "Admins can read site_rebuild_requests" on public.site_rebuild_requests;
create policy "Admins can read site_rebuild_requests"
  on public.site_rebuild_requests for select
  using (public.is_admin());
-- No write policies: only the security-definer functions below insert.

create extension if not exists pg_net;

-- Sends the requests and logs them. Not callable directly by API users.
create or replace function public.send_site_rebuild(source text, force boolean)
returns text[]
language plpgsql
security definer
set search_path = ''
as $$
declare
  hook_url text;
  gh_token text;
  gh_repo text;
  sent text[] := '{}';
begin
  if not force and exists (
    select 1 from public.site_rebuild_requests
    where requested_at > now() - interval '30 seconds'
  ) then
    return sent;
  end if;

  select decrypted_secret into hook_url from vault.decrypted_secrets where name = 'vercel_deploy_hook_url' limit 1;
  select decrypted_secret into gh_token from vault.decrypted_secrets where name = 'github_rebuild_token' limit 1;
  select decrypted_secret into gh_repo from vault.decrypted_secrets where name = 'github_rebuild_repo' limit 1;

  if hook_url is not null and hook_url like 'https://api.vercel.com/%' then
    perform net.http_post(url := hook_url, body := '{}'::jsonb);
    sent := array_append(sent, 'vercel');
  end if;

  if gh_token is not null and gh_repo is not null and gh_repo ~ '^[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+$' then
    perform net.http_post(
      url := 'https://api.github.com/repos/' || gh_repo || '/actions/workflows/deploy-hostinger.yml/dispatches',
      body := jsonb_build_object('ref', 'main'),
      headers := jsonb_build_object(
        'Authorization', 'Bearer ' || gh_token,
        'Accept', 'application/vnd.github+json',
        'X-GitHub-Api-Version', '2022-11-28',
        'User-Agent', 'supabase-site-rebuild',
        'Content-Type', 'application/json'
      )
    );
    sent := array_append(sent, 'github');
  end if;

  insert into public.site_rebuild_requests (source, targets, requested_by)
  values (source, sent, auth.uid());
  return sent;
end;
$$;

revoke all on function public.send_site_rebuild(text, boolean) from public, anon, authenticated;

create or replace function public.request_site_rebuild()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  perform public.send_site_rebuild(tg_table_name, false);
  return null;
exception when others then
  -- A failed rebuild request must never block or roll back a CMS save.
  raise warning 'request_site_rebuild failed: %', sqlerrm;
  return null;
end;
$$;

revoke all on function public.request_site_rebuild() from public, anon, authenticated;

-- "Publish now" in the CMS dashboard: admins only, never throttled.
create or replace function public.request_rebuild_now()
returns text[]
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'Only CMS users can request a rebuild.' using errcode = '42501';
  end if;
  return public.send_site_rebuild('manual', true);
end;
$$;

revoke all on function public.request_rebuild_now() from public, anon;
grant execute on function public.request_rebuild_now() to authenticated;

-- Every table the public site reads (lib/cms/public*.ts).
do $$
declare
  t text;
begin
  foreach t in array array[
    'article_seo', 'articles', 'career_items', 'certificates', 'condition_seo', 'conditions',
    'contact_form_settings', 'contact_locations', 'contact_settings', 'cta_settings',
    'doctor_gallery', 'faqs', 'footer_settings', 'media', 'navbar_settings', 'navigation_items',
    'page_sections', 'page_seo', 'pages', 'research_papers', 'reviews', 'service_condition_links',
    'service_seo', 'services', 'site_settings', 'social_links', 'statistics', 'trust_points',
    'ui_labels', 'videos'
  ] loop
    execute format('drop trigger if exists request_site_rebuild on public.%I', t);
    execute format(
      'create trigger request_site_rebuild after insert or update or delete on public.%I '
      'for each statement execute function public.request_site_rebuild()',
      t
    );
  end loop;
end $$;
