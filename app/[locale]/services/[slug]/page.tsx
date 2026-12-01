import type { Metadata } from "next";
import { CareDetailPage, careMetadata, careStaticParams } from "@/components/detail/careDetail";

// One page per service, generated from the CMS at build time. Hidden services
// get no page; the card pop-up on the Services page shows the same content.
export const dynamicParams = false;

export function generateStaticParams() {
  return careStaticParams("service");
}

export async function generateMetadata({ params }: PageProps<"/[locale]/services/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  return careMetadata("service", locale, slug);
}

export default async function Page({ params }: PageProps<"/[locale]/services/[slug]">) {
  const { locale, slug } = await params;
  return <CareDetailPage kind="service" rawLocale={locale} slug={slug} />;
}
