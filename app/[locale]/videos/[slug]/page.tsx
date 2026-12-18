import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { DetailShell } from "@/components/detail/DetailShell";
import { NO_ITEMS_SLUG } from "@/components/detail/careDetail";
import { CTASection } from "@/components/home/CTASection";
import { VideoThumbnail } from "@/components/ui/VideoThumbnail";
import { formatArticleDate, toIso8601Duration } from "@/lib/dates";
import { JsonLd } from "@/components/seo/JsonLd";
import { getVideos } from "@/lib/cms/publicContent";
import { getSeoConfig, itemTitle } from "@/lib/cms/publicSeo";
import { getFinalCtaSettings } from "@/lib/cms/publicSettings";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { PAGE_BREADCRUMB_LABEL, absoluteUrl, breadcrumbJsonLd, buildMetadata, videoObjectJsonLd, type SeoValues } from "@/lib/seo";
import type { VideoItem } from "@/data/videos";

// One page per video, generated from the CMS at build time — the same
// pattern as /services/[slug], /conditions/[slug] and /articles/[slug].
export const dynamicParams = false;

export async function generateStaticParams() {
  const videos = await getVideos();
  return videos.length ? videos.map((video) => ({ slug: video.slug })) : [{ slug: NO_ITEMS_SLUG }];
}

async function findVideo(slug: string) {
  return (await getVideos()).find((video) => video.slug === slug);
}

/** No per-video SEO override exists in the CMS yet — the title and
 *  description are the video's own real fields, nothing invented. */
async function seoFor(video: VideoItem): Promise<SeoValues> {
  const config = await getSeoConfig();
  return {
    title: itemTitle(video.title, config.siteName),
    description: video.description,
    ogImageUrl: video.thumbnail.src,
    isIndexed: true,
    isFollowed: true,
  };
}

export async function generateMetadata({ params }: PageProps<"/[locale]/videos/[slug]">): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const video = await findVideo(slug);
  if (!video) return {};
  const [config, seo] = await Promise.all([getSeoConfig(), seoFor(video)]);
  return buildMetadata(config, locale, `videos/${slug}`, seo);
}

export default async function VideoPage({ params }: PageProps<"/[locale]/videos/[slug]">) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;
  const video = await findVideo(slug);
  if (!video) notFound();

  const [config, seo, cta] = await Promise.all([getSeoConfig(), seoFor(video), getFinalCtaSettings()]);
  const path = `videos/${slug}`;
  const videosLabel = PAGE_BREADCRUMB_LABEL.videos[locale];

  return (
    <>
      <JsonLd
        data={[
          videoObjectJsonLd(config, locale, path, {
            name: video.title[locale],
            description: seo.description[locale],
            thumbnailUrl: absoluteUrl(config, video.thumbnail.src),
            uploadDate: video.publishedAt,
            duration: toIso8601Duration(video.duration),
            contentUrl: video.src ? absoluteUrl(config, video.src) : undefined,
            embedUrl: video.externalUrl || undefined,
          }),
          breadcrumbJsonLd(config, locale, [
            { name: videosLabel, path: "videos" },
            { name: video.title[locale], path },
          ]),
        ]}
      />
      <DetailShell
        locale={locale}
        trail={[{ name: videosLabel, href: `/${locale}/videos` }]}
        title={video.title[locale]}
        mediaAspect="aspect-[4/5] sm:aspect-[16/9]"
        media={
          // The videos are vertical (9:16): show the cover whole, centred on a
          // blurred copy of itself, rather than cropping it to the 16:9 frame.
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-brand-navy">
            <Image
              src={video.thumbnail.src}
              alt=""
              aria-hidden="true"
              fill
              sizes="(min-width: 768px) 48rem, 100vw"
              className="scale-125 object-cover opacity-70 blur-2xl"
            />
            <div className="absolute inset-0 bg-brand-navy/30" />
            <div className="relative aspect-[9/16] h-[88%]">
              <VideoThumbnail
                video={{ poster: video.thumbnail, src: video.src, externalUrl: video.externalUrl }}
                title={video.title}
                locale={locale}
                aspectRatio="portrait"
                className="shadow-glass-lg"
                imageSizes="(min-width: 768px) 15rem, 50vw"
                durationLabel={video.duration}
                priority
              />
            </div>
          </div>
        }
        meta={
          video.category[locale] ? (
            <div className="mb-4 flex flex-wrap items-center gap-3 text-xs font-medium text-brand-muted">
              <span className="chip rounded-full px-3 py-1 font-semibold">{video.category[locale]}</span>
              <time dateTime={video.publishedAt}>{formatArticleDate(video.publishedAt, locale)}</time>
            </div>
          ) : undefined
        }
      >
        <p className="mt-3 text-base leading-relaxed text-brand-muted">{video.description[locale]}</p>
      </DetailShell>
      <CTASection locale={locale} content={cta} />
    </>
  );
}
