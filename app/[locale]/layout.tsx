import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { fontVariables } from "@/lib/fonts";
import { isLocale, locales, localeDirection, localeTag, type Locale } from "@/lib/i18n/config";
import { siteContent } from "@/data/site";
import { siteEntityJsonLd } from "@/lib/seoStructuredData";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  getSiteBranding,
  getNavigationItems,
  getNavbarContent,
  getSocialLinks,
  getFooterContent,
  getContactInfo,
  getContactLocations,
  getUiLabels,
} from "@/lib/cms/publicSettings";
import { getSeoConfig } from "@/lib/cms/publicSeo";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { PageTransition } from "@/components/motion/PageTransition";
import { UiLabelsProvider } from "@/components/ui/UiLabelsProvider";

/** The bundled icon set (public/), replaced by the favicon uploaded under Global SEO when there is one. */
function siteIcons(faviconUrl: string | null): Metadata["icons"] {
  if (faviconUrl) return { icon: [{ url: faviconUrl }], apple: [{ url: faviconUrl }] };
  return {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.png", type: "image/png", sizes: "480x480" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

// The [locale] tree is pre-rendered at build time from Supabase content
// (static export). Only the locales above exist, so any other locale is a 404.
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "en";
  const seo = await getSeoConfig();

  return {
    metadataBase: new URL(seo.siteUrl),
    title: {
      template: `%s | ${seo.siteName}`,
      default: siteContent.seo.defaultTitle[locale],
    },
    description: seo.defaultDescription[locale],
    icons: siteIcons(seo.faviconUrl),
    robots: { index: seo.siteIndexable, follow: seo.siteFollowable },
    openGraph: {
      siteName: seo.siteName,
      title: siteContent.seo.defaultTitle[locale],
      description: seo.defaultDescription[locale],
      locale: localeTag[locale],
      type: "website",
      images: [seo.defaultOgImageUrl],
    },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;

  const [branding, navigationItems, navbar, socialLinks, footerContent, contactInfo, locations, labels, seo] = await Promise.all([
    getSiteBranding(),
    getNavigationItems(),
    getNavbarContent(),
    getSocialLinks(),
    getFooterContent(),
    getContactInfo(),
    getContactLocations(),
    getUiLabels(),
    getSeoConfig(),
  ]);

  return (
    <html lang={localeTag[locale]} dir={localeDirection[locale]} className={fontVariables}>
      <body className="antialiased">
        <UiLabelsProvider labels={labels}>
          <MotionProvider>
            <JsonLd
              data={siteEntityJsonLd({
                config: seo,
                locale,
                brandName: branding.name,
                credentials: branding.credentials,
                phoneHref: contactInfo.phoneHref,
                phone2Href: contactInfo.phone2Href,
                email: contactInfo.email,
                locations,
                socialLinks,
                imageUrl: seo.defaultOgImageUrl,
              })}
            />
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-brand-navy focus:shadow-glass"
            >
              {labels.skip_to_content[locale]}
            </a>
            <Navbar
              locale={locale}
              navigationItems={navigationItems}
              brandName={branding.name}
              brandCredentials={branding.credentials}
              logo={branding.logo}
              appointment={navbar}
            />
            <PageTransition>
              <main id="main-content">{children}</main>
            </PageTransition>
            <Footer
              locale={locale}
              navigationItems={navigationItems}
              socialLinks={socialLinks}
              brandName={branding.name}
              brandCredentials={branding.credentials}
              tagline={footerContent.tagline}
              rights={footerContent.rights}
              contactInfo={contactInfo}
              locations={locations}
              labels={labels}
              logo={branding.logo}
            />
          </MotionProvider>
        </UiLabelsProvider>
      </body>
    </html>
  );
}
