import type { VideoItem } from "@/data/videos";
import { UiText } from "@/components/ui/UiText";
import type { IntroContent } from "@/lib/cms/publicSections";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import type { Locale } from "@/lib/i18n/config";
import { VideoCard } from "./VideoCard";

interface FeaturedVideosSectionProps {
  locale: Locale;
  intro: IntroContent;
  videos: VideoItem[];
}

export function FeaturedVideosSection({ locale, intro, videos }: FeaturedVideosSectionProps) {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8" aria-labelledby="videos-heading">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          locale={locale}
          headingId="videos-heading"
          eyebrow={intro.eyebrow}
          title={intro.title}
          description={intro.description}
        />

        <Stagger className="mt-10 flex flex-wrap justify-center gap-4 sm:mt-12 sm:gap-6">
          {videos.map((video) => (
            <StaggerItem key={video.id} className="w-[calc(50%-0.5rem)] sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
              <VideoCard video={video} locale={locale} />
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-12 flex justify-center">
          <Button href={`/${locale}/videos`} variant="secondary" withArrow>
            <UiText k="view_all_videos" locale={locale} />
          </Button>
        </div>
      </div>
    </section>
  );
}
