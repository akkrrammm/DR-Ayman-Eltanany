-- ============================================================================
-- 0012: Seed data — matches the site's bundled content in /data exactly
-- ============================================================================
-- Every row below uses a fixed, hand-assigned UUID (not gen_random_uuid())
-- so foreign keys can be written directly as plain literals instead of
-- chained CTEs — e.g. service #1's image_id is always
-- 20000000-0000-0000-0000-000000000010. This is seed-only; every row the
-- CMS creates afterward gets a normal random UUID as usual.
--
-- Numbering: 1xxx pages · 2xxx media · 3xxx services · 31xx conditions ·
-- 32xx certificates · 33xx career items · 34xx videos · 35xx articles.
--
-- Media rows point at the placeholder SVGs already shipped in /public —
-- see 0003's media_has_a_source note. Replacing any of them through the
-- CMS later is a normal upload; nothing else in this file needs to change.
--
-- [Bracketed] text and statistics of 0 are facts still to be supplied by the
-- doctor (see CONTENT-NEEDED.md). Replace them through the CMS.

-- ----------------------------------------------------------------------------
-- Global settings
-- ----------------------------------------------------------------------------
update public.site_settings set
  website_title = 'Dr. Ayman El-Tanany',
  website_url = 'https://dr-aymaneltanany.com',
  org_name_en = 'Dr. Ayman El-Tanany',
  org_name_ar = 'د. أيمن الطناني',
  doctor_credentials_en = 'Orthopedic Surgeon',
  doctor_credentials_ar = 'جراحة العظام',
  default_meta_description_en = 'Dr. Ayman El-Tanany is an orthopedic surgeon providing care for bone and joint conditions, from diagnosis through recovery.',
  default_meta_description_ar = 'د. أيمن الطناني، جراحة العظام. رعاية لحالات العظام والمفاصل من التشخيص وحتى التعافي.',
  default_language = 'en',
  default_robots = 'index,follow';

update public.navbar_settings set
  appointment_label_en = 'Book an Appointment',
  appointment_label_ar = 'احجز موعدك',
  appointment_url = '/contact';

update public.footer_settings set
  description_en = 'Precision orthopedic care, guided by modern medicine and genuine compassion.',
  description_ar = 'رعاية دقيقة لعظامك ومفاصلك، بأحدث الأساليب الطبية وبعناية إنسانية حقيقية.';

update public.cta_settings set
  heading_en = 'Take the First Step Toward Moving Freely Again',
  heading_ar = 'اتخذ خطوتك الأولى نحو الحركة الحرة من جديد',
  description_en = 'Whether it''s a nagging ache or a condition that needs surgical attention, Dr. Ayman El-Tanany is here to guide you through every step, with clarity and care.',
  description_ar = 'سواء كان الأمر ألمًا مزعجًا أو حالة تحتاج إلى تدخل جراحي، د. أيمن الطناني هنا لمرافقتك في كل خطوة، بوضوح واهتمام حقيقي.',
  primary_label_en = 'Book an Appointment', primary_label_ar = 'احجز موعدك', primary_url = '/contact',
  secondary_label_en = 'Contact Us', secondary_label_ar = 'تواصل معنا', secondary_url = '/contact',
  is_visible = true;

update public.contact_settings set
  phone_display = '[Phone number]',
  phone_href = 'tel:',
  whatsapp_number = '',
  email = '[Email address]',
  working_hours_en = '[Booking hours]',
  working_hours_ar = '[مواعيد الحجز]';

-- contact_form_settings keeps its 0004 defaults (already match the live form).

insert into public.navigation_items (id, label_en, label_ar, url, display_order) values
  ('40000000-0000-0000-0000-000000000001', 'Home', 'الرئيسية', '/', 1),
  ('40000000-0000-0000-0000-000000000002', 'About', 'عن الدكتور', '/about', 2),
  ('40000000-0000-0000-0000-000000000003', 'Services', 'الخدمات', '/services', 3),
  ('40000000-0000-0000-0000-000000000004', 'Videos', 'فيديوهات', '/videos', 4),
  ('40000000-0000-0000-0000-000000000005', 'Articles', 'مقالات', '/articles', 5),
  ('40000000-0000-0000-0000-000000000006', 'Contact Us', 'تواصل معنا', '/contact', 6);

insert into public.social_links (id, platform, label_en, label_ar, value, display_order) values
  ('41000000-0000-0000-0000-000000000001', 'phone', 'Call', 'اتصال', 'tel:', 1),
  ('41000000-0000-0000-0000-000000000002', 'whatsapp', 'WhatsApp', 'واتساب', 'https://wa.me/', 2),
  ('41000000-0000-0000-0000-000000000003', 'facebook', 'Facebook', 'فيسبوك', '#', 3),
  ('41000000-0000-0000-0000-000000000004', 'instagram', 'Instagram', 'إنستغرام', '#', 4);

-- ----------------------------------------------------------------------------
-- Media (placeholder assets, served from /public via external_url)
-- ----------------------------------------------------------------------------
insert into public.media (id, external_url, file_name, mime_type, kind, category, alt_text_en, alt_text_ar) values
  ('20000000-0000-0000-0000-000000000001', '/images/hero/doctor-hero-placeholder.svg', 'doctor-hero-placeholder.svg', 'image/svg+xml', 'image', 'doctor', 'Dr. Ayman El-Tanany, orthopedic surgeon, portrait placeholder', 'د. أيمن الطناني، جراحة العظام، صورة توضيحية مؤقتة'),
  ('20000000-0000-0000-0000-000000000002', '/images/trust/doctor-portrait-placeholder.svg', 'doctor-portrait-placeholder.svg', 'image/svg+xml', 'image', 'doctor', 'Portrait placeholder of Dr. Ayman El-Tanany', 'صورة توضيحية مؤقتة للدكتور أيمن الطناني'),
  ('20000000-0000-0000-0000-000000000003', '/images/about/doctor-about-placeholder.svg', 'doctor-about-placeholder.svg', 'image/svg+xml', 'image', 'doctor', 'Dr. Ayman El-Tanany, orthopedic surgeon, professional portrait placeholder', 'د. أيمن الطناني، جراحة العظام، صورة مهنية توضيحية مؤقتة'),
  ('20000000-0000-0000-0000-000000000004', '/images/video/introduction-video-placeholder.svg', 'introduction-video-placeholder.svg', 'image/svg+xml', 'image', 'doctor', 'Introductory video placeholder thumbnail', 'صورة مصغرة مؤقتة للفيديو التعريفي'),
  -- services
  ('20000000-0000-0000-0000-000000000010', '/images/specialties/specialty-knee-placeholder.svg', 'specialty-knee-placeholder.svg', 'image/svg+xml', 'image', 'services', 'Knee surgery specialty illustration', 'توضيح تخصص جراحة الركبة'),
  ('20000000-0000-0000-0000-000000000011', '/images/specialties/specialty-hip-placeholder.svg', 'specialty-hip-placeholder.svg', 'image/svg+xml', 'image', 'services', 'Hip surgery specialty illustration', 'توضيح تخصص جراحة الحوض'),
  ('20000000-0000-0000-0000-000000000012', '/images/specialties/specialty-shoulder-placeholder.svg', 'specialty-shoulder-placeholder.svg', 'image/svg+xml', 'image', 'services', 'Shoulder surgery specialty illustration', 'توضيح تخصص جراحة الكتف'),
  ('20000000-0000-0000-0000-000000000013', '/images/specialties/specialty-joint-placeholder.svg', 'specialty-joint-placeholder.svg', 'image/svg+xml', 'image', 'services', 'Joint replacement specialty illustration', 'توضيح تخصص استبدال المفاصل'),
  ('20000000-0000-0000-0000-000000000014', '/images/specialties/specialty-sports-placeholder.svg', 'specialty-sports-placeholder.svg', 'image/svg+xml', 'image', 'services', 'Sports injury specialty illustration', 'توضيح تخصص إصابات الملاعب'),
  ('20000000-0000-0000-0000-000000000015', '/images/specialties/specialty-arthroscopy-placeholder.svg', 'specialty-arthroscopy-placeholder.svg', 'image/svg+xml', 'image', 'services', 'Arthroscopic surgery specialty illustration', 'توضيح تخصص جراحة المناظير'),
  -- conditions
  ('20000000-0000-0000-0000-000000000020', '/images/conditions/condition-knee-placeholder.svg', 'condition-knee-placeholder.svg', 'image/svg+xml', 'image', 'conditions', 'Knee pain condition illustration', 'توضيح حالة ألم الركبة'),
  ('20000000-0000-0000-0000-000000000021', '/images/conditions/condition-back-placeholder.svg', 'condition-back-placeholder.svg', 'image/svg+xml', 'image', 'conditions', 'Back pain condition illustration', 'توضيح حالة ألم الظهر'),
  ('20000000-0000-0000-0000-000000000022', '/images/conditions/condition-shoulder-placeholder.svg', 'condition-shoulder-placeholder.svg', 'image/svg+xml', 'image', 'conditions', 'Shoulder pain condition illustration', 'توضيح حالة ألم الكتف'),
  ('20000000-0000-0000-0000-000000000023', '/images/conditions/condition-neck-placeholder.svg', 'condition-neck-placeholder.svg', 'image/svg+xml', 'image', 'conditions', 'Neck pain condition illustration', 'توضيح حالة ألم الرقبة'),
  ('20000000-0000-0000-0000-000000000024', '/images/conditions/condition-joint-placeholder.svg', 'condition-joint-placeholder.svg', 'image/svg+xml', 'image', 'conditions', 'Joint pain condition illustration', 'توضيح حالة ألم المفاصل'),
  ('20000000-0000-0000-0000-000000000025', '/images/conditions/condition-sports-placeholder.svg', 'condition-sports-placeholder.svg', 'image/svg+xml', 'image', 'conditions', 'Sports injury condition illustration', 'توضيح حالة الإصابات الرياضية'),
  -- certificates
  ('20000000-0000-0000-0000-000000000030', '/images/certificates/certificate-placeholder-01.svg', 'certificate-placeholder-01.svg', 'image/svg+xml', 'image', 'certificates', 'Certificate placeholder', 'صورة توضيحية مؤقتة لشهادة'),
  ('20000000-0000-0000-0000-000000000031', '/images/certificates/certificate-placeholder-02.svg', 'certificate-placeholder-02.svg', 'image/svg+xml', 'image', 'certificates', 'Certificate placeholder', 'صورة توضيحية مؤقتة لشهادة'),
  ('20000000-0000-0000-0000-000000000032', '/images/certificates/certificate-placeholder-03.svg', 'certificate-placeholder-03.svg', 'image/svg+xml', 'image', 'certificates', 'Certificate placeholder', 'صورة توضيحية مؤقتة لشهادة'),
  ('20000000-0000-0000-0000-000000000033', '/images/certificates/certificate-placeholder-04.svg', 'certificate-placeholder-04.svg', 'image/svg+xml', 'image', 'certificates', 'Certificate placeholder', 'صورة توضيحية مؤقتة لشهادة'),
  ('20000000-0000-0000-0000-000000000034', '/images/certificates/certificate-placeholder-05.svg', 'certificate-placeholder-05.svg', 'image/svg+xml', 'image', 'certificates', 'Certificate placeholder', 'صورة توضيحية مؤقتة لشهادة'),
  ('20000000-0000-0000-0000-000000000035', '/images/certificates/certificate-placeholder-01.svg', 'certificate-placeholder-01.svg', 'image/svg+xml', 'image', 'certificates', 'Certificate placeholder', 'صورة توضيحية مؤقتة لشهادة'),
  ('20000000-0000-0000-0000-000000000036', '/images/certificates/certificate-placeholder-02.svg', 'certificate-placeholder-02.svg', 'image/svg+xml', 'image', 'certificates', 'Certificate placeholder', 'صورة توضيحية مؤقتة لشهادة'),
  -- video covers
  ('20000000-0000-0000-0000-000000000040', '/images/videos/video-placeholder-01.svg', 'video-placeholder-01.svg', 'image/svg+xml', 'image', 'videos', 'Knee replacement video thumbnail', 'صورة مصغرة لفيديو استبدال الركبة'),
  ('20000000-0000-0000-0000-000000000041', '/images/videos/video-placeholder-02.svg', 'video-placeholder-02.svg', 'image/svg+xml', 'image', 'videos', 'Sports injury recovery video thumbnail', 'صورة مصغرة لفيديو التعافي من الإصابات الرياضية'),
  ('20000000-0000-0000-0000-000000000042', '/images/videos/video-placeholder-03.svg', 'video-placeholder-03.svg', 'image/svg+xml', 'image', 'videos', 'Arthroscopic surgery video thumbnail', 'صورة مصغرة لفيديو جراحة المناظير'),
  ('20000000-0000-0000-0000-000000000043', '/images/videos/video-placeholder-01.svg', 'video-placeholder-01.svg', 'image/svg+xml', 'image', 'videos', 'Hip arthritis video thumbnail', 'صورة مصغرة لفيديو التهاب مفصل الحوض'),
  ('20000000-0000-0000-0000-000000000044', '/images/videos/video-placeholder-02.svg', 'video-placeholder-02.svg', 'image/svg+xml', 'image', 'videos', 'Rotator cuff video thumbnail', 'صورة مصغرة لفيديو الكفة المدورة'),
  ('20000000-0000-0000-0000-000000000045', '/images/videos/video-placeholder-03.svg', 'video-placeholder-03.svg', 'image/svg+xml', 'image', 'videos', 'Physiotherapy video thumbnail', 'صورة مصغرة لفيديو العلاج الطبيعي'),
  ('20000000-0000-0000-0000-000000000046', '/images/videos/video-placeholder-07.svg', 'video-placeholder-07.svg', 'image/svg+xml', 'image', 'videos', 'Neck pain video thumbnail', 'صورة مصغرة لفيديو ألم الرقبة'),
  ('20000000-0000-0000-0000-000000000047', '/images/videos/video-placeholder-08.svg', 'video-placeholder-08.svg', 'image/svg+xml', 'image', 'videos', 'Chronic back pain video thumbnail', 'صورة مصغرة لفيديو ألم الظهر المزمن'),
  ('20000000-0000-0000-0000-000000000048', '/images/videos/video-placeholder-09.svg', 'video-placeholder-09.svg', 'image/svg+xml', 'image', 'videos', 'Pre-surgery preparation video thumbnail', 'صورة مصغرة لفيديو التحضير قبل الجراحة'),
  ('20000000-0000-0000-0000-000000000057', '/images/videos/video-placeholder-07.svg', 'video-placeholder-07.svg', 'image/svg+xml', 'image', 'videos', 'Doctor introduction video thumbnail', 'صورة مصغرة للفيديو التعريفي بالدكتور'),
  ('20000000-0000-0000-0000-000000000058', '/images/videos/video-placeholder-08.svg', 'video-placeholder-08.svg', 'image/svg+xml', 'image', 'videos', 'Clinic video thumbnail', 'صورة مصغرة لفيديو العيادة'),
  -- articles
  ('20000000-0000-0000-0000-000000000050', '/images/articles/article-placeholder-01.svg', 'article-placeholder-01.svg', 'image/svg+xml', 'image', 'articles', 'Knee specialist article cover', 'غلاف مقال أخصائي الركبة'),
  ('20000000-0000-0000-0000-000000000051', '/images/articles/article-placeholder-02.svg', 'article-placeholder-02.svg', 'image/svg+xml', 'image', 'articles', 'Joint replacement recovery article cover', 'غلاف مقال التعافي من استبدال المفصل'),
  ('20000000-0000-0000-0000-000000000052', '/images/articles/article-placeholder-03.svg', 'article-placeholder-03.svg', 'image/svg+xml', 'image', 'articles', 'Sports injury prevention article cover', 'غلاف مقال الوقاية من الإصابات الرياضية'),
  ('20000000-0000-0000-0000-000000000053', '/images/articles/article-placeholder-01.svg', 'article-placeholder-01.svg', 'image/svg+xml', 'image', 'articles', 'Arthroscopy vs open surgery article cover', 'غلاف مقال المنظار مقابل الجراحة المفتوحة'),
  ('20000000-0000-0000-0000-000000000054', '/images/articles/article-placeholder-02.svg', 'article-placeholder-02.svg', 'image/svg+xml', 'image', 'articles', 'Spine care at a desk job article cover', 'غلاف مقال العناية بالعمود الفقري في العمل المكتبي'),
  ('20000000-0000-0000-0000-000000000055', '/images/articles/article-placeholder-03.svg', 'article-placeholder-03.svg', 'image/svg+xml', 'image', 'articles', 'Shoulder replacement article cover', 'غلاف مقال استبدال مفصل الكتف'),
  ('20000000-0000-0000-0000-000000000056', '/images/articles/article-placeholder-01.svg', 'article-placeholder-01.svg', 'image/svg+xml', 'image', 'articles', 'ACL tears in young athletes article cover', 'غلاف مقال إصابات الرباط الصليبي لدى الرياضيين الصغار');

