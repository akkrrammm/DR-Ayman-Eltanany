import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailShell } from "@/components/detail/DetailShell";
import { CareItemBody } from "@/components/services/CareItemBody";
import { CTASection } from "@/components/home/CTASection";
import { IconBadge } from "@/components/ui/IconBadge";
import { JsonLd } from "@/components/seo/JsonLd";
import { getConditions, getServices } from "@/lib/cms/publicContent";
import { getConditionSeo, getSeoConfig, getServiceSeo } from "@/lib/cms/publicSeo";
import { getFinalCtaSettings } from "@/lib/cms/publicSettings";
import type { CareItem } from "@/lib/content";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { PAGE_BREADCRUMB_LABEL, absoluteUrl, breadcrumbJsonLd, buildMetadata, medicalItemJsonLd } from "@/lib/seo";

export type CareKind = "service" | "condition";

/** A static export needs at least one path per route; this one renders a 404. */
export const NO_ITEMS_SLUG = "__none__";

const segment = (kind: CareKind) => (kind === "service" ? "services" : "conditions");
const load = (kind: CareKind) => (kind === "service" ? getServices() : getConditions());

async function findItem(kind: CareKind, slug: string): Promise<CareItem | undefined> {
  return (await load(kind)).find((item) => item.slug === slug);
}

async function seoFor(kind: CareKind, item: CareItem) {
  const defaults = { title: item.title, fullTitle: item.seo?.title, description: item.seo?.description ?? item.description, imageUrl: item.image.src };
  return kind === "service" ? getServiceSeo(item.id, defaults) : getConditionSeo(item.id, defaults);
}

export async function careStaticParams(kind: CareKind) {
  const items = await load(kind);
  return items.length ? items.map((item) => ({ slug: item.slug })) : [{ slug: NO_ITEMS_SLUG }];
}

export async function careMetadata(kind: CareKind, rawLocale: string, slug: string): Promise<Metadata> {
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const item = await findItem(kind, slug);
  if (!item) return {};
  const [config, seo] = await Promise.all([getSeoConfig(), seoFor(kind, item)]);
  return buildMetadata(config, locale, `${segment(kind)}/${slug}`, seo);
}

export async function CareDetailPage({ kind, rawLocale, slug }: { kind: CareKind; rawLocale: string; slug: string }) {
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;
  const item = await findItem(kind, slug);
  if (!item) notFound();

  const [config, seo, cta] = await Promise.all([getSeoConfig(), seoFor(kind, item), getFinalCtaSettings()]);
  const path = `${segment(kind)}/${slug}`;
  const servicesLabel = PAGE_BREADCRUMB_LABEL.services[locale];

  return (
    <>
      <JsonLd
        data={[
          medicalItemJsonLd(config, locale, path, {
            kind,
            name: item.title[locale],
            description: seo.description[locale],
            imageUrl: absoluteUrl(config, item.image.src),
          }),
          breadcrumbJsonLd(config, locale, [
            { name: servicesLabel, path: "services" },
            { name: item.title[locale], path },
          ]),
        ]}
      />
      <DetailShell
        locale={locale}
        trail={[{ name: servicesLabel, href: `/${locale}/services` }]}
        title={item.title[locale]}
        image={item.image}
        imageBadge={<IconBadge icon={item.icon} />}
        back={{ href: `/${locale}/services`, label: "back_to_services" }}
      >
        <CareItemBody item={item} locale={locale} headingLevel="h2" />
      </DetailShell>
      <CTASection locale={locale} content={cta} />
    </>
  );
}
