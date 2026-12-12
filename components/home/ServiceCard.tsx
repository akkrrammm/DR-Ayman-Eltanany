import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/icons/Icon";
import { IconBadge } from "@/components/ui/IconBadge";
import { UiText } from "@/components/ui/UiText";
import type { SpecialtyItem } from "@/data/specialties";
import type { Locale } from "@/lib/i18n/config";

interface ServiceCardProps {
  specialty: SpecialtyItem;
  locale: Locale;
  /**
   * When provided, the card becomes a button that opens this handler (used
   * by the Services page to open the detail modal) instead of navigating.
   * Every other usage (Home page) is unaffected and keeps linking to
   * /services#service-{slug}.
   */
  onSelect?: () => void;
}

export function ServiceCard({ specialty, locale, onSelect }: ServiceCardProps) {
  const className =
    // Phones: a compact row (thumbnail beside the text). From sm up: the full card with a 4:3 image.
    "glass-card glass-card-hover glass-sheen group flex h-full w-full flex-row overflow-hidden rounded-3xl text-start sm:flex-col";

  const body = (
    <>
      <div className="relative m-3 me-0 h-24 w-24 shrink-0 overflow-hidden rounded-2xl sm:m-0 sm:aspect-[4/3] sm:h-auto sm:w-full sm:rounded-none">
        <Image
          src={specialty.image.src}
          alt={specialty.image.alt[locale]}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 96px"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
        <div className="absolute start-4 top-4 hidden sm:block">
          <IconBadge icon={specialty.icon} tone="glass" />
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-6">
        <h3 className="text-base font-bold leading-snug text-brand-navy sm:text-lg">{specialty.title[locale]}</h3>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-brand-muted sm:mt-2">{specialty.description[locale]}</p>
        <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand-accent-strong sm:mt-4">
          <UiText k="learn_more" locale={locale} />
          <Icon
            name="arrow"
            className="h-4 w-4 rtl:rotate-180 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
          />
        </span>
      </div>
    </>
  );

  if (onSelect) {
    // A real link to the service's own page (for search engines, new tabs and no-JS);
    // a plain click opens the pop-up instead, as before.
    return (
      <a
        href={`/${locale}/services/${specialty.slug}`}
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
          event.preventDefault();
          onSelect();
        }}
        aria-haspopup="dialog"
        className={className}
      >
        {body}
      </a>
    );
  }

  return (
    <Link href={`/${locale}/services#service-${specialty.slug}`} className={className}>
      {body}
    </Link>
  );
}
