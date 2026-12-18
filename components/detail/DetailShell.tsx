import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/icons/Icon";
import { GlassCard } from "@/components/ui/GlassCard";
import { UiText } from "@/components/ui/UiText";
import { Reveal } from "@/components/motion/Reveal";
import { HOME_BREADCRUMB_LABEL } from "@/lib/seo";
import type { Locale } from "@/lib/i18n/config";
import type { MediaImage } from "@/lib/types";
import type { UiLabelKey } from "@/lib/uiLabels";

interface DetailShellProps {
  locale: Locale;
  /** The trail between Home and this page, e.g. Services. */
  trail: { name: string; href: string }[];
  title: string;
  /** The hero image. Omit when passing `media` instead. */
  image?: MediaImage;
  /** Replaces the plain hero image with custom content — e.g. a playable
   *  video thumbnail on a video's own page. `image` is ignored when set. */
  media?: ReactNode;
  /** The hero frame's shape (Tailwind aspect classes). 16:9 unless set — e.g.
   *  taller on phones for a vertical video. */
  mediaAspect?: string;
  /** Drawn over the image, bottom-start (an icon badge). */
  imageBadge?: ReactNode;
  /** Small line above the title (category, date...). */
  meta?: ReactNode;
  back?: { href: string; label: UiLabelKey };
  children: ReactNode;
}

/**
 * The page version of a pop-up: same glass card, same image treatment, same
 * typography — at a full URL of its own, so each service, condition,
 * article and video can be found, shared and indexed.
 */
export function DetailShell({ locale, trail, title, image, media, mediaAspect = "aspect-[16/9]", imageBadge, meta, back, children }: DetailShellProps) {
  const crumbs = [{ name: HOME_BREADCRUMB_LABEL[locale], href: `/${locale}` }, ...trail];
  return (
    <section className="px-4 pb-8 pt-10 sm:px-6 sm:pt-14 lg:px-8" data-band="plain">
      <div className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-brand-muted">
            {crumbs.map((crumb) => (
              <li key={crumb.href} className="flex items-center gap-1.5">
                <Link href={crumb.href} className="-my-2 inline-block py-2 hover:text-brand-accent-strong">
                  {crumb.name}
                </Link>
                <Icon name="chevron-down" className="h-3 w-3 -rotate-90 rtl:rotate-90" aria-hidden="true" />
              </li>
            ))}
            <li aria-current="page" className="font-semibold text-brand-ink">
              {title}
            </li>
          </ol>
        </nav>

        <Reveal scale>
          <GlassCard as="article" hover={false} className="mt-6 overflow-hidden p-0">
            <div className={`relative ${mediaAspect} w-full overflow-hidden`}>
              {media ? (
                media
              ) : image ? (
                <>
                  <Image src={image.src} alt={image.alt[locale]} fill priority sizes="(min-width: 768px) 48rem, 100vw" className="object-cover" style={image.position ? { objectPosition: image.position } : undefined} />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/45 via-brand-navy/5 to-transparent" />
                </>
              ) : null}
              {imageBadge && <div className="absolute bottom-4 start-4">{imageBadge}</div>}
            </div>
            <div className="p-6 sm:p-10">
              {meta}
              <h1 className="text-3xl font-bold text-brand-navy sm:text-4xl">{title}</h1>
              {children}
            </div>
          </GlassCard>
        </Reveal>

        {back && (
          <Link href={back.href} className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-accent-strong hover:text-brand-navy">
            <Icon name="arrow" className="h-4 w-4 rotate-180 rtl:rotate-0" />
            <UiText k={back.label} locale={locale} />
          </Link>
        )}
      </div>
    </section>
  );
}
