-- ============================================================================
-- 0020: The doctor's real photos replace the portrait placeholders
-- ============================================================================
-- Two studio portraits, prepared for each slot they fill (files in
-- public/images/doctor/, served by the site itself like the other bundled
-- images):
--
--   hero        2800x1600  every page's hero (doctor on the photo side)
--   hero-rtl    2800x1600  the same, composed for the Arabic layout
--   portrait     900x1200  Home → Why Choose
--   about        900x1200  About → About the Doctor
--   contact     1066x800   Contact → call-to-action card
--   intro-cover 1600x900   Home → Doctor Introduction video cover
--
-- Each section is only repointed while it still shows the original
-- placeholder, so a photo an admin already chose is never overwritten. In the
-- CMS they are ordinary Media Library files: replace them there at any time.

insert into public.media (id, external_url, file_name, mime_type, kind, category, alt_text_en, alt_text_ar, width, height) values
  ('20000000-0000-0000-0000-000000000060', '/images/doctor/ayman-eltanany-hero.webp', 'ayman-eltanany-hero.webp', 'image/webp', 'image', 'doctor',
   'Dr. Ayman El-Tanany, orthopedic surgeon', 'د. أيمن الطناني، جراحة العظام', 2800, 1600),
  ('20000000-0000-0000-0000-000000000061', '/images/doctor/ayman-eltanany-hero-rtl.webp', 'ayman-eltanany-hero-rtl.webp', 'image/webp', 'image', 'doctor',
   'Dr. Ayman El-Tanany, orthopedic surgeon', 'د. أيمن الطناني، جراحة العظام', 2800, 1600),
  ('20000000-0000-0000-0000-000000000062', '/images/doctor/ayman-eltanany-portrait.webp', 'ayman-eltanany-portrait.webp', 'image/webp', 'image', 'doctor',
   'Dr. Ayman El-Tanany, orthopedic surgeon', 'د. أيمن الطناني، جراحة العظام', 900, 1200),
  ('20000000-0000-0000-0000-000000000063', '/images/doctor/ayman-eltanany-about.webp', 'ayman-eltanany-about.webp', 'image/webp', 'image', 'doctor',
   'Dr. Ayman El-Tanany, orthopedic surgeon', 'د. أيمن الطناني، جراحة العظام', 900, 1200),
  ('20000000-0000-0000-0000-000000000064', '/images/doctor/ayman-eltanany-contact.webp', 'ayman-eltanany-contact.webp', 'image/webp', 'image', 'doctor',
   'Dr. Ayman El-Tanany, orthopedic surgeon', 'د. أيمن الطناني، جراحة العظام', 1066, 800),
  ('20000000-0000-0000-0000-000000000065', '/images/doctor/ayman-eltanany-intro-cover.webp', 'ayman-eltanany-intro-cover.webp', 'image/webp', 'image', 'doctor',
   'Dr. Ayman El-Tanany, introduction video', 'د. أيمن الطناني، فيديو تعريفي', 1600, 900)
on conflict (id) do nothing;

-- Every hero still on the placeholder: the composed photo for each direction,
-- with a focal point that keeps the face in frame on every screen width.
update public.page_sections
set content = content || jsonb_build_object(
  'image_id', '20000000-0000-0000-0000-000000000060',
  'image_rtl_id', '20000000-0000-0000-0000-000000000061',
  'image_position', '69% 30%',
  'image_alt', jsonb_build_object('en', 'Dr. Ayman El-Tanany, orthopedic surgeon', 'ar', 'د. أيمن الطناني، جراحة العظام')
)
where section_type = 'hero'
  and coalesce(content ->> 'image_id', '20000000-0000-0000-0000-000000000001') = '20000000-0000-0000-0000-000000000001';

update public.page_sections
set content = content || jsonb_build_object(
  'portrait_media_id', '20000000-0000-0000-0000-000000000062',
  'portrait_alt', jsonb_build_object('en', 'Dr. Ayman El-Tanany, orthopedic surgeon', 'ar', 'د. أيمن الطناني، جراحة العظام')
)
where section_type = 'why_trust'
  and coalesce(content ->> 'portrait_media_id', '20000000-0000-0000-0000-000000000002') = '20000000-0000-0000-0000-000000000002';

update public.page_sections
set content = content || jsonb_build_object(
  'image_id', '20000000-0000-0000-0000-000000000063',
  'image_alt', jsonb_build_object('en', 'Dr. Ayman El-Tanany, orthopedic surgeon', 'ar', 'د. أيمن الطناني، جراحة العظام')
)
where section_type = 'about_doctor'
  and coalesce(content ->> 'image_id', '20000000-0000-0000-0000-000000000003') = '20000000-0000-0000-0000-000000000003';

update public.page_sections
set content = content || jsonb_build_object(
  'image_id', '20000000-0000-0000-0000-000000000064',
  'image_alt', jsonb_build_object('en', 'Dr. Ayman El-Tanany, orthopedic surgeon', 'ar', 'د. أيمن الطناني، جراحة العظام')
)
where section_type = 'contact_cta'
  and coalesce(content ->> 'image_id', '20000000-0000-0000-0000-000000000001') = '20000000-0000-0000-0000-000000000001';

update public.page_sections
set content = content || jsonb_build_object(
  'video_cover_media_id', '20000000-0000-0000-0000-000000000065',
  'video_alt', jsonb_build_object('en', 'Dr. Ayman El-Tanany, introduction video', 'ar', 'د. أيمن الطناني، فيديو تعريفي')
)
where section_type = 'doctor_intro'
  and coalesce(content ->> 'video_cover_media_id', '20000000-0000-0000-0000-000000000004') = '20000000-0000-0000-0000-000000000004';
