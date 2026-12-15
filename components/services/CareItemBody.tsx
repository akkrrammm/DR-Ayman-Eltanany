import Link from "next/link";
import { Icon } from "@/components/icons/Icon";
import { Button } from "@/components/ui/Button";
import { UiText } from "@/components/ui/UiText";
import type { CareItem } from "@/lib/content";
import type { Locale } from "@/lib/i18n/config";
import { toLocaleHref } from "@/lib/links";
import type { UiLabelKey } from "@/lib/uiLabels";

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="space-y-4 text-base leading-relaxed text-brand-ink-soft">
      {items.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </div>
  );
}

function BlockHeading({ k, locale, as: Tag = "h3" }: { k: UiLabelKey; locale: Locale; as?: "h2" | "h3" }) {
  return (
    <Tag className="text-xs font-bold uppercase tracking-wider text-brand-navy">
      <UiText k={k} locale={locale} />
    </Tag>
  );
}

/**
 * Everything below the image in a service's or condition's pop-up — and the
 * body of its own page. All of it comes from the CMS (Content → Services /
 * Conditions); optional blocks stay hidden until they have content.
 *
 * `headingLevel` picks the tag for these section labels: the pop-up (whose
 * own title is an `h2`) keeps the default `h3`; the full page (whose title
 * is an `h1`) passes `h2` so the page's heading order never skips a level.
 */
export function CareItemBody({ item, locale, headingLevel = "h3" }: { item: CareItem; locale: Locale; headingLevel?: "h2" | "h3" }) {
  const treatment = item.treatment[locale];
  const additional = item.additional[locale];

  return (
    <>
      <p className="mt-3 text-base leading-relaxed text-brand-muted">{item.description[locale]}</p>

      {item.details[locale].length > 0 && (
        <div className="mt-6">
          <Paragraphs items={item.details[locale]} />
        </div>
      )}

      {item.benefits[locale].length > 0 && (
        <div className="mt-8">
          <BlockHeading k={item.kind === "condition" ? "symptoms_heading" : "key_benefits"} locale={locale} as={headingLevel} />
          <ul className="mt-4 space-y-3">
            {item.benefits[locale].map((benefit, index) => (
              <li key={index} className="flex items-start gap-3 text-sm leading-relaxed text-brand-ink-soft">
                <span className="chip mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full">
                  <Icon name="check" className="h-3 w-3" />
                </span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      )}

      {treatment.length > 0 && (
        <div className="mt-8">
          <BlockHeading k="treatment_info" locale={locale} as={headingLevel} />
          <div className="mt-4">
            <Paragraphs items={treatment} />
          </div>
        </div>
      )}

      {additional.length > 0 && (
        <div className="mt-8">
          <BlockHeading k="additional_info" locale={locale} as={headingLevel} />
          <div className="mt-4">
            <Paragraphs items={additional} />
          </div>
        </div>
      )}

      {item.related.length > 0 && (
        <div className="mt-8">
          <BlockHeading k={item.related[0].kind === "condition" ? "related_conditions" : "related_services"} locale={locale} as={headingLevel} />
          <ul className="mt-4 flex flex-wrap gap-2">
            {item.related.map((related) => (
              <li key={`${related.kind}-${related.slug}`}>
                <Link
                  href={`/${locale}/${related.kind === "service" ? "services" : "conditions"}/${related.slug}`}
                  className="chip inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors hover:text-brand-navy"
                >
                  {related.title[locale]}
                  <Icon name="arrow" className="h-3.5 w-3.5 rtl:rotate-180" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {item.cta && (
        <div className="mt-8">
          <Button href={toLocaleHref(locale, item.cta.url)} withArrow>
            {item.cta.label[locale]}
          </Button>
        </div>
      )}
    </>
  );
}