-- ----------------------------------------------------------------------------
-- Pages
-- ----------------------------------------------------------------------------
insert into public.pages (id, slug, name_en, name_ar, display_order) values
  ('10000000-0000-0000-0000-000000000001', '', 'Home', 'الرئيسية', 1),
  ('10000000-0000-0000-0000-000000000002', 'about', 'About Dr. Ayman El-Tanany', 'عن د. أيمن الطناني', 2),
  ('10000000-0000-0000-0000-000000000003', 'services', 'Services', 'الخدمات', 3),
  ('10000000-0000-0000-0000-000000000004', 'videos', 'Videos', 'فيديوهات', 4),
  ('10000000-0000-0000-0000-000000000005', 'articles', 'Articles', 'مقالات', 5),
  ('10000000-0000-0000-0000-000000000006', 'contact', 'Contact Us', 'تواصل معنا', 6);

-- ----------------------------------------------------------------------------
-- Page sections
-- ----------------------------------------------------------------------------
-- HOME -------------------------------------------------------------------
insert into public.page_sections (page_id, section_type, display_order, content) values
('10000000-0000-0000-0000-000000000001', 'hero', 1, '{"eyebrow":{"en":"Orthopedic Surgeon","ar":"جراحة العظام"},"headline":{"en":"Precise Expertise.. Better Movement","ar":"خبرة دقيقة.. حركة أفضل"},"headlineAccent":{"en":"With the Latest Medical Techniques","ar":"بأحدث التقنيات الطبية"},"description":{"en":"Dr. Ayman El-Tanany provides orthopedic surgical care focused on helping patients regain mobility and return to their daily lives with greater comfort, from diagnosis through recovery.","ar":"رعاية جراحية في العظام مع د. أيمن الطناني، تساعد المريض على استعادة حركته والعودة إلى حياته بشكل أفضل، بدءًا من التشخيص وحتى مرحلة التعافي."},"image_id":"20000000-0000-0000-0000-000000000001","image_position":"center 82%","primaryCta":{"label":{"en":"Book an Appointment","ar":"احجز موعدك"},"url":"/contact"},"secondaryCta":{"label":{"en":"Explore Services","ar":"استكشف الخدمات"},"url":"/services"}}'::jsonb),
('10000000-0000-0000-0000-000000000001', 'statistics_intro', 2, '{}'::jsonb),
('10000000-0000-0000-0000-000000000001', 'doctor_intro', 3, '{"eyebrow":{"en":"Meet Your Surgeon","ar":"تعرف على طبيبك"},"heading":{"en":"A Surgeon Who Puts Your Recovery First","ar":"جراح يضع تعافيك في المقدمة"},"paragraph":{"en":"Dr. Ayman El-Tanany provides care based on precision and attention to each patient''s needs, with a treatment plan tailored to every condition.","ar":"رعاية د. أيمن الطناني تقوم على الدقة والاهتمام باحتياجات كل مريض، مع وضع خطة مناسبة لكل حالة."},"supporting":{"en":"From accurate diagnosis to full recovery, every case is approached with the plan best suited to it, combining modern techniques with careful surgical judgment.","ar":"من التشخيص الدقيق حتى التعافي الكامل، يتم اختيار النهج المناسب لكل حالة، بالاعتماد على التقنيات الحديثة والتقييم الجراحي الدقيق."},"cta":{"label":{"en":"Learn More About Dr. Ayman El-Tanany","ar":"تعرف أكثر على د. أيمن الطناني"},"url":"/about"},"video_cover_media_id":"20000000-0000-0000-0000-000000000004","video_media_id":null,"video_alt":{"en":"Introductory video placeholder thumbnail","ar":"صورة مصغرة مؤقتة للفيديو التعريفي"}}'::jsonb),
('10000000-0000-0000-0000-000000000001', 'specialties_intro', 4, '{"eyebrow":{"en":"Areas of Expertise","ar":"مجالات الخبرة"},"title":{"en":"Specialized Areas in Orthopedic Surgery","ar":"تخصصات دقيقة في جراحة العظام"},"description":{"en":"Orthopedic care covering a wide range of conditions, from sports injuries to joint problems that need surgical attention.","ar":"رعاية في جراحة العظام تشمل مختلف الحالات، من الإصابات الرياضية إلى مشكلات المفاصل التي تحتاج إلى تدخل جراحي."}}'::jsonb),
('10000000-0000-0000-0000-000000000001', 'conditions_intro', 5, '{"eyebrow":{"en":"Find Your Treatment","ar":"ابحث عن علاجك"},"title":{"en":"What Is Affecting Your Mobility?","ar":"ما الذي يؤثر على حركتك؟"},"description":{"en":"From symptoms to diagnosis, we help you find the approach that best suits your condition.","ar":"من الأعراض إلى التشخيص، نساعدك على الوصول إلى الخطة الأنسب لحالتك."}}'::jsonb),
('10000000-0000-0000-0000-000000000001', 'why_trust', 6, '{"eyebrow":{"en":"Why Choose Us","ar":"لماذا تختارنا"},"heading":{"en":"Why Is Dr. Ayman El-Tanany the Right Choice for You?","ar":"لماذا د. أيمن الطناني خيارك المناسب؟"},"description":{"en":"Precision in every procedure, clarity at every step, and genuine care for your results.","ar":"رعاية جراحية تجمع بين الدقة والوضوح والاهتمام الحقيقي بكل حالة."},"portrait_media_id":"20000000-0000-0000-0000-000000000002","portrait_alt":{"en":"Portrait placeholder of Dr. Ayman El-Tanany","ar":"صورة توضيحية مؤقتة للدكتور أيمن الطناني"}}'::jsonb),
('10000000-0000-0000-0000-000000000001', 'featured_videos_intro', 7, '{"eyebrow":{"en":"Watch & Learn","ar":"شاهد وتعرف"},"title":{"en":"Explore Our Specialties Up Close","ar":"تعرّف على تخصصاتنا عن قرب"},"description":{"en":"Simple Explanations of Key Orthopedic Topics with Dr. Ayman El-Tanany","ar":"شرح مبسط لأهم موضوعات العظام والمفاصل مع د. أيمن الطناني"}}'::jsonb),
('10000000-0000-0000-0000-000000000001', 'faq_intro', 8, '{"eyebrow":{"en":"Have Questions?","ar":"لديك أسئلة؟"},"title":{"en":"Your Guide to Bone and Joint Health","ar":"دليلك لفهم صحة عظامك ومفاصلك"},"description":{"en":"Your guide to the essential information before your first visit.","ar":"دليلك لأهم المعلومات قبل الزيارة الأولى."}}'::jsonb),
('10000000-0000-0000-0000-000000000001', 'featured_articles_intro', 9, '{"eyebrow":{"en":"From the Blog","ar":"من المدونة"},"title":{"en":"From Our Expertise to Your Knowledge","ar":"من خبرتنا.. إلى معرفتك"},"description":{"en":"Simple medical tips for better bone and joint health.","ar":"نصائح طبية مبسطة للعناية بصحة العظام والمفاصل."}}'::jsonb);

