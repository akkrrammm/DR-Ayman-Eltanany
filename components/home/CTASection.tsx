import Image from "next/image";
import type { FinalCtaSettings } from "@/lib/cms/publicSettings";
import { toLocaleHref } from "@/lib/links";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import type { Locale } from "@/lib/i18n/config";

/**
 * The site's one Final CTA design, shown verbatim on every page — a single
 * global config (Global Settings → Final CTA in the CMS), not per-page
 * content. `isVisible` lets an admin hide it site-wide.
 */
export function CTASection({ locale, content }: { locale: Locale; content: FinalCtaSettings }) {
  if (!content.isVisible) return null;
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <Reveal scale className="mx-auto max-w-7xl">
        <div className="animate-gradient-pan bg-gradient-brand relative overflow-hidden rounded-[2.25rem] px-6 py-14 text-center shadow-glass-lg sm:px-12 sm:py-20 lg:rounded-[2.75rem]">
          {/* Optional CMS background photo, tinted with the brand gradient so the white text stays readable. */}
          {content.backgroundImage && (
            <>
              <Image
                src={content.backgroundImage.src}
                alt={content.backgroundImage.alt[locale]}
                fill
                sizes="(min-width: 1280px) 80rem, 100vw"
                className="object-cover"
              />
              <div aria-hidden="true" className="bg-gradient-brand absolute inset-0 opacity-90" />
            </>
          )}
          {/* Floating ambient light + glass reflection for depth. */}
          <div
            aria-hidden="true"
            className="animate-float-slow absolute -top-16 start-[-4rem] h-56 w-56 rounded-full bg-white/10 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="animate-float-slow absolute -bottom-20 end-[-3rem] h-64 w-64 rounded-full bg-white/10 blur-3xl [animation-delay:-4s]"
          />
          <div aria-hidden="true" className="glass-sheen absolute inset-0" />

          <div className="relative z-10 mx-auto max-w-2xl">
            <h2 className="text-balance text-3xl font-bold text-white sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
              {content.title[locale]}
            </h2>
            {content.description[locale] && (
              <p className="mt-5 text-pretty text-base leading-relaxed text-white sm:text-lg">{content.description[locale]}</p>
            )}
            {/* Phones: two equal full-width buttons, stacked. */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
              <Button href={toLocaleHref(locale, content.primaryUrl)} size="lg" variant="light" withArrow className="w-full sm:w-auto">
                {content.primaryLabel[locale]}
              </Button>
              <Button href={toLocaleHref(locale, content.secondaryUrl)} size="lg" variant="secondary" className="w-full sm:w-auto">
                {content.secondaryLabel[locale]}
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
