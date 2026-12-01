import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/icons/Icon";
import { IconBadge } from "@/components/ui/IconBadge";
import { UiText } from "@/components/ui/UiText";
import type { ConditionItem } from "@/data/conditions";
import type { Locale } from "@/lib/i18n/config";

interface ConditionCardProps {
  condition: ConditionItem;
  locale: Locale;
  /** See ServiceCard — opens a detail modal instead of navigating when set. */
  onSelect?: () => void;
}

export function ConditionCard({ condition, locale, onSelect }: ConditionCardProps) {
  const className =
    "glass-card glass-card-hover glass-sheen group flex h-full w-full flex-col overflow-hidden rounded-3xl text-start";

  const body = (
    <>
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={condition.image.src}
          alt={condition.image.alt[locale]}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
        <div className="absolute start-4 top-4">
          <IconBadge icon={condition.icon} tone="glass" />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold text-brand-navy">{condition.title[locale]}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-brand-muted">{condition.description[locale]}</p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-accent-strong">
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
    // A real link to the condition's own page (for search engines, new tabs and no-JS);
    // a plain click opens the pop-up instead, as before.
    return (
      <a
        href={`/${locale}/conditions/${condition.slug}`}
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
    <Link href={`/${locale}/services#condition-${condition.slug}`} className={className}>
      {body}
    </Link>
  );
}