-- ABOUT --------------------------------------------------------------------
-- reviews_intro, doctor_gallery_intro and research_intro only show once their
-- own tables have rows (they start empty — see 0014 and 0016).
insert into public.page_sections (page_id, section_type, display_order, content) values
('10000000-0000-0000-0000-000000000002', 'hero', 1, '{"eyebrow":{"en":"About the Surgeon","ar":"عن الجراح"},"headline":{"en":"Specialized Expertise in Orthopedic Surgery","ar":"خبرة متخصصة في جراحة العظام"},"headlineAccent":{"en":"Precision That Makes a Difference","ar":"ودقة تُحدث فرقًا"},"description":{"en":"Dr. Ayman El-Tanany combines surgical precision, modern techniques and personalized care, focused on accurate diagnosis and a tailored approach for every case.","ar":"رعاية د. أيمن الطناني تجمع بين الدقة الجراحية والتقنيات الحديثة والاهتمام بكل مريض، مع الحرص على الوصول إلى تشخيص دقيق وخطة مناسبة لكل حالة."},"image_id":"20000000-0000-0000-0000-000000000001","image_position":"center 82%","primaryCta":{"label":{"en":"Book an Appointment","ar":"احجز موعدك"},"url":"/contact"},"secondaryCta":{"label":{"en":"Contact Us","ar":"تواصل معنا"},"url":"/contact"}}'::jsonb),
('10000000-0000-0000-0000-000000000002', 'about_doctor', 2, '{"eyebrow":{"en":"Meet Dr. Ayman El-Tanany","ar":"تعرف على د. أيمن الطناني"},"heading":{"en":"Precise Surgical Expertise.. Care That Begins with Your Needs","ar":"خبرة جراحية دقيقة.. واهتمام يبدأ من احتياجاتك"},"paragraphs":{"en":["Dr. Ayman El-Tanany is an orthopedic surgeon. [Biography to be provided: current position, medical education, surgical training and places of practice.]","[To be provided: academic and research activity, professional memberships and areas of clinical focus.]"],"ar":["د. أيمن الطناني متخصص في جراحة العظام. [السيرة المهنية قيد الإضافة: المنصب الحالي، والتعليم الطبي، والتدريب الجراحي، وأماكن الممارسة.]","[قيد الإضافة: النشاط الأكاديمي والبحثي، والعضويات المهنية، ومجالات الاهتمام السريري.]"]},"supportingStatement":{"en":"Every plan begins with understanding your condition and needs, because the best care is the one that fits you and your lifestyle.","ar":"كل خطة تبدأ بفهم حالتك واحتياجاتك، لأن الرعاية الأفضل هي التي تناسبك وتنسجم مع أسلوب حياتك."},"image_id":"20000000-0000-0000-0000-000000000003","image_alt":{"en":"Dr. Ayman El-Tanany, orthopedic surgeon, professional portrait placeholder","ar":"د. أيمن الطناني، جراحة العظام، صورة مهنية توضيحية مؤقتة"}}'::jsonb),
('10000000-0000-0000-0000-000000000002', 'certificates_intro', 3, '{"eyebrow":{"en":"Credentials","ar":"المؤهلات"},"title":{"en":"Academic Background","ar":"المسيرة الأكاديمية"},"description":{"en":"Medical degrees, certifications and professional training.","ar":"الشهادات الطبية والمؤهلات والتدريب المهني."}}'::jsonb),
('10000000-0000-0000-0000-000000000002', 'statistics_intro', 4, '{}'::jsonb),
('10000000-0000-0000-0000-000000000002', 'career_intro', 5, '{"eyebrow":{"en":"The Journey","ar":"المسيرة المهنية"},"title":{"en":"Specialized Expertise.. Precision at Every Step","ar":"خبرة متخصصة.. ودقة في كل خطوة"},"description":{"en":"A professional journey combining surgical precision, scientific knowledge and personalized care for every case.","ar":"رحلة مهنية تجمع بين الدقة الجراحية والمعرفة العلمية والاهتمام بكل حالة."}}'::jsonb),
('10000000-0000-0000-0000-000000000002', 'specialties_intro', 6, '{"eyebrow":{"en":"Areas of Expertise","ar":"مجالات الخبرة"},"title":{"en":"Specialized Expertise in Orthopedic Surgery","ar":"خبرات متخصصة في جراحة العظام"},"description":{"en":"Orthopedic care covering a wide range of conditions and injuries, from sports injuries to joint problems that need surgical attention.","ar":"رعاية في جراحة العظام تشمل مختلف الحالات والإصابات، من إصابات الملاعب إلى مشكلات المفاصل التي تحتاج إلى تدخل جراحي."}}'::jsonb),
('10000000-0000-0000-0000-000000000002', 'reviews_intro', 7, '{"eyebrow":{"en":"Patient Stories","ar":"آراء المرضى"},"title":{"en":"What Our Patients Say","ar":"ماذا يقول مرضانا"},"description":{"en":"Real experiences from patients treated by Dr. Ayman El-Tanany.","ar":"تجارب حقيقية لمرضى تمت معالجتهم على يد د. أيمن الطناني."}}'::jsonb),
('10000000-0000-0000-0000-000000000002', 'doctor_gallery_intro', 8, '{"eyebrow":{"en":"In Pictures","ar":"بالصور"},"title":{"en":"Moments from Dr. Ayman El-Tanany''s Journey","ar":"لحظات من رحلة د. أيمن الطناني"},"description":{"en":"Highlights from Dr. Ayman El-Tanany''s Medical Career","ar":"لقطات من مسيرة د. أيمن الطناني المهنية"}}'::jsonb),
('10000000-0000-0000-0000-000000000002', 'research_intro', 9, '{"eyebrow":{"en":"Academic Contributions","ar":"الإسهامات العلمية"},"title":{"en":"Scientific Studies & Research","ar":"الدراسات والأبحاث العلمية"},"description":{"en":"Published research advancing clinical practice in orthopedic surgery.","ar":"أبحاث منشورة تدعم تطوّر الممارسات الطبية في جراحة العظام."}}'::jsonb);

-- SERVICES -------------------------------------------------------------------
insert into public.page_sections (page_id, section_type, display_order, content) values
('10000000-0000-0000-0000-000000000003', 'hero', 1, '{"eyebrow":{"en":"Services & Conditions","ar":"الخدمات والحالات"},"headline":{"en":"Precise Surgery","ar":"جراحة دقيقة"},"headlineAccent":{"en":"That Starts with Understanding Your Condition and Needs","ar":"تبدأ من فهم حالتك"},"description":{"en":"From specialized surgeries to common orthopedic conditions, explore the key services and procedures offered by Dr. Ayman El-Tanany in orthopedic surgery.","ar":"من الجراحات المتخصصة إلى الحالات الشائعة، تعرّف على أبرز الخدمات والإجراءات في عيادة د. أيمن الطناني لجراحة العظام."},"image_id":"20000000-0000-0000-0000-000000000001","image_position":"center 82%","primaryCta":{"label":{"en":"Book an Appointment","ar":"احجز موعدك"},"url":"/contact"},"secondaryCta":{"label":{"en":"Explore Services","ar":"استكشف الخدمات"},"url":"/services"}}'::jsonb),
('10000000-0000-0000-0000-000000000003', 'specialties_intro', 2, '{"eyebrow":{"en":"Areas of Expertise","ar":"مجالات الخبرة"},"title":{"en":"Specialized Areas of Orthopedic Surgery","ar":"تخصصات دقيقة في جراحة العظام"},"description":{"en":"Orthopedic surgery services, ranging from sports injury management to joint procedures and complex surgical cases.","ar":"خدمات جراحة العظام، من التعامل مع الإصابات الرياضية إلى جراحات المفاصل والحالات الجراحية المعقدة."}}'::jsonb),
('10000000-0000-0000-0000-000000000003', 'conditions_intro', 3, '{"eyebrow":{"en":"Find Your Treatment","ar":"ابحث عن علاجك"},"title":{"en":"Understand Your Condition Better","ar":"تعرّف على حالتك بشكل أوضح"},"description":{"en":"Start by understanding your condition and explore the right steps, from accurate diagnosis to choosing the most suitable plan for each case.","ar":"ابدأ بفهم حالتك، وتعرّف على الخطوات المناسبة من التشخيص الدقيق إلى اختيار الخطة الأنسب لكل حالة."}}'::jsonb),
('10000000-0000-0000-0000-000000000003', 'services_videos', 4, '{"eyebrow":{"en":"Watch & Learn","ar":"شاهد وتعرف"},"title":{"en":"Meet Dr. Ayman El-Tanany","ar":"تعرف على د. أيمن الطناني"},"description":{"en":"A closer look at the care and expertise behind every treatment.","ar":"لمحة عن الرعاية والخبرة وراء كل علاج."},"video_1_id":"34000000-0000-0000-0000-000000000010","video_2_id":"34000000-0000-0000-0000-000000000011"}'::jsonb);

-- VIDEOS -----------------------------------------------------------------
insert into public.page_sections (page_id, section_type, display_order, content) values
('10000000-0000-0000-0000-000000000004', 'hero', 1, '{"eyebrow":{"en":"Video Library","ar":"مكتبة الفيديو"},"headline":{"en":"Selected Videos for Your Bone Health","ar":"فيديوهات مختارة لصحة عظامك"},"headlineAccent":{"en":"With Dr. Ayman El-Tanany","ar":"مع د. أيمن الطناني"},"description":{"en":"Simple, informative videos explaining common bone and joint conditions, treatment options and recovery steps to help you better understand your condition.","ar":"فيديوهات مبسطة تشرح أهم مشكلات العظام والمفاصل، وطرق العلاج وخطوات التعافي، بمعلومات طبية واضحة تساعدك تفهم حالتك بشكل أفضل."},"image_id":"20000000-0000-0000-0000-000000000001","image_position":"center 82%","primaryCta":{"label":{"en":"Book an Appointment","ar":"احجز موعدك"},"url":"/contact"},"secondaryCta":{"label":{"en":"Explore Services","ar":"استكشف الخدمات"},"url":"/services"}}'::jsonb);

-- ARTICLES ---------------------------------------------------------------
insert into public.page_sections (page_id, section_type, display_order, content) values
('10000000-0000-0000-0000-000000000005', 'hero', 1, '{"eyebrow":{"en":"From the Blog","ar":"من المدونة"},"headline":{"en":"Everything You Need to Know About Bone & Joint Health","ar":"كل ما يهمك عن صحة العظام والمفاصل"},"headlineAccent":{"en":"","ar":""},"description":{"en":"Specialized information on bone and joint conditions and fractures, covering symptoms, diagnosis and treatment options with Dr. Ayman El-Tanany.","ar":"معلومات متخصصة حول أمراض العظام والمفاصل والكسور، لفهم الأعراض وطرق التشخيص وخيارات العلاج مع د. أيمن الطناني."},"image_id":"20000000-0000-0000-0000-000000000001","image_position":"center 82%","primaryCta":{"label":{"en":"Book an Appointment","ar":"احجز موعدك"},"url":"/contact"},"secondaryCta":{"label":{"en":"Explore Services","ar":"استكشف الخدمات"},"url":"/services"}}'::jsonb);

