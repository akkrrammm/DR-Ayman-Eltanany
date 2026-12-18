import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailShell } from "@/components/detail/DetailShell";
import { NO_ITEMS_SLUG } from "@/components/detail/careDetail";
import { CTASection } from "@/components/home/CTASection";
import { formatArticleDate } from "@/lib/dates";
import { JsonLd } from "@/components/seo/JsonLd";
import { RichText } from "@/components/ui/RichText";
import { UiText } from "@/components/ui/UiText";
import { getArticles } from "@/lib/cms/publicContent";
import { getArticleSeo, getSeoConfig } from "@/lib/cms/publicSeo";
import { getFinalCtaSettings } from "@/lib/cms/publicSettings";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { PAGE_BREADCRUMB_LABEL, absoluteUrl, articleJsonLd, breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import type { ArticleItem } from "@/data/articles";

// One page per published article, generated from the CMS at build time.
// Drafts and archived articles get no page (and never reach the sitemap).
export const dynamicParams = false;

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.length ? articles.map((article) => ({ slug: article.slug })) : [{ slug: NO_ITEMS_SLUG }];
}

async function findArticle(slug: string) {
  return (await getArticles()).find((article) => article.slug === slug);
}

function seoFor(article: ArticleItem) {
  return getArticleSeo(article.id, {
    title: article.title,
    fullTitle: article.seo?.title,
    description: article.seo?.description ?? article.excerpt,
    imageUrl: article.image.src,
  });
}

export async function generateMetadata({ params }: PageProps<"/[locale]/articles/[slug]">): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const article = await findArticle(slug);
  if (!article) return {};
  const [config, seo] = await Promise.all([getSeoConfig(), seoFor(article)]);
  return buildMetadata(config, locale, `articles/${slug}`, seo, { type: "article", publishedTime: article.date });
}

export default async function ArticlePage({ params }: PageProps<"/[locale]/articles/[slug]">) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;
  const article = await findArticle(slug);
  if (!article) notFound();

  const [config, seo, cta] = await Promise.all([getSeoConfig(), seoFor(article), getFinalCtaSettings()]);
  const path = `articles/${slug}`;
  const articlesLabel = PAGE_BREADCRUMB_LABEL.articles[locale];

  return (
    <>
      <JsonLd
        data={[
          articleJsonLd(config, locale, path, {
            headline: article.title[locale],
            description: seo.description[locale],
            imageUrl: absoluteUrl(config, seo.ogImageUrl ?? article.image.src),
            datePublished: article.date,
            author: article.author || config.siteName,
            section: article.category[locale],
          }),
          breadcrumbJsonLd(config, locale, [
            { name: articlesLabel, path: "articles" },
            { name: article.title[locale], path },
          ]),
        ]}
      />
      <DetailShell
        locale={locale}
        trail={[{ name: articlesLabel, href: `/${locale}/articles` }]}
        title={article.title[locale]}
        image={article.image}
        back={{ href: `/${locale}/articles`, label: "back_to_articles" }}
        meta={
          <div className="mb-4 flex flex-wrap items-center gap-3 text-xs font-medium text-brand-muted">
            {article.category[locale] && <span className="chip rounded-full px-3 py-1 font-semibold">{article.category[locale]}</span>}
            <time dateTime={article.date}>{formatArticleDate(article.date, locale)}</time>
            <span aria-hidden="true">·</span>
            <span>
              {article.readTimeMinutes} <UiText k="min_read" locale={locale} />
            </span>
          </div>
        }
      >
        <RichText doc={article.body[locale]} className="mt-6" />
      </DetailShell>
      <CTASection locale={locale} content={cta} />
    </>
  );
}
