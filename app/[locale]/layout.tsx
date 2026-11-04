import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import { fontVariables } from "@/lib/fonts";
import { isLocale, locales, localeDirection, localeTag, type Locale } from "@/lib/i18n/config";
import { siteContent } from "@/data/site";
import { SITE_URL, OG_IMAGE_PATH, absoluteUrl } from "@/lib/seo";
import { siteEntityJsonLd } from "@/lib/seoStructuredData";
import { JsonLd } from "@/components/seo/JsonLd";
import { getSiteBranding, getNavigationItems, getSocialLinks, getFooterContent, getContactInfo, getContactLocations } from "@/lib/cms/publicSettings";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { PageTransition } from "@/components/motion/PageTransition";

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

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      template: siteContent.seo.titleTemplate[locale],
      default: siteContent.seo.defaultTitle[locale],
    },
    description: siteContent.seo.defaultDescription[locale],
    openGraph: {
      siteName: "Dr. Ayman El-Tanany",
      title: siteContent.seo.defaultTitle[locale],
      description: siteContent.seo.defaultDescription[locale],
      locale: localeTag[locale],
      type: "website",
    },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale;

  const [branding, navigationItems, socialLinks, footerContent, contactInfo, locations] = await Promise.all([
    getSiteBranding(),
    getNavigationItems(),
    getSocialLinks(),
    getFooterContent(),
    getContactInfo(),
    getContactLocations(),
  ]);

  return (
    <html lang={localeTag[locale]} dir={localeDirection[locale]} className={fontVariables}>
      <body className="antialiased">
        <MotionProvider>
          <JsonLd
            data={siteEntityJsonLd({
              locale,
              brandName: branding.name,
              credentials: branding.credentials,
              phoneHref: contactInfo.phoneHref,
              email: contactInfo.email,
              locations,
              socialLinks,
              imageUrl: absoluteUrl(OG_IMAGE_PATH),
            })}
          />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-brand-purple focus:shadow-glass"
          >
            {siteContent.actions.skipToContent[locale]}
          </a>
          <Navbar
            locale={locale}
            navigationItems={navigationItems}
            brandName={branding.name}
            brandCredentials={branding.credentials}
            logo={branding.logo}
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
          />
        </MotionProvider>
      </body>
    </html>
  );
}