-- CONTACT ------------------------------------------------------------------
insert into public.page_sections (page_id, section_type, display_order, content) values
('10000000-0000-0000-0000-000000000006', 'hero', 1, '{"eyebrow":{"en":"Get in Touch","ar":"تواصل معنا"},"headline":{"en":"With You at Every Step","ar":"معك في كل خطوة"},"headlineAccent":{"en":"of Recovery","ar":"نحو التعافي"},"description":{"en":"Contact Dr. Ayman El-Tanany''s clinic by phone or WhatsApp. Our team will answer your questions and help you schedule a suitable appointment.","ar":"تواصل مع عيادة د. أيمن الطناني عبر الهاتف أو واتساب، وسيجيب فريقنا عن استفساراتك ويساعدك في حجز الموعد المناسب."},"image_id":"20000000-0000-0000-0000-000000000001","image_position":"center 82%","primaryCta":{"label":{"en":"Book an Appointment","ar":"احجز موعدك"},"url":"/contact"},"secondaryCta":{"label":{"en":"Explore Services","ar":"استكشف الخدمات"},"url":"/services"}}'::jsonb),
('10000000-0000-0000-0000-000000000006', 'contact_cta', 2, '{"image_id":"20000000-0000-0000-0000-000000000001","image_alt":{"en":"Dr. Ayman El-Tanany, orthopedic surgeon, portrait placeholder","ar":"د. أيمن الطناني، جراحة العظام، صورة توضيحية مؤقتة"},"eyebrow":{"en":"Get in Touch","ar":"تواصل معنا"},"heading":{"en":"Speak with Dr. Ayman El-Tanany Directly","ar":"تحدث مباشرة مع د. أيمن الطناني"},"lines":{"en":["Orthopedic Surgeon","[Credentials summary to be provided]"],"ar":["جراحة العظام","[ملخص المؤهلات قيد الإضافة]"]},"button_label":{"en":"Call Now","ar":"اتصل الآن"}}'::jsonb),
('10000000-0000-0000-0000-000000000006', 'contact_intro', 3, '{"eyebrow":{"en":"Visit or Reach Out","ar":"زُرنا أو تواصل معنا"},"heading":{"en":"Find Us & Send a Message","ar":"موقعنا وإرسال رسالة"},"description":{"en":"The clinic is easy to reach, and the fastest way to book is a quick WhatsApp message.","ar":"يسهل الوصول إلى العيادة، وأسرع طريقة للحجز هي رسالة سريعة عبر واتساب."}}'::jsonb);

-- ----------------------------------------------------------------------------
-- Page SEO
-- ----------------------------------------------------------------------------
insert into public.page_seo (page_id, seo_title_en, seo_title_ar, meta_description_en, meta_description_ar, canonical_url) values
('10000000-0000-0000-0000-000000000001', 'Dr. Ayman El-Tanany | Orthopedic Surgeon', 'د. أيمن الطناني | جراحة العظام',
 'Dr. Ayman El-Tanany is an orthopedic surgeon providing care for bone and joint conditions, from diagnosis through recovery.',
 'د. أيمن الطناني، جراحة العظام. رعاية لحالات العظام والمفاصل من التشخيص وحتى التعافي.', '/'),
('10000000-0000-0000-0000-000000000002', 'About Dr. Ayman El-Tanany | Orthopedic Surgeon', 'عن د. أيمن الطناني | جراحة العظام',
 'Learn about Dr. Ayman El-Tanany, orthopedic surgeon: professional background, certificates and approach to patient care.',
 'تعرف على د. أيمن الطناني، جراحة العظام: الخلفية المهنية والشهادات وأسلوب رعاية المرضى.', '/about'),
('10000000-0000-0000-0000-000000000003', 'Services & Conditions | Dr. Ayman El-Tanany', 'الخدمات والحالات | د. أيمن الطناني',
 'From surgical services to the everyday conditions that bring patients in, explore orthopedic care with Dr. Ayman El-Tanany.',
 'من الخدمات الجراحية إلى الحالات اليومية، تعرف على رعاية العظام مع د. أيمن الطناني.', '/services'),
('10000000-0000-0000-0000-000000000004', 'Video Library | Dr. Ayman El-Tanany', 'مكتبة الفيديو | د. أيمن الطناني',
 'Short, practical explanations of common orthopedic conditions, treatments and recovery from Dr. Ayman El-Tanany.',
 'شروحات قصيرة وعملية لأشهر حالات العظام وعلاجاتها من د. أيمن الطناني.', '/videos'),
('10000000-0000-0000-0000-000000000005', 'Articles | Dr. Ayman El-Tanany', 'مقالات | د. أيمن الطناني',
 'Easy-to-understand articles on orthopedic health from Dr. Ayman El-Tanany''s clinic.',
 'مقالات سهلة الفهم حول صحة العظام والمفاصل من عيادة د. أيمن الطناني.', '/articles'),
('10000000-0000-0000-0000-000000000006', 'Contact Us | Dr. Ayman El-Tanany', 'تواصل معنا | د. أيمن الطناني',
 'Call, message on WhatsApp, or send a quick note — Dr. Ayman El-Tanany''s clinic is ready to help you take the next step.',
 'اتصل بنا، أو راسلنا عبر واتساب، أو أرسل رسالة سريعة، فعيادة د. أيمن الطناني جاهزة لمساعدتك.', '/contact');

-- ----------------------------------------------------------------------------
-- Services
-- ----------------------------------------------------------------------------
insert into public.services (id, slug, icon, title_en, title_ar, short_description_en, short_description_ar, full_description_en, full_description_ar, benefits_en, benefits_ar, image_id, image_alt_en, image_alt_ar, display_order) values
('30000000-0000-0000-0000-000000000001', 'knee-surgery', 'knee', 'Knee Surgery', 'جراحة الركبة',
 'Advanced treatment for ligament tears, cartilage damage and degenerative knee conditions.', 'علاج متقدم لتمزقات الأربطة وتلف الغضاريف وحالات الركبة التنكسية.',
 array['From ACL and meniscus repair to full knee replacement, treatment is matched to the exact cause of the pain rather than a one-size-fits-all protocol.','Where possible, minimally invasive arthroscopic techniques are used to protect healthy tissue and shorten the road back to normal movement.'],
 array['من إصلاح الرباط الصليبي والغضروف الهلالي وحتى الاستبدال الكامل للركبة، يُحدَّد العلاج بدقة حسب سبب الألم وليس وفق بروتوكول موحد للجميع.','كلما أمكن، تُستخدم تقنيات المنظار طفيفة التوغل للحفاظ على الأنسجة السليمة وتقصير رحلة العودة للحركة الطبيعية.'],
 array['Precise diagnosis with modern imaging before any treatment decision','Minimally invasive options whenever clinically appropriate','Structured rehabilitation plan built around your goals'],
 array['تشخيص دقيق بالأشعة الحديثة قبل اتخاذ أي قرار علاجي','خيارات طفيفة التوغل كلما سمحت الحالة الطبية بذلك','خطة تأهيل منظمة مبنية على أهدافك الشخصية'],
 '20000000-0000-0000-0000-000000000010', 'Knee surgery specialty illustration', 'توضيح تخصص جراحة الركبة', 1),
('30000000-0000-0000-0000-000000000002', 'hip-surgery', 'hip', 'Hip Surgery', 'جراحة الحوض',
 'Comprehensive care for hip pain, from conservative treatment to full hip replacement.', 'رعاية شاملة لآلام الحوض، من العلاج التحفظي وحتى الاستبدال الكامل للمفصل.',
 array['Hip pain rarely has one single cause, so every case begins with a careful clinical exam to distinguish arthritis, impingement and soft-tissue injury.','When surgery is the right path, precision-implanted replacements are planned for natural movement and long-term durability, not just short-term pain relief.'],
 array['نادرًا ما يكون لألم الحوض سبب واحد فقط، لذلك يبدأ كل حالة بفحص إكلينيكي دقيق للتمييز بين الالتهاب المفصلي والانحشار وإصابات الأنسجة الرخوة.','عندما تكون الجراحة هي الخيار الأنسب، يُخطَّط للاستبدال الدقيق للمفصل لضمان حركة طبيعية ومتانة طويلة الأمد، وليس فقط تخفيف الألم على المدى القصير.'],
 array['Conservative treatment explored first whenever safe to do so','Precision-implanted replacements for natural, lasting movement','Clear guidance on the right timing for surgery'],
 array['استكشاف العلاج التحفظي أولاً كلما كان ذلك آمنًا','استبدال دقيق للمفصل يضمن حركة طبيعية ودائمة','إرشاد واضح حول التوقيت المناسب للجراحة'],
 '20000000-0000-0000-0000-000000000011', 'Hip surgery specialty illustration', 'توضيح تخصص جراحة الحوض', 2),
('30000000-0000-0000-0000-000000000003', 'shoulder-surgery', 'shoulder', 'Shoulder Surgery', 'جراحة الكتف',
 'Restoring mobility for rotator cuff injuries, dislocations and chronic shoulder pain.', 'استعادة الحركة في إصابات الكفة المدورة والخلع وآلام الكتف المزمنة.',
 array['The shoulder''s wide range of motion makes it especially prone to instability and overuse injuries, from a first dislocation to a chronic rotator cuff tear.','Treatment combines targeted physiotherapy with arthroscopic repair when needed, aiming to restore full, pain-free range of motion.'],
 array['يجعل المدى الحركي الواسع للكتف عرضة بشكل خاص لعدم الثبات وإصابات الإجهاد، بدءًا من أول خلع وحتى تمزق مزمن في الكفة المدورة.','يجمع العلاج بين العلاج الطبيعي الموجّه وإصلاح المنظار عند الحاجة، بهدف استعادة مدى الحركة الكامل دون ألم.'],
 array['Targeted physiotherapy protocols for instability and overuse','Arthroscopic rotator cuff repair with faster recovery','Follow-up plan focused on full return to daily and sports activity'],
 array['بروتوكولات علاج طبيعي موجّهة لعدم الثبات وإصابات الإجهاد','إصلاح الكفة المدورة بالمنظار مع تعافٍ أسرع','خطة متابعة تركز على العودة الكاملة للأنشطة اليومية والرياضية'],
 '20000000-0000-0000-0000-000000000012', 'Shoulder surgery specialty illustration', 'توضيح تخصص جراحة الكتف', 3),
('30000000-0000-0000-0000-000000000004', 'joint-replacement', 'joint', 'Joint Replacement', 'استبدال المفاصل',
 'Precision-implanted joint replacements designed for long-term durability and natural movement.', 'استبدال دقيق للمفاصل بأحدث التقنيات لضمان متانة طويلة الأمد وحركة طبيعية.',
 array['When a joint is too damaged by arthritis or injury to respond to conservative care, replacement can restore comfortable, confident movement.','Modern implants and pre-operative planning are matched to each patient''s anatomy and activity level, not applied as a standard template.'],
 array['عندما يكون المفصل متضررًا بشدة من الالتهاب أو الإصابة ولا يستجيب للعلاج التحفظي، يمكن للاستبدال أن يعيد الحركة المريحة والواثقة.','تُختار الأطراف الصناعية الحديثة ويُخطَّط لها قبل الجراحة بما يتناسب مع تشريح كل مريض ومستوى نشاطه، وليس وفق نموذج موحّد.'],
 array['Personalized implant selection and surgical planning','Focus on long-term durability, not just short-term relief','Structured post-operative rehabilitation from day one'],
 array['اختيار مخصص للطرف الصناعي وتخطيط جراحي دقيق','التركيز على المتانة طويلة الأمد وليس فقط الراحة المؤقتة','تأهيل منظم بعد العملية من اليوم الأول'],
 '20000000-0000-0000-0000-000000000013', 'Joint replacement specialty illustration', 'توضيح تخصص استبدال المفاصل', 4),
