import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { toLocaleHref } from "@/lib/links";
import { buildPageMetadata, breadcrumbJsonLd, webPageJsonLd } from "@/lib/seo";
import { getPageSeo, getSeoConfig } from "@/lib/cms/publicSeo";
import { JsonLd } from "@/components/seo/JsonLd";
import { getArticlesHero } from "@/lib/cms/publicSections";
import { getArticles } from "@/lib/cms/publicContent";
import { getFinalCtaSettings, getContactInfo, getSocialLinks } from "@/lib/cms/publicSettings";

import { Hero } from "@/components/home/Hero";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { FeaturedArticle } from "@/components/articles/FeaturedArticle";
import { ArticleCard } from "@/components/home/ArticleCard";
import { CTASection } from "@/components/home/CTASection";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  return buildPageMetadata(await getSeoConfig(), locale, "articles", await getPageSeo("articles"));
}

export default async function ArticlesPage({ params }: PageProps<"/[locale]/articles">) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;

  const [hero, articles, cta, contactInfo, socialLinks] = await Promise.all([
    getArticlesHero(),
    getArticles(),
    getFinalCtaSettings(),
    getContactInfo(),
    getSocialLinks(),
  ]);

  // The most recently published article leads the page as the large,
  // editorial feature; everything else fills the grid beneath it.
  const [mainArticle, ...restArticles] = [...articles].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const otherArticles = restArticles;

  const [seo, seoConfig] = await Promise.all([getPageSeo("articles"), getSeoConfig()]);

  return (
    <>
      <JsonLd data={[webPageJsonLd(seoConfig, locale, "articles", seo.title[locale], seo.description[locale]), breadcrumbJsonLd(seoConfig, locale, "articles")]} />
      <Hero
        locale={locale}
        content={hero.content}
        primaryCta={{ label: hero.primaryCta.label, href: toLocaleHref(locale, hero.primaryCta.url) }}
        secondaryCta={{ label: hero.secondaryCta.label, href: toLocaleHref(locale, hero.secondaryCta.url) }}
        contactInfo={contactInfo}
        socialLinks={socialLinks}
      />

      {mainArticle && (
        <section className="px-4 pt-16 pb-4 sm:px-6 sm:pt-24 lg:px-8" aria-label="Featured article" data-band="alt">
          <div className="mx-auto max-w-7xl">
            <FeaturedArticle article={mainArticle} locale={locale} />
          </div>
        </section>
      )}

      <section className="px-4 py-12 sm:px-6 sm:py-16 lg:px-8" aria-label="More articles">
        <div className="mx-auto max-w-7xl">
          <Stagger className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {otherArticles.map((article) => (
              <StaggerItem key={article.id} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
                <ArticleCard article={article} locale={locale} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTASection locale={locale} content={cta} />
    </>
  );
}
