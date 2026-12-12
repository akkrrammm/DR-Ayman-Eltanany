import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { buildPageMetadata, breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";
import { getPageSeo, getSeoConfig } from "@/lib/cms/publicSeo";
import { JsonLd } from "@/components/seo/JsonLd";
import { getContactSections } from "@/lib/cms/publicSections";
import { contactPhones, getContactInfo, getContactLocations, getContactFormSettings, getSocialLinks, getUiLabels } from "@/lib/cms/publicSettings";
import { toLocaleHref } from "@/lib/links";

import { Hero } from "@/components/home/Hero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ContactCallCard } from "@/components/contact/ContactCallCard";
import { LocationCard } from "@/components/contact/LocationCard";
import { ContactForm } from "@/components/contact/ContactForm";
import { Icon } from "@/components/icons/Icon";
import { Reveal } from "@/components/motion/Reveal";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  return buildPageMetadata(await getSeoConfig(), locale, "contact", await getPageSeo("contact"));
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;

  const [sections, contactInfo, locations, socialLinks, contactFormSettings, labels] = await Promise.all([
    getContactSections(),
    getContactInfo(),
    getContactLocations(),
    getSocialLinks(),
    getContactFormSettings(),
    getUiLabels(),
  ]);
  const contactIntro = sections.contactIntro;
  const phones = contactPhones(contactInfo);
  const hasHours = Boolean(contactInfo.workingHours[locale]);
  const hasEmail = Boolean(contactInfo.email);

  const [seo, seoConfig] = await Promise.all([getPageSeo("contact"), getSeoConfig()]);

  return (
    <>
      <JsonLd data={[webPageJsonLd(seoConfig, locale, "contact", seo.title[locale], seo.description[locale]), breadcrumbJsonLd(seoConfig, locale, "contact")]} />
      <Hero
        locale={locale}
        content={sections.hero.content}
        secondaryCta={{ label: sections.hero.secondaryCta.label, href: toLocaleHref(locale, sections.hero.secondaryCta.url) }}
        contactInfo={contactInfo}
        socialLinks={socialLinks}
      />

      {sections.contactCta && <ContactCallCard locale={locale} content={sections.contactCta} contactInfo={contactInfo} />}

      {contactIntro && (
      <section id="clinics" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24 lg:px-8" aria-labelledby="contact-heading">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            locale={locale}
            headingId="contact-heading"
            eyebrow={contactIntro.eyebrow}
            title={contactIntro.title}
            description={contactIntro.description}
          />

          <div className="mx-auto mt-12 grid max-w-6xl items-start gap-8 lg:grid-cols-2 lg:gap-10">
            <Reveal scale delay={0.05}>
              <div className="flex flex-col gap-6">
                {locations.map((location) => (
                  <LocationCard key={location.id} locale={locale} location={location} phones={phones} />
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div>
                <ContactForm
                  locale={locale}
                  fieldLabels={contactFormSettings.fieldLabels}
                  successMessage={contactFormSettings.successMessage}
                  errorMessage={contactFormSettings.errorMessage}
                  whatsappTemplate={contactFormSettings.whatsappTemplate}
                  whatsappHref={contactInfo.whatsappHref}
                  clinics={locations.map((location) => location.name)}
                />

                <div className="mt-6 flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-start">
                  <span className="text-xs font-semibold uppercase tracking-wide text-brand-muted">
                    {labels.reach_us_directly[locale]}
                  </span>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    {phones.map((phone) => (
                      <a
                        key={phone.href}
                        href={phone.href}
                        aria-label={`${labels.call_us_now[locale]} ${phone.display}`}
                        className="glass-panel flex h-11 items-center gap-2 rounded-xl px-3.5 text-sm font-semibold text-brand-navy transition-all duration-300 hover:-translate-y-0.5 hover:text-brand-accent"
                      >
                        <Icon name="phone" className="h-4 w-4" />
                        <span dir="ltr">{phone.display}</span>
                      </a>
                    ))}
                    {contactInfo.whatsappHref && (
                    <a
                      href={contactInfo.whatsappHref}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="glass-panel flex h-11 items-center gap-2 rounded-xl px-3.5 text-sm font-semibold text-brand-navy transition-all duration-300 hover:-translate-y-0.5 hover:text-brand-accent"
                    >
                      <Icon name="whatsapp" className="h-4 w-4" />
                      {labels.contact_method_whatsapp[locale]}
                    </a>
                    )}
                  </div>
                </div>

                {(hasHours || hasEmail) && (
                <div className="mt-6 grid gap-4 border-t border-brand-line/70 pt-6 sm:grid-cols-2">
                  {hasHours && (
                  <div className="flex items-start gap-3">
                    <Icon name="clock" className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" />
                    <p className="text-sm text-brand-muted">
                      <span className="font-semibold text-brand-ink">{labels.booking_times[locale]}:</span> {contactInfo.workingHours[locale]}
                    </p>
                  </div>
                  )}
                  {hasEmail && (
                  <div className="flex items-start gap-3">
                    <Icon name="mail" className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" />
                    <a href={contactInfo.emailHref} dir="ltr" className="text-sm text-brand-muted hover:text-brand-accent-strong">
                      {contactInfo.email}
                    </a>
                  </div>
                  )}
                </div>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      )}
    </>
  );
}