('30000000-0000-0000-0000-000000000005', 'sports-injuries', 'sports', 'Sports Injuries', 'إصابات الملاعب',
 'Rapid, precise treatment to get athletes and active patients safely back in motion.', 'علاج سريع ودقيق لإعادة الرياضيين والأشخاص النشطين إلى الحركة بأمان.',
 array['Athletes and active patients need both an accurate diagnosis and a realistic timeline — treatment is planned around getting back to sport safely, not just quickly.','From ligament sprains to overuse tendon injuries, care blends hands-on treatment with a graduated return-to-play program.'],
 array['يحتاج الرياضيون والأشخاص النشطون إلى تشخيص دقيق وجدول زمني واقعي معًا، إذ يُخطَّط العلاج للعودة الآمنة للرياضة وليس فقط للعودة السريعة.','من التواءات الأربطة إلى إصابات الأوتار الناتجة عن الإجهاد، يجمع العلاج بين الرعاية المباشرة وبرنامج تدريجي للعودة للنشاط.'],
 array['Rapid assessment to avoid re-injury from delayed treatment','Graduated return-to-play programs, not one-size-fits-all rest','Close coordination with physiotherapy throughout recovery'],
 array['تقييم سريع لتجنب تكرار الإصابة بسبب تأخر العلاج','برامج تدريجية للعودة للنشاط بدلاً من الراحة الموحّدة للجميع','تنسيق وثيق مع العلاج الطبيعي طوال فترة التعافي'],
 '20000000-0000-0000-0000-000000000014', 'Sports injury specialty illustration', 'توضيح تخصص إصابات الملاعب', 5),
('30000000-0000-0000-0000-000000000006', 'arthroscopic-surgery', 'arthroscopy', 'Arthroscopic Surgery', 'جراحة المناظير',
 'Minimally invasive keyhole surgery for faster recovery and less post-operative pain.', 'جراحة طفيفة التوغل عبر المنظار لتعافٍ أسرع وألم أقل بعد العملية.',
 array['A small camera and instruments inserted through tiny incisions allow many joint problems to be diagnosed and treated without opening the joint.','Because healthy tissue is disturbed far less than in open surgery, most patients experience less pain and a noticeably faster path back to daily life.'],
 array['يسمح إدخال كاميرا صغيرة وأدوات دقيقة عبر شقوق صغيرة بتشخيص وعلاج العديد من مشكلات المفاصل دون فتح المفصل بالكامل.','ولأن الأنسجة السليمة تتأثر بدرجة أقل بكثير مقارنة بالجراحة المفتوحة، يشعر معظم المرضى بألم أقل وعودة أسرع بشكل ملحوظ لحياتهم اليومية.'],
 array['Small incisions with less disruption to healthy tissue','Typically less post-operative pain than open surgery','Faster return to daily activity for most patients'],
 array['شقوق صغيرة مع تأثير أقل على الأنسجة السليمة','ألم أقل بعد العملية مقارنة بالجراحة المفتوحة في الغالب','عودة أسرع للأنشطة اليومية لدى معظم المرضى'],
 '20000000-0000-0000-0000-000000000015', 'Arthroscopic surgery specialty illustration', 'توضيح تخصص جراحة المناظير', 6);

insert into public.service_seo (service_id, seo_title_en, seo_title_ar, meta_description_en, meta_description_ar)
select id, title_en || ' | Dr. Ayman El-Tanany', title_ar || ' | د. أيمن الطناني', short_description_en, short_description_ar
from public.services;

-- ----------------------------------------------------------------------------
-- Conditions
-- ----------------------------------------------------------------------------
insert into public.conditions (id, slug, icon, title_en, title_ar, short_description_en, short_description_ar, full_description_en, full_description_ar, benefits_en, benefits_ar, image_id, image_alt_en, image_alt_ar, display_order) values
('31000000-0000-0000-0000-000000000001', 'knee-pain', 'knee', 'Knee Pain', 'ألم الركبة',
 'Persistent or sudden knee pain from injury, arthritis or overuse.', 'ألم مفاجئ أو مستمر في الركبة نتيجة إصابة أو التهاب مفاصل أو إجهاد.',
 array['Knee pain can come from a sudden twisting injury, gradual cartilage wear, or overuse from training — each points to a different treatment path.','A precise diagnosis, usually supported by imaging, is the first step toward a plan that fits the true cause rather than the symptom alone.'],
 array['قد ينشأ ألم الركبة عن إصابة مفاجئة بالالتواء، أو تآكل تدريجي في الغضروف، أو إجهاد ناتج عن التمرين، وكل سبب يقود إلى مسار علاجي مختلف.','التشخيص الدقيق، المدعوم عادة بالأشعة، هو الخطوة الأولى نحو خطة تناسب السبب الحقيقي وليس العرض فقط.'],
 array['Clear diagnosis before any treatment recommendation','Conservative options explored before considering surgery','Rehabilitation guidance to prevent recurrence'],
 array['تشخيص واضح قبل أي توصية علاجية','استكشاف الخيارات التحفظية قبل التفكير في الجراحة','إرشادات تأهيلية للوقاية من تكرار الإصابة'],
 '20000000-0000-0000-0000-000000000020', 'Knee pain condition illustration', 'توضيح حالة ألم الركبة', 1),
('31000000-0000-0000-0000-000000000002', 'back-pain', 'spine', 'Back Pain', 'ألم الظهر',
 'Chronic or acute back pain affecting posture, mobility and daily comfort.', 'ألم مزمن أو حاد بالظهر يؤثر على الوضعية والحركة والراحة اليومية.',
 array['Back pain is one of the most common reasons patients seek an orthopedic opinion, ranging from muscular strain to disc-related nerve irritation.','Most cases improve with a structured, conservative program; a thorough exam helps identify the rarer cases that need closer investigation.'],
 array['يُعد ألم الظهر من أكثر الأسباب شيوعًا لزيارة أخصائي العظام، وتتراوح أسبابه بين الشد العضلي وتهيج الأعصاب المرتبط بالغضروف.','تتحسن معظم الحالات ببرنامج تحفظي منظم، بينما يساعد الفحص الدقيق في تحديد الحالات الأقل شيوعًا التي تحتاج فحصًا أعمق.'],
 array['Thorough exam to distinguish muscular from nerve-related pain','Posture and movement guidance for lasting relief','Clear next steps if imaging or further care is needed'],
 array['فحص دقيق للتمييز بين الألم العضلي والألم المرتبط بالأعصاب','إرشادات للوضعية والحركة لتخفيف دائم','خطوات واضحة إذا لزم إجراء أشعة أو رعاية إضافية'],
 '20000000-0000-0000-0000-000000000021', 'Back pain condition illustration', 'توضيح حالة ألم الظهر', 2),
('31000000-0000-0000-0000-000000000003', 'shoulder-pain', 'shoulder', 'Shoulder Pain', 'ألم الكتف',
 'Limited range of motion, stiffness or pain from shoulder injury or wear.', 'محدودية الحركة أو التيبس أو الألم الناتج عن إصابة أو تآكل الكتف.',
 array['Shoulder pain often limits everyday movements like reaching overhead or sleeping on one side, well before any imaging shows the cause.','Treatment usually starts with targeted physiotherapy, reserving surgery for cases where structural damage doesn''t respond to conservative care.'],
 array['غالبًا ما يحد ألم الكتف من حركات يومية بسيطة مثل الوصول لأعلى أو النوم على أحد الجانبين، حتى قبل ظهور السبب في الأشعة.','يبدأ العلاج عادة بجلسات علاج طبيعي موجّهة، وتُترك الجراحة للحالات التي لا يستجيب فيها التلف الهيكلي للعلاج التحفظي.'],
 array['Targeted assessment of the true source of restricted movement','Physiotherapy-first approach whenever appropriate','Surgical options reserved for structural damage that needs it'],
 array['تقييم دقيق للسبب الحقيقي وراء محدودية الحركة','نهج يعتمد على العلاج الطبيعي أولاً كلما كان ذلك مناسبًا','خيارات جراحية تُترك للتلف الهيكلي الذي يستدعيها'],
 '20000000-0000-0000-0000-000000000022', 'Shoulder pain condition illustration', 'توضيح حالة ألم الكتف', 3),
('31000000-0000-0000-0000-000000000004', 'neck-pain', 'neck', 'Neck Pain', 'ألم الرقبة',
 'Stiffness, nerve-related discomfort or chronic neck pain relief.', 'تيبس أو إزعاج مرتبط بالأعصاب أو ألم مزمن بالرقبة يحتاج إلى علاج.',
 array['Neck pain can stem from posture, a sports-related strain, or nerve compression that also radiates into the shoulder or arm.','A careful history and exam help separate simple muscular stiffness from the cases that call for imaging or specialist referral.'],
 array['قد ينشأ ألم الرقبة عن الوضعية غير الصحيحة، أو إجهاد رياضي، أو انضغاط عصبي يمتد أثره إلى الكتف أو الذراع.','يساعد التاريخ المرضي والفحص الدقيق في التمييز بين التيبس العضلي البسيط والحالات التي تستدعي أشعة أو تحويلًا لأخصائي.'],
 array['Careful exam to identify nerve-related versus muscular pain','Practical posture and ergonomic guidance','Referral pathway ready if further investigation is needed'],
 array['فحص دقيق للتمييز بين الألم العصبي والألم العضلي','إرشادات عملية للوضعية وبيئة العمل','مسار تحويل جاهز في حال احتاجت الحالة لفحوصات إضافية'],
 '20000000-0000-0000-0000-000000000023', 'Neck pain condition illustration', 'توضيح حالة ألم الرقبة', 4),
('31000000-0000-0000-0000-000000000005', 'joint-pain', 'joint', 'Joint Pain', 'ألم المفاصل',
 'Swelling, stiffness or pain across one or multiple joints.', 'تورم أو تيبس أو ألم في مفصل واحد أو أكثر من مفاصل الجسم.',
 array['Joint pain that involves swelling or stiffness, especially in the morning, deserves a proper evaluation rather than being dismissed as ''just age''.','Identifying whether the cause is mechanical wear, inflammation, or a previous injury shapes a treatment plan that actually addresses it.'],
 array['ألم المفاصل المصحوب بتورم أو تيبس، خاصة في الصباح، يستحق تقييمًا طبيًا مناسبًا بدلاً من اعتباره ''مجرد تقدم في العمر''.','تحديد ما إذا كان السبب تآكلًا ميكانيكيًا أو التهابًا أو إصابة سابقة يوجّه خطة علاج تعالج السبب الفعلي.'],
 array['Evaluation that looks beyond ''normal wear and tear''','Treatment matched to the specific joint and cause','Long-term management plan, not just symptom relief'],
 array['تقييم لا يكتفي باعتباره ''تآكلًا طبيعيًا''','علاج يتناسب مع المفصل المحدد وسببه','خطة إدارة طويلة الأمد وليست مجرد تخفيف للأعراض'],
 '20000000-0000-0000-0000-000000000024', 'Joint pain condition illustration', 'توضيح حالة ألم المفاصل', 5),
