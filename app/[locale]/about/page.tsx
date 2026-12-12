import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { toLocaleHref } from "@/lib/links";
import { buildPageMetadata, breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";
import { getPageSeo, getSeoConfig } from "@/lib/cms/publicSeo";
import { JsonLd } from "@/components/seo/JsonLd";
import { getAboutSections } from "@/lib/cms/publicSections";
import {
  getCertificates,
  getCareerMilestones,
  getStatistics,
  getFeaturedServices,
  getDoctorGallery,
  getResearchPapers,
  getReviews,
} from "@/lib/cms/publicContent";

import { Hero } from "@/components/home/Hero";
import { AboutDoctorSection } from "@/components/about/AboutDoctorSection";
import { CertificatesSection } from "@/components/about/CertificatesSection";
import { StatsSection } from "@/components/home/StatsSection";
import { CareerSection } from "@/components/about/CareerSection";
import { SpecialtiesSection } from "@/components/home/SpecialtiesSection";
import { ReviewsSection } from "@/components/about/ReviewsSection";
import { DoctorGallerySection } from "@/components/about/DoctorGallerySection";
import { ResearchSection } from "@/components/about/ResearchSection";
import { CTASection } from "@/components/home/CTASection";
import { getFinalCtaSettings, getContactInfo, getSocialLinks } from "@/lib/cms/publicSettings";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  return buildPageMetadata(await getSeoConfig(), locale, "about", await getPageSeo("about"));
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;

  const [sections, certificates, careerMilestones, statistics, services, reviews, doctorGallery, researchPapers, cta, contactInfo, socialLinks] =
    await Promise.all([
      getAboutSections(),
      getCertificates(),
      getCareerMilestones(),
      getStatistics(),
      getFeaturedServices(),
      getReviews(),
      getDoctorGallery(),
      getResearchPapers(),
      getFinalCtaSettings(),
      getContactInfo(),
      getSocialLinks(),
    ]);

  const [seo, seoConfig] = await Promise.all([getPageSeo("about"), getSeoConfig()]);

  return (
    <>
      <JsonLd data={[webPageJsonLd(seoConfig, locale, "about", seo.title[locale], seo.description[locale]), breadcrumbJsonLd(seoConfig, locale, "about")]} />
      <Hero
        locale={locale}
        content={sections.hero.content}
        primaryCta={{ label: sections.hero.primaryCta.label, href: toLocaleHref(locale, sections.hero.primaryCta.url) }}
        secondaryCta={{ label: sections.hero.secondaryCta.label, href: toLocaleHref(locale, sections.hero.secondaryCta.url) }}
        contactInfo={contactInfo}
        socialLinks={socialLinks}
      />
      {sections.aboutDoctor && <AboutDoctorSection locale={locale} content={sections.aboutDoctor} />}
      {sections.certificatesIntro && certificates.length > 0 && (
        <CertificatesSection locale={locale} intro={sections.certificatesIntro} certificates={certificates} />
      )}
      {sections.showStatistics && <StatsSection locale={locale} statistics={statistics} />}
      {sections.careerIntro && <CareerSection locale={locale} intro={sections.careerIntro} careerMilestones={careerMilestones} />}
      {sections.specialtiesIntro && (
        <SpecialtiesSection locale={locale} intro={sections.specialtiesIntro} specialties={services} />
      )}
      {sections.reviewsIntro && reviews.length > 0 && (
        <ReviewsSection locale={locale} intro={sections.reviewsIntro} reviews={reviews} />
      )}
      {sections.doctorGalleryIntro && doctorGallery.length > 0 && (
        <DoctorGallerySection locale={locale} intro={sections.doctorGalleryIntro} photos={doctorGallery} />
      )}
      {sections.researchIntro && researchPapers.length > 0 && (
        <ResearchSection locale={locale} intro={sections.researchIntro} papers={researchPapers} />
      )}
      <CTASection locale={locale} content={cta} />
    </>
  );
}
