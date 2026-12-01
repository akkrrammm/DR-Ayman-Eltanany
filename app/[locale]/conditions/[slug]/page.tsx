import type { Metadata } from "next";
import { CareDetailPage, careMetadata, careStaticParams } from "@/components/detail/careDetail";

// One page per condition, generated from the CMS at build time. Hidden conditions
// get no page; the card pop-up on the Services page shows the same content.
export const dynamicParams = false;

export function generateStaticParams() {
  return careStaticParams("condition");
}

export async function generateMetadata({ params }: PageProps<"/[locale]/conditions/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  return careMetadata("condition", locale, slug);
}

export default async function Page({ params }: PageProps<"/[locale]/conditions/[slug]">) {
  const { locale, slug } = await params;
  return <CareDetailPage kind="condition" rawLocale={locale} slug={slug} />;
}