('31000000-0000-0000-0000-000000000006', 'sports-injuries', 'sports', 'Sports Injuries', 'إصابات رياضية',
 'Sprains, strains and ligament injuries from training or competition.', 'التواءات وشد عضلي وإصابات أربطة ناتجة عن التمرين أو المنافسة.',
 array['From a rolled ankle to a suspected ligament tear, the first 48 hours after a sports injury often shape how smoothly recovery goes.','Getting an accurate read on severity early helps avoid both unnecessary time off and a rushed return that risks re-injury.'],
 array['من التواء بسيط في الكاحل إلى اشتباه في تمزق رباط، غالبًا ما تحدد أول 48 ساعة بعد الإصابة الرياضية مدى سلاسة التعافي.','يساعد التقييم المبكر والدقيق لشدة الإصابة على تجنب كل من التوقف غير الضروري عن النشاط والعودة المتسرعة التي قد تُعرِّض للإصابة مجددًا.'],
 array['Rapid, accurate assessment of injury severity','Clear guidance on rest versus safe continued activity','Structured plan for a confident return to sport'],
 array['تقييم سريع ودقيق لشدة الإصابة','إرشاد واضح حول الراحة أو مواصلة النشاط بأمان','خطة منظمة للعودة الواثقة إلى الرياضة'],
 '20000000-0000-0000-0000-000000000025', 'Sports injury condition illustration', 'توضيح حالة الإصابات الرياضية', 6);

insert into public.condition_seo (condition_id, seo_title_en, seo_title_ar, meta_description_en, meta_description_ar)
select id, title_en || ' | Dr. Ayman El-Tanany', title_ar || ' | د. أيمن الطناني', short_description_en, short_description_ar
from public.conditions;

-- ----------------------------------------------------------------------------
-- Statistics (0 = not provided yet; the site shows a dash until a real figure is set)
-- ----------------------------------------------------------------------------
insert into public.statistics (icon, value, suffix, label_en, label_ar, display_order) values
('experience', 0, '+', 'Years of Experience', 'سنوات الخبرة', 1),
('procedures', 0, '+', 'Successful Procedures', 'عملية جراحية ناجحة', 2),
('patients', 0, '+', 'Patients Treated', 'حالات تم علاجها', 3),
('cases', 0, '+', 'Complex Medical Cases', 'حالة طبية معقدة', 4);

-- ----------------------------------------------------------------------------
-- Certificates
-- ----------------------------------------------------------------------------
insert into public.certificates (id, image_id, image_alt_en, image_alt_ar, title_en, title_ar, institution_en, institution_ar, year, display_order) values
('32000000-0000-0000-0000-000000000001', '20000000-0000-0000-0000-000000000030', 'Certificate placeholder', 'صورة توضيحية مؤقتة لشهادة', '[Certificate title]', '[اسم الشهادة]', '[Issuing institution]', '[الجهة المانحة]', '—', 1),
('32000000-0000-0000-0000-000000000002', '20000000-0000-0000-0000-000000000031', 'Certificate placeholder', 'صورة توضيحية مؤقتة لشهادة', '[Certificate title]', '[اسم الشهادة]', '[Issuing institution]', '[الجهة المانحة]', '—', 2),
('32000000-0000-0000-0000-000000000003', '20000000-0000-0000-0000-000000000032', 'Certificate placeholder', 'صورة توضيحية مؤقتة لشهادة', '[Certificate title]', '[اسم الشهادة]', '[Issuing institution]', '[الجهة المانحة]', '—', 3),
('32000000-0000-0000-0000-000000000004', '20000000-0000-0000-0000-000000000033', 'Certificate placeholder', 'صورة توضيحية مؤقتة لشهادة', '[Certificate title]', '[اسم الشهادة]', '[Issuing institution]', '[الجهة المانحة]', '—', 4),
('32000000-0000-0000-0000-000000000005', '20000000-0000-0000-0000-000000000034', 'Certificate placeholder', 'صورة توضيحية مؤقتة لشهادة', '[Certificate title]', '[اسم الشهادة]', '[Issuing institution]', '[الجهة المانحة]', '—', 5),
('32000000-0000-0000-0000-000000000006', '20000000-0000-0000-0000-000000000035', 'Certificate placeholder', 'صورة توضيحية مؤقتة لشهادة', '[Certificate title]', '[اسم الشهادة]', '[Issuing institution]', '[الجهة المانحة]', '—', 6),
('32000000-0000-0000-0000-000000000007', '20000000-0000-0000-0000-000000000036', 'Certificate placeholder', 'صورة توضيحية مؤقتة لشهادة', '[Certificate title]', '[اسم الشهادة]', '[Issuing institution]', '[الجهة المانحة]', '—', 7);

-- ----------------------------------------------------------------------------
-- Career items
-- ----------------------------------------------------------------------------
insert into public.career_items (id, year, icon, position_en, position_ar, institution_en, institution_ar, description_en, description_ar, display_order) values
('33000000-0000-0000-0000-000000000001', '—', 'plan', '[Career milestone]', '[محطة مهنية]', '[Institution]', '[الجهة]', '[Details to be provided]', '[التفاصيل قيد الإضافة]', 1),
('33000000-0000-0000-0000-000000000002', '—', 'technique', '[Career milestone]', '[محطة مهنية]', '[Institution]', '[الجهة]', '[Details to be provided]', '[التفاصيل قيد الإضافة]', 2),
('33000000-0000-0000-0000-000000000003', '—', 'safety', '[Career milestone]', '[محطة مهنية]', '[Institution]', '[الجهة]', '[Details to be provided]', '[التفاصيل قيد الإضافة]', 3),
('33000000-0000-0000-0000-000000000004', '—', 'arthroscopy', '[Career milestone]', '[محطة مهنية]', '[Institution]', '[الجهة]', '[Details to be provided]', '[التفاصيل قيد الإضافة]', 4),
('33000000-0000-0000-0000-000000000005', '—', 'experience', '[Career milestone]', '[محطة مهنية]', '[Institution]', '[الجهة]', '[Details to be provided]', '[التفاصيل قيد الإضافة]', 5),
('33000000-0000-0000-0000-000000000006', '—', 'patients', '[Career milestone]', '[محطة مهنية]', '[Institution]', '[الجهة]', '[Details to be provided]', '[التفاصيل قيد الإضافة]', 6);

