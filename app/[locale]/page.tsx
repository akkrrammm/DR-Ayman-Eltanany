import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { toLocaleHref } from "@/lib/links";
import { buildPageMetadata, webPageJsonLd } from "@/lib/seo";
import { getPageSeo, getSeoConfig } from "@/lib/cms/publicSeo";
import { JsonLd } from "@/components/seo/JsonLd";
import { getHomeSections } from "@/lib/cms/publicSections";
import {
  getFeaturedServices,
  getFeaturedConditions,
  getStatistics,
  getFeaturedVideos,
  getFaqs,
  getFeaturedArticles,
  getTrustPoints,
} from "@/lib/cms/publicContent";
import { contactPhones, getContactInfo, getContactLocations, getFinalCtaSettings, getSocialLinks } from "@/lib/cms/publicSettings";

import { Hero } from "@/components/home/Hero";
import { StatsSection } from "@/components/home/StatsSection";
import { DoctorIntroSection } from "@/components/home/DoctorIntroSection";
import { SpecialtiesSection } from "@/components/home/SpecialtiesSection";
import { ConditionsSection } from "@/components/home/ConditionsSection";
import { TrustSection } from "@/components/home/TrustSection";
import { FeaturedVideosSection } from "@/components/home/FeaturedVideosSection";
import { FAQSection } from "@/components/home/FAQSection";
import { FeaturedArticlesSection } from "@/components/home/FeaturedArticlesSection";
import { ClinicsSection } from "@/components/home/ClinicsSection";
import { CTASection } from "@/components/home/CTASection";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";

  return buildPageMetadata(await getSeoConfig(), locale, "", await getPageSeo(""));
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;

  const [sections, services, conditions, statistics, featuredVideos, faqItems, featuredArticles, cta, contactInfo, socialLinks, trustPoints, locations] =
    await Promise.all([
      getHomeSections(),
      getFeaturedServices(),
      getFeaturedConditions(),
      getStatistics(),
      getFeaturedVideos(),
      getFaqs(),
      getFeaturedArticles(),
      getFinalCtaSettings(),
      getContactInfo(),
      getSocialLinks(),
      getTrustPoints(),
      getContactLocations(),
    ]);

  const [seo, seoConfig] = await Promise.all([getPageSeo(""), getSeoConfig()]);

  return (
    <>
      <JsonLd data={webPageJsonLd(seoConfig, locale, "", seo.title[locale], seo.description[locale])} />
      <Hero
        locale={locale}
        content={sections.hero.content}
        primaryCta={{ label: sections.hero.primaryCta.label, href: toLocaleHref(locale, sections.hero.primaryCta.url) }}
        secondaryCta={{ label: sections.hero.secondaryCta.label, href: toLocaleHref(locale, sections.hero.secondaryCta.url) }}
        contactInfo={contactInfo}
        socialLinks={socialLinks}
      />
      {sections.showStatistics && <StatsSection locale={locale} statistics={statistics} />}
      {sections.doctorIntro && <DoctorIntroSection locale={locale} content={sections.doctorIntro} />}
      {sections.specialtiesIntro && <SpecialtiesSection locale={locale} intro={sections.specialtiesIntro} specialties={services} />}
      {sections.conditionsIntro && <ConditionsSection locale={locale} intro={sections.conditionsIntro} conditions={conditions} />}
      {sections.whyTrust && <TrustSection locale={locale} content={sections.whyTrust} trustPoints={trustPoints} />}
      {sections.featuredVideosIntro && (
        <FeaturedVideosSection locale={locale} intro={sections.featuredVideosIntro} videos={featuredVideos} />
      )}
      {sections.faqIntro && <FAQSection locale={locale} intro={sections.faqIntro} faqItems={faqItems} />}
      {sections.featuredArticlesIntro && (
        <FeaturedArticlesSection locale={locale} intro={sections.featuredArticlesIntro} articles={featuredArticles} />
      )}
      {sections.clinicsIntro && (
        <ClinicsSection
          locale={locale}
          intro={sections.clinicsIntro}
          locations={locations}
          phones={contactPhones(contactInfo)}
          cta={{ label: sections.hero.primaryCta.label, href: toLocaleHref(locale, sections.hero.primaryCta.url) }}
        />
      )}
      <CTASection locale={locale} content={cta} />
    </>
  );
}
