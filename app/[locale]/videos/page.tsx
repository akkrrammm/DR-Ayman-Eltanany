import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { toLocaleHref } from "@/lib/links";
import { buildPageMetadata, breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";
import { getPageSeo, getSeoConfig } from "@/lib/cms/publicSeo";
import { JsonLd } from "@/components/seo/JsonLd";
import { getVideosHero } from "@/lib/cms/publicSections";
import { getVideos } from "@/lib/cms/publicContent";
import { getFinalCtaSettings, getContactInfo, getSocialLinks } from "@/lib/cms/publicSettings";

import { Hero } from "@/components/home/Hero";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { VideoCard } from "@/components/home/VideoCard";
import { CTASection } from "@/components/home/CTASection";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  return buildPageMetadata(await getSeoConfig(), locale, "videos", await getPageSeo("videos"));
}

export default async function VideosPage({ params }: PageProps<"/[locale]/videos">) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;

  const [hero, videos, cta, contactInfo, socialLinks] = await Promise.all([
    getVideosHero(),
    getVideos(),
    getFinalCtaSettings(),
    getContactInfo(),
    getSocialLinks(),
  ]);

  const [seo, seoConfig] = await Promise.all([getPageSeo("videos"), getSeoConfig()]);

  return (
    <>
      <JsonLd data={[webPageJsonLd(seoConfig, locale, "videos", seo.title[locale], seo.description[locale]), breadcrumbJsonLd(seoConfig, locale, "videos")]} />
      <Hero
        locale={locale}
        content={hero.content}
        primaryCta={{ label: hero.primaryCta.label, href: toLocaleHref(locale, hero.primaryCta.url) }}
        secondaryCta={{ label: hero.secondaryCta.label, href: toLocaleHref(locale, hero.secondaryCta.url) }}
        contactInfo={contactInfo}
        socialLinks={socialLinks}
      />

      <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8" aria-label="Video library">
        <div className="mx-auto max-w-7xl">
          <Stagger className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {videos.map((video) => (
              <StaggerItem key={video.id} className="w-[calc(50%-0.5rem)] sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
                <VideoCard video={video} locale={locale} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTASection locale={locale} content={cta} />
    </>
  );
}