-- ----------------------------------------------------------------------------
-- Videos (11 total; is_featured selects the Home page's 5, the last two fill the Services page)
-- ----------------------------------------------------------------------------
-- No video files yet: with video_media_id null, the player shows "Full video coming soon."
insert into public.videos (id, slug, title_en, title_ar, description_en, description_ar, category_en, category_ar, cover_media_id, video_media_id, duration_label, display_order, is_featured, published_at) values
('34000000-0000-0000-0000-000000000001', 'understanding-knee-replacement', 'Understanding Knee Replacement Surgery', 'فهم عملية استبدال مفصل الركبة',
 'What to expect before, during and after a knee replacement.', 'ما يجب توقعه قبل وأثناء وبعد عملية استبدال الركبة.',
 'Joint Replacement', 'استبدال المفاصل', '20000000-0000-0000-0000-000000000040', null, '--:--', 1, true, '2026-02-10'),
('34000000-0000-0000-0000-000000000002', 'recovering-from-sports-injuries', 'Recovering from Common Sports Injuries', 'التعافي من الإصابات الرياضية الشائعة',
 'A practical look at rehabilitation timelines for ligament and tendon injuries.', 'نظرة عملية على الجداول الزمنية للتعافي من إصابات الأربطة والأوتار.',
 'Sports Injuries', 'إصابات الملاعب', '20000000-0000-0000-0000-000000000041', null, '--:--', 2, true, '2026-01-22'),
('34000000-0000-0000-0000-000000000003', 'arthroscopy-explained', 'Arthroscopic Surgery, Explained Simply', 'جراحة المناظير ببساطة',
 'How keyhole surgery reduces recovery time compared to open procedures.', 'كيف تقلل جراحة المناظير من مدة التعافي مقارنة بالجراحة المفتوحة.',
 'Arthroscopic Surgery', 'جراحة المناظير', '20000000-0000-0000-0000-000000000042', null, '--:--', 3, true, '2025-12-18'),
('34000000-0000-0000-0000-000000000004', 'living-with-hip-arthritis', 'Living with Hip Arthritis', 'التعايش مع التهاب مفصل الحوض',
 'Non-surgical strategies and knowing when it''s time to consider surgery.', 'استراتيجيات غير جراحية ومتى يكون الوقت مناسبًا للتفكير في الجراحة.',
 'Hip Surgery', 'جراحة الحوض', '20000000-0000-0000-0000-000000000043', null, '--:--', 4, false, '2025-11-05'),
('34000000-0000-0000-0000-000000000005', 'shoulder-rotator-cuff', 'Rotator Cuff Injuries: Causes & Care', 'إصابات الكفة المدورة: الأسباب والعلاج',
 'Identifying early symptoms and treatment options for shoulder tears.', 'التعرف على الأعراض المبكرة وخيارات العلاج لتمزقات الكتف.',
 'Shoulder Surgery', 'جراحة الكتف', '20000000-0000-0000-0000-000000000044', null, '--:--', 5, false, '2025-10-14'),
('34000000-0000-0000-0000-000000000006', 'post-surgery-physiotherapy', 'The Role of Physiotherapy After Surgery', 'دور العلاج الطبيعي بعد الجراحة',
 'Why structured rehabilitation is essential to a full, lasting recovery.', 'لماذا يُعد التأهيل المنظم أساسيًا لتعافٍ كامل ودائم.',
 'Recovery', 'التعافي', '20000000-0000-0000-0000-000000000045', null, '--:--', 6, false, '2025-09-29'),
('34000000-0000-0000-0000-000000000007', 'neck-pain-when-to-worry', 'Neck Pain: When Should You Worry?', 'ألم الرقبة: متى يجب أن تقلق؟',
 'Telling ordinary stiffness apart from nerve-related neck pain that needs evaluation.', 'التمييز بين التيبس العادي وألم الرقبة المرتبط بالأعصاب الذي يحتاج تقييمًا طبيًا.',
 'Neck Pain', 'ألم الرقبة', '20000000-0000-0000-0000-000000000046', null, '--:--', 7, false, '2025-08-14'),
('34000000-0000-0000-0000-000000000008', 'understanding-back-pain', 'Understanding Chronic Back Pain', 'فهم ألم الظهر المزمن',
 'Common causes of persistent back pain and a realistic path toward relief.', 'الأسباب الشائعة لألم الظهر المستمر ومسار واقعي نحو التخفيف منه.',
 'Back Pain', 'ألم الظهر', '20000000-0000-0000-0000-000000000047', null, '--:--', 8, false, '2025-07-22'),
('34000000-0000-0000-0000-000000000009', 'what-to-expect-before-surgery', 'What to Expect Before Any Orthopedic Surgery', 'ما الذي يجب توقعه قبل أي جراحة عظام',
 'A walkthrough of the consultation, imaging and preparation steps before an operation.', 'جولة توضيحية حول الاستشارة والأشعة وخطوات التحضير قبل العملية.',
 'Patient Guide', 'دليل المريض', '20000000-0000-0000-0000-000000000048', null, '--:--', 9, false, '2025-06-30'),
('34000000-0000-0000-0000-000000000010', 'meet-the-doctor', '[Doctor introduction video]', '[فيديو تعريفي بالدكتور]',
 '[Video and description to be provided]', '[الفيديو والوصف قيد الإضافة]',
 'Dr. Ayman El-Tanany', 'د. أيمن الطناني', '20000000-0000-0000-0000-000000000057', null, '--:--', 10, true, '2025-05-30'),
('34000000-0000-0000-0000-000000000011', 'inside-the-clinic', '[Clinic or surgical care video]', '[فيديو عن العيادة أو الرعاية الجراحية]',
 '[Video and description to be provided]', '[الفيديو والوصف قيد الإضافة]',
 'The Clinic', 'العيادة', '20000000-0000-0000-0000-000000000058', null, '--:--', 11, true, '2025-04-30');

-- ----------------------------------------------------------------------------
-- Articles (7 total; most recent by published_at is the Articles page's
-- main featured story; is_featured = true selects the Home page's 3)
-- ----------------------------------------------------------------------------
insert into public.articles (id, slug, title_en, title_ar, excerpt_en, excerpt_ar, image_id, image_alt_en, image_alt_ar, category_en, category_ar, read_time_minutes, status, is_featured, published_at) values
('35000000-0000-0000-0000-000000000001', '5-signs-you-need-a-knee-specialist', '5 Signs You Should See a Knee Specialist', '5 علامات تستدعي زيارة أخصائي الركبة',
 'Knee pain is common — but some signs mean it''s time for a professional evaluation.', 'ألم الركبة أمر شائع، لكن بعض العلامات تعني أنه حان وقت التقييم الطبي المتخصص.',
 '20000000-0000-0000-0000-000000000050', 'Knee specialist article cover', 'غلاف مقال أخصائي الركبة', 'Knee Health', 'صحة الركبة', 4, 'published', true, '2026-02-01'),
('35000000-0000-0000-0000-000000000002', 'recovering-well-after-joint-replacement', 'Recovering Well After Joint Replacement', 'التعافي الجيد بعد استبدال المفصل',
 'A smooth recovery depends as much on the weeks after surgery as the surgery itself.', 'التعافي السلس يعتمد على الأسابيع التالية للجراحة بقدر اعتماده على الجراحة نفسها.',
 '20000000-0000-0000-0000-000000000051', 'Joint replacement recovery article cover', 'غلاف مقال التعافي من استبدال المفصل', 'Joint Replacement', 'استبدال المفاصل', 5, 'published', true, '2026-01-18'),
('35000000-0000-0000-0000-000000000003', 'preventing-common-sports-injuries', 'Preventing the Most Common Sports Injuries', 'الوقاية من أكثر الإصابات الرياضية شيوعًا',
 'Simple habits that meaningfully reduce the risk of ligament and tendon injuries.', 'عادات بسيطة تقلل بشكل ملحوظ من خطر إصابات الأربطة والأوتار.',
 '20000000-0000-0000-0000-000000000052', 'Sports injury prevention article cover', 'غلاف مقال الوقاية من الإصابات الرياضية', 'Sports Medicine', 'الطب الرياضي', 4, 'published', true, '2025-12-30'),
('35000000-0000-0000-0000-000000000004', 'arthroscopy-vs-open-surgery', 'Arthroscopy vs. Open Surgery: What''s the Difference?', 'المنظار مقابل الجراحة المفتوحة: ما الفرق؟',
 'Understanding when minimally invasive surgery is the right choice.', 'فهم متى تكون الجراحة طفيفة التوغل هي الخيار الأنسب.',
 '20000000-0000-0000-0000-000000000053', 'Arthroscopy vs open surgery article cover', 'غلاف مقال المنظار مقابل الجراحة المفتوحة', 'Arthroscopic Surgery', 'جراحة المناظير', 6, 'published', false, '2025-11-20'),
('35000000-0000-0000-0000-000000000005', 'caring-for-your-spine-at-a-desk-job', 'Caring for Your Spine in a Desk Job', 'العناية بعمودك الفقري في وظيفة مكتبية',
 'Practical posture and movement habits to reduce chronic back strain.', 'عادات وضعية وحركية عملية لتقليل إجهاد الظهر المزمن.',
 '20000000-0000-0000-0000-000000000054', 'Spine care at a desk job article cover', 'غلاف مقال العناية بالعمود الفقري في العمل المكتبي', 'Back Health', 'صحة الظهر', 3, 'published', false, '2025-10-09'),
('35000000-0000-0000-0000-000000000006', 'when-to-consider-shoulder-replacement', 'When Should You Consider Shoulder Replacement?', 'متى يجب التفكير في استبدال مفصل الكتف؟',
 'Signs that conservative treatment has run its course and surgery may help.', 'علامات تشير إلى أن العلاج التحفظي وصل لحدوده وأن الجراحة قد تكون الخطوة التالية.',
 '20000000-0000-0000-0000-000000000055', 'Shoulder replacement article cover', 'غلاف مقال استبدال مفصل الكتف', 'Shoulder Surgery', 'جراحة الكتف', 4, 'published', false, '2025-09-05'),
('35000000-0000-0000-0000-000000000007', 'acl-tears-in-young-athletes', 'Understanding ACL Tears in Young Athletes', 'فهم إصابات الرباط الصليبي لدى الرياضيين الصغار',
 'Why early diagnosis and a careful return-to-sport plan matter most for growing athletes.', 'لماذا يُعد التشخيص المبكر وخطة العودة الدقيقة للرياضة الأهم بالنسبة للرياضيين الصغار في مرحلة النمو.',
 '20000000-0000-0000-0000-000000000056', 'ACL tears in young athletes article cover', 'غلاف مقال إصابات الرباط الصليبي لدى الرياضيين الصغار', 'Sports Medicine', 'الطب الرياضي', 5, 'published', false, '2025-08-12');

-- Full article bodies as Tiptap JSON documents (one paragraph node per source paragraph).
update public.articles set
  content_en = '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"Occasional knee soreness after a long day is normal. But certain patterns of pain point to something that benefits from an orthopedic evaluation rather than rest alone."}]},{"type":"paragraph","content":[{"type":"text","text":"Persistent swelling that doesn''t improve within a few days, a feeling of instability or the knee ''giving way'', and a locking or catching sensation during movement are all signs worth taking seriously."}]},{"type":"paragraph","content":[{"type":"text","text":"Pain that wakes you up at night, or that has lasted more than two to three weeks despite rest and over-the-counter care, is another strong signal to book a consultation."}]},{"type":"paragraph","content":[{"type":"text","text":"An early evaluation doesn''t always mean surgery — in many cases, a precise diagnosis leads to a simple, conservative treatment plan that prevents the issue from progressing."}]}]}'::jsonb,
  content_ar = '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"الشعور بألم خفيف في الركبة بعد يوم طويل أمر طبيعي، لكن بعض أنماط الألم تشير إلى ضرورة التقييم الطبي المتخصص بدلاً من الاكتفاء بالراحة."}]},{"type":"paragraph","content":[{"type":"text","text":"من العلامات التي تستحق الاهتمام: التورم المستمر الذي لا يتحسن خلال أيام قليلة، الشعور بعدم الثبات أو ''خيانة'' الركبة، وأي إحساس بانحباس أو ''تعليق'' أثناء الحركة."}]},{"type":"paragraph","content":[{"type":"text","text":"الألم الذي يوقظك أثناء الليل، أو الذي استمر لأكثر من أسبوعين إلى ثلاثة أسابيع رغم الراحة والعلاج المتاح دون وصفة طبية، يُعد أيضًا إشارة قوية لحجز استشارة."}]},{"type":"paragraph","content":[{"type":"text","text":"التقييم المبكر لا يعني بالضرورة الجراحة، ففي كثير من الحالات يؤدي التشخيص الدقيق إلى خطة علاج تحفظية بسيطة تمنع تفاقم المشكلة."}]}]}'::jsonb
where id = '35000000-0000-0000-0000-000000000001';
update public.articles set
  content_en = '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"Modern joint replacement surgery is remarkably precise, but a smooth recovery depends heavily on what happens in the days and weeks that follow."}]},{"type":"paragraph","content":[{"type":"text","text":"Early, guided movement — usually starting within 24 hours — helps prevent stiffness and supports circulation, even though it may feel counterintuitive right after surgery."}]},{"type":"paragraph","content":[{"type":"text","text":"A structured physiotherapy plan, consistent pain management and realistic milestones (not comparisons to other patients) are the three pillars of a confident recovery."}]},{"type":"paragraph","content":[{"type":"text","text":"Most patients return to normal daily activities within six weeks, with continued improvement in strength and range of motion for several months afterward."}]}]}'::jsonb,
  content_ar = '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"أصبحت جراحة استبدال المفاصل الحديثة دقيقة للغاية، لكن التعافي السلس يعتمد بشكل كبير على ما يحدث في الأيام والأسابيع التالية للعملية."}]},{"type":"paragraph","content":[{"type":"text","text":"الحركة المبكرة الموجهة، والتي تبدأ عادة خلال 24 ساعة، تساعد على منع التيبس ودعم الدورة الدموية، حتى وإن بدت غير منطقية مباشرة بعد الجراحة."}]},{"type":"paragraph","content":[{"type":"text","text":"خطة علاج طبيعي منظمة، وإدارة ثابتة للألم، وأهداف واقعية دون مقارنة النفس بمرضى آخرين، هي الركائز الثلاث لتعافٍ واثق."}]},{"type":"paragraph","content":[{"type":"text","text":"يعود معظم المرضى إلى أنشطتهم اليومية الطبيعية خلال ستة أسابيع، مع استمرار تحسن القوة ومدى الحركة لعدة أشهر بعد ذلك."}]}]}'::jsonb
where id = '35000000-0000-0000-0000-000000000002';
update public.articles set
  content_en = '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"Most sports injuries are not the result of bad luck alone — they''re often linked to preventable factors like inadequate warm-up, muscular imbalance or returning to activity too soon after a previous injury."}]},{"type":"paragraph","content":[{"type":"text","text":"A proper warm-up that gradually raises heart rate and mobilizes key joints reduces strain on cold muscles and ligaments."}]},{"type":"paragraph","content":[{"type":"text","text":"Strength and stability training, particularly for the muscles supporting the knee and ankle, meaningfully lowers the risk of sprains and tears."}]},{"type":"paragraph","content":[{"type":"text","text":"Perhaps most importantly, respecting recovery time after a previous injury — rather than rushing back — prevents a minor issue from becoming a recurring one."}]}]}'::jsonb,
  content_ar = '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"معظم الإصابات الرياضية ليست نتيجة سوء حظ فقط، بل غالبًا ما ترتبط بعوامل يمكن تجنبها مثل الإحماء غير الكافي أو عدم توازن العضلات أو العودة للنشاط مبكرًا بعد إصابة سابقة."}]},{"type":"paragraph","content":[{"type":"text","text":"الإحماء الصحيح الذي يرفع معدل ضربات القلب تدريجيًا ويُحرك المفاصل الأساسية يقلل من الإجهاد على العضلات والأربطة الباردة."}]},{"type":"paragraph","content":[{"type":"text","text":"تمارين القوة والثبات، خاصة للعضلات الداعمة للركبة والكاحل، تقلل بشكل ملحوظ من خطر الالتواءات والتمزقات."}]},{"type":"paragraph","content":[{"type":"text","text":"والأهم من ذلك، احترام فترة التعافي بعد إصابة سابقة بدلاً من التسرع في العودة، يمنع تحول مشكلة بسيطة إلى مشكلة متكررة."}]}]}'::jsonb
where id = '35000000-0000-0000-0000-000000000003';
update public.articles set
  content_en = '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"Arthroscopic surgery uses small incisions and a camera to diagnose and treat joint problems, while open surgery involves a larger incision for direct access."}]},{"type":"paragraph","content":[{"type":"text","text":"The primary advantages of arthroscopy are reduced tissue damage, less post-operative pain and typically a faster return to daily activity."}]},{"type":"paragraph","content":[{"type":"text","text":"That said, not every condition is suited to arthroscopy — complex reconstructions or severe joint damage may still require an open approach for the best long-term outcome."}]},{"type":"paragraph","content":[{"type":"text","text":"The right choice always depends on an accurate diagnosis, which is why imaging and a thorough clinical exam come before any surgical recommendation."}]}]}'::jsonb,
  content_ar = '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"تستخدم جراحة المناظير شقوقًا صغيرة وكاميرا لتشخيص وعلاج مشكلات المفصل، بينما تتطلب الجراحة المفتوحة شقًا أكبر للوصول المباشر."}]},{"type":"paragraph","content":[{"type":"text","text":"المزايا الأساسية للمنظار هي تقليل تلف الأنسجة وألم أقل بعد العملية وعودة أسرع للأنشطة اليومية غالبًا."}]},{"type":"paragraph","content":[{"type":"text","text":"مع ذلك، لا تناسب جراحة المناظير كل الحالات، فبعض عمليات إعادة البناء المعقدة أو التلف الشديد بالمفصل قد يتطلب جراحة مفتوحة لتحقيق أفضل نتيجة على المدى الطويل."}]},{"type":"paragraph","content":[{"type":"text","text":"يعتمد الاختيار الصحيح دائمًا على تشخيص دقيق، ولهذا يسبق الفحص بالأشعة والفحص السريري الشامل أي توصية جراحية."}]}]}'::jsonb
where id = '35000000-0000-0000-0000-000000000004';
update public.articles set
  content_en = '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"Long hours at a desk place sustained load on the lower back and neck, even with a comfortable chair. Small, consistent adjustments matter more than an expensive setup alone."}]},{"type":"paragraph","content":[{"type":"text","text":"Keeping the screen at eye level, feet flat on the floor and hips slightly above knee height reduces strain on the lumbar spine throughout the day."}]},{"type":"paragraph","content":[{"type":"text","text":"A short movement break every 45–60 minutes — even just standing and walking briefly — prevents the stiffness that builds up from prolonged static posture."}]},{"type":"paragraph","content":[{"type":"text","text":"If back pain persists despite these adjustments, it''s worth a professional evaluation rather than assuming it''s simply part of office life."}]}]}'::jsonb,
  content_ar = '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"الجلوس لساعات طويلة على المكتب يضع حملاً مستمرًا على أسفل الظهر والرقبة، حتى مع وجود كرسي مريح. التعديلات الصغيرة والمستمرة أهم من مجرد إعداد مكتب باهظ الثمن."}]},{"type":"paragraph","content":[{"type":"text","text":"الحفاظ على مستوى الشاشة عند مستوى العين، والقدمين مسطحتين على الأرض، والوركين أعلى قليلاً من الركبتين، يقلل من الإجهاد على العمود الفقري القطني طوال اليوم."}]},{"type":"paragraph","content":[{"type":"text","text":"أخذ استراحة حركية قصيرة كل 45-60 دقيقة، حتى لو كانت مجرد وقوف ومشي بسيط، يمنع التيبس الناتج عن الجلوس الثابت لفترات طويلة."}]},{"type":"paragraph","content":[{"type":"text","text":"إذا استمر ألم الظهر رغم هذه التعديلات، فمن الأفضل إجراء تقييم طبي متخصص بدلاً من افتراض أنه مجرد جزء طبيعي من العمل المكتبي."}]}]}'::jsonb
where id = '35000000-0000-0000-0000-000000000005';
update public.articles set
  content_en = '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"Most shoulder pain responds well to physiotherapy and conservative care, but severe arthritis or a badly damaged joint can eventually stop responding to non-surgical treatment."}]},{"type":"paragraph","content":[{"type":"text","text":"Key signs worth discussing with a surgeon include pain that disrupts sleep most nights, a noticeable loss of the ability to lift the arm, and little improvement after several months of dedicated physiotherapy."}]},{"type":"paragraph","content":[{"type":"text","text":"Modern shoulder replacement is a well-established procedure with a strong track record for restoring comfortable, functional movement."}]},{"type":"paragraph","content":[{"type":"text","text":"The decision is never made from an X-ray alone — it always follows a detailed conversation about symptoms, goals and daily activity level."}]}]}'::jsonb,
  content_ar = '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"يستجيب معظم ألم الكتف جيدًا للعلاج الطبيعي والرعاية التحفظية، لكن الالتهاب الشديد أو التلف الكبير بالمفصل قد يتوقف في النهاية عن الاستجابة للعلاج غير الجراحي."}]},{"type":"paragraph","content":[{"type":"text","text":"من العلامات المهمة التي تستحق مناقشتها مع الجراح: الألم الذي يعطل النوم في معظم الليالي، وفقدان ملحوظ للقدرة على رفع الذراع، وقلة التحسن بعد أشهر من العلاج الطبيعي الملتزم."}]},{"type":"paragraph","content":[{"type":"text","text":"يُعد استبدال مفصل الكتف الحديث إجراءً راسخًا بسجل قوي في استعادة حركة مريحة وفعالة."}]},{"type":"paragraph","content":[{"type":"text","text":"لا يُتخذ القرار أبدًا بناءً على الأشعة وحدها، بل يأتي دائمًا بعد نقاش تفصيلي حول الأعراض والأهداف ومستوى النشاط اليومي."}]}]}'::jsonb
where id = '35000000-0000-0000-0000-000000000006';
update public.articles set
  content_en = '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"A sudden pop, immediate swelling and a feeling of the knee ''giving way'' during a pivot or jump are the classic signs of an ACL tear in young athletes."}]},{"type":"paragraph","content":[{"type":"text","text":"Because the injury affects a still-developing joint, treatment planning has to balance the demands of the sport with protecting long-term knee health."}]},{"type":"paragraph","content":[{"type":"text","text":"For many young athletes, reconstructive surgery followed by a structured, sport-specific rehabilitation program offers the most reliable path back to competition."}]},{"type":"paragraph","content":[{"type":"text","text":"Just as important as the surgery itself is a disciplined, gradual return-to-play protocol that reduces the risk of a second injury."}]}]}'::jsonb,
  content_ar = '{"type":"doc","content":[{"type":"paragraph","content":[{"type":"text","text":"سماع صوت ''فرقعة'' مفاجئ، وتورم فوري، والشعور بـ''خيانة'' الركبة أثناء الالتفاف أو القفز، من العلامات الكلاسيكية لتمزق الرباط الصليبي لدى الرياضيين الصغار."}]},{"type":"paragraph","content":[{"type":"text","text":"ولأن الإصابة تؤثر على مفصل لا يزال في طور النمو، يجب أن يوازن التخطيط العلاجي بين متطلبات الرياضة والحفاظ على صحة الركبة على المدى الطويل."}]},{"type":"paragraph","content":[{"type":"text","text":"بالنسبة لكثير من الرياضيين الصغار، توفر جراحة إعادة البناء متبوعة ببرنامج تأهيل منظم ومخصص للرياضة المسار الأكثر موثوقية للعودة للمنافسة."}]},{"type":"paragraph","content":[{"type":"text","text":"لا يقل الالتزام ببروتوكول تدريجي ومنضبط للعودة للنشاط أهمية عن الجراحة نفسها، إذ يقلل من خطر تكرار الإصابة."}]}]}'::jsonb
where id = '35000000-0000-0000-0000-000000000007';

insert into public.article_seo (article_id, seo_title_en, seo_title_ar, meta_description_en, meta_description_ar)
select id, title_en || ' | Dr. Ayman El-Tanany', title_ar || ' | د. أيمن الطناني', excerpt_en, excerpt_ar
from public.articles;

-- ----------------------------------------------------------------------------
-- FAQs
-- ----------------------------------------------------------------------------
insert into public.faqs (question_en, question_ar, answer_en, answer_ar, display_order) values
('What should I bring to my first appointment?', 'ماذا أحضر معي في أول زيارة؟', 'Please bring any prior imaging (X-rays, MRI, CT), a list of current medications and a summary of your symptoms and their duration.', 'يُرجى إحضار أي صور أشعة سابقة (أشعة سينية، رنين مغناطيسي، أشعة مقطعية)، وقائمة بالأدوية الحالية، وملخص لأعراضك ومدتها.', 1),
('Do I need a referral to book a consultation?', 'هل أحتاج إلى تحويل لحجز استشارة؟', '[Clinic to confirm: whether a referral is needed to book a consultation.]', '[يرجى تأكيد العيادة: هل يلزم تحويل لحجز الاستشارة؟]', 2),
('How long does a typical joint replacement recovery take?', 'كم تستغرق فترة التعافي المعتادة من استبدال المفصل؟', 'Most patients resume light daily activity within 4–6 weeks, with full recovery typically within 3–6 months depending on the joint and procedure.', 'يستأنف معظم المرضى الأنشطة اليومية الخفيفة خلال 4-6 أسابيع، ويكتمل التعافي الكامل عادة خلال 3-6 أشهر حسب المفصل ونوع العملية.', 3),
('Is arthroscopic surgery painful?', 'هل جراحة المناظير مؤلمة؟', 'Because it''s minimally invasive, arthroscopy typically involves significantly less pain and a faster recovery than open surgery.', 'نظرًا لكونها طفيفة التوغل، تتضمن جراحة المناظير عادة ألمًا أقل بكثير وتعافيًا أسرع مقارنة بالجراحة المفتوحة.', 4),
('Can sports injuries be treated without surgery?', 'هل يمكن علاج الإصابات الرياضية دون جراحة؟', 'Many sports injuries respond well to physiotherapy and conservative care. Surgery is recommended only when necessary.', 'تستجيب العديد من الإصابات الرياضية جيدًا للعلاج الطبيعي والرعاية التحفظية، ولا يُنصح بالجراحة إلا عند الضرورة.', 5),
('What age is appropriate for joint replacement?', 'ما هو العمر المناسب لاستبدال المفصل؟', 'There is no fixed age — the decision depends on joint damage, pain levels and how much they limit your daily life.', 'لا يوجد عمر محدد، فالقرار يعتمد على درجة تلف المفصل ومستوى الألم ومدى تأثيره على حياتك اليومية.', 6),
('How soon can I walk after knee surgery?', 'متى يمكنني المشي بعد جراحة الركبة؟', 'Depending on the procedure, many patients begin supported walking within 24 hours with guided physiotherapy.', 'حسب نوع العملية، يبدأ العديد من المرضى المشي بمساعدة خلال 24 ساعة مع متابعة العلاج الطبيعي.', 7),
('Do you offer online or remote consultations?', 'هل تتوفر استشارات عن بُعد؟', '[Clinic to confirm: whether online or remote consultations are offered.]', '[يرجى تأكيد العيادة: هل تتوفر استشارات عن بُعد؟]', 8),
('What imaging is required before diagnosis?', 'ما هي الأشعة المطلوبة قبل التشخيص؟', 'This depends on your symptoms — commonly X-ray, and MRI for soft tissue or ligament concerns.', 'يعتمد ذلك على الأعراض، وعادةً ما تشمل الأشعة السينية، والرنين المغناطيسي في حالات الأنسجة الرخوة أو الأربطة.', 9),
('How can I book an appointment?', 'كيف يمكنني حجز موعد؟', 'Use the ''Book an Appointment'' button anywhere on the site, or reach out directly by phone or WhatsApp.', 'استخدم زر ''احجز موعدك'' في أي مكان بالموقع، أو تواصل مباشرة عبر الهاتف أو واتساب.', 10);
