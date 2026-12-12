import Image from "next/image";
import { heroContent, type HeroContent } from "@/data/hero";
import { siteContent } from "@/data/site";
import type { SocialLink } from "@/data/contact";
import type { Locale } from "@/lib/i18n/config";
import type { Localized } from "@/lib/types";
import type { ContactInfo } from "@/lib/cms/publicSettings";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { HeroContactPanel } from "./HeroContactPanel";

interface HeroCta {
  label: Localized;
  href: string;
}

interface HeroProps {
  locale: Locale;
  /** Defaults to the Home page's hero content — every other page supplies its own. */
  content?: HeroContent;
  primaryCta?: HeroCta;
  secondaryCta?: HeroCta;
  contactInfo: ContactInfo;
  socialLinks: SocialLink[];
}

/**
 * The site's one Hero design — full-bleed image, legibility scrim, floating
 * contact panel. Every page uses this exact component; only the text and
 * (optionally) the two CTAs change per page.
 */
export function Hero({ locale, content = heroContent, primaryCta, secondaryCta, contactInfo, socialLinks }: HeroProps) {
  const localeRoot = `/${locale}`;
  // Arabic mirrors the layout (text on the right), so it uses the photo composed for that side.
  const image = locale === "ar" && content.imageRtl ? content.imageRtl : content.image;

  const primary = primaryCta ?? { label: siteContent.actions.bookAppointment, href: `${localeRoot}/contact` };
  const secondary = secondaryCta ?? { label: siteContent.actions.exploreServices, href: `${localeRoot}/services` };

  return (
    <section className="mx-3 mt-3 sm:mx-6 sm:mt-5 lg:mx-8" aria-label="Hero">
      <div className="relative isolate overflow-hidden rounded-[2rem] sm:min-h-[700px] lg:min-h-[800px] lg:rounded-[2.5rem]">
        <Image
          src={image.src}
          alt={image.alt[locale]}
          fill
          priority
          sizes="100vw"
          style={{ objectPosition: image.position }}
          className="object-cover"
        />

        {/* Brand overlay: deep navy behind the text, warming into terracotta
            toward the photo (hero-overlay in globals.css; mirrored in RTL). */}
        <div aria-hidden="true" className="hero-overlay absolute inset-0" />
        {/* Bottom vignette — gives the photo depth. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-brand-navy/45 via-transparent to-transparent"
        />

        {/* Ambient light — the site's continuous, subtle "gradient movement". */}
        <div
          aria-hidden="true"
          className="animate-float-slow absolute -top-20 end-[-5rem] h-72 w-72 rounded-full bg-brand-accent/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="animate-float-slow absolute bottom-10 start-[-4rem] h-64 w-64 rounded-full bg-brand-accent/15 blur-3xl [animation-delay:-3s]"
        />

        <div className="relative z-10 flex h-full flex-col justify-center px-6 pb-10 pt-14 sm:px-10 sm:py-16 lg:max-w-2xl lg:px-16 lg:py-24">
          <Reveal delay={0.1}>
            <h1 className="text-balance text-4xl font-extrabold leading-[1.12] text-white sm:text-5xl lg:text-6xl">
              {content.headline[locale]}{" "}
              <span className="text-gradient-brand">{content.headlineAccent[locale]}</span>
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-white/85 sm:text-lg">
              {content.description[locale]}
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            {/* Phones: two equal full-width buttons, stacked. */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Button href={primary.href} size="lg" withArrow className="w-full sm:w-auto">
                {primary.label[locale]}
              </Button>
              <Button href={secondary.href} size="lg" variant="secondary" className="w-full sm:w-auto">
                {secondary.label[locale]}
              </Button>
            </div>
          </Reveal>
        </div>

        <HeroContactPanel
          locale={locale}
          contactInfo={contactInfo}
          socialLinks={socialLinks}
          className="relative z-10 mx-4 mb-4 sm:mx-10 sm:mb-8 lg:absolute lg:bottom-12 lg:end-12 lg:mx-0 lg:mb-0"
        />
      </div>
    </section>
  );
}
