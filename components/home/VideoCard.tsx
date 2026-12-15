import { GlassCard } from "@/components/ui/GlassCard";
import { VideoThumbnail } from "@/components/ui/VideoThumbnail";
import type { VideoItem } from "@/data/videos";
import type { Locale } from "@/lib/i18n/config";

export function VideoCard({ video, locale }: { video: VideoItem; locale: Locale }) {
  return (
    <GlassCard className="flex h-full flex-col overflow-hidden rounded-2xl p-2 sm:rounded-3xl sm:p-4">
      <VideoThumbnail
        video={{ poster: video.thumbnail, src: video.src, externalUrl: video.externalUrl }}
        title={video.title}
        locale={locale}
        imageSizes="(min-width: 1024px) 33vw, 50vw"
        durationLabel={video.duration}
        aspectRatio="portrait"
        href={`/${locale}/videos/${video.slug}`}
      />
      {/* Phones show two videos per row: category and title only; the description joins from sm up. */}
      <div className="flex flex-1 flex-col px-1.5 pb-2 pt-3 sm:p-4">
        <span className="text-xs font-semibold uppercase tracking-wide text-brand-accent-strong">
          {video.category[locale]}
        </span>
        <h3 className="mt-1.5 text-sm font-bold leading-snug text-brand-navy sm:mt-2 sm:text-lg">{video.title[locale]}</h3>
        <p className="mt-2 hidden flex-1 text-sm leading-relaxed text-brand-muted sm:block">{video.description[locale]}</p>
      </div>
    </GlassCard>
  );
}
