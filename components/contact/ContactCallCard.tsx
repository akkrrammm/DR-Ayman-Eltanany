import Image from "next/image";
import type { ContactCtaContent } from "@/lib/cms/publicSections";
import type { ContactInfo } from "@/lib/cms/publicSettings";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/icons/Icon";
import { Reveal } from "@/components/motion/Reveal";
import type { Locale } from "@/lib/i18n/config";

/**
 * The wide promotional card right after the Contact page's Hero — same
 * outer dimensions as the site's one Final CTA card (CTASection.tsx), but a
 * photo + glass-framed text layout instead of a solid gradient. The call
 * buttons' phone numbers always come from Global Settings → Contact
 * Information (contactInfo.phoneHref/phoneDisplay and the optional second
 * number) — this card only
 * controls the button's label text, never the number itself, so there's
 * exactly one place the real destination can ever be wrong.
 */
export function ContactCallCard({ locale, content, contactInfo }: { locale: Locale; content: ContactCtaContent; contactInfo: ContactInfo }) {
  return (
    <section className="px-4 pt-16 sm:px-6 sm:pt-24 lg:px-8" data-band="alt">
      <Reveal scale className="mx-auto max-w-7xl">
        <div className="glass-card-strong shadow-glass-lg grid overflow-hidden rounded-[2.25rem] lg:grid-cols-2 lg:rounded-[2.75rem]">
          <div className="relative aspect-[4/3] w-full lg:aspect-auto lg:min-h-[420px]">
            <Image
              src={content.image.src}
              alt={content.image.alt[locale]}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              style={{ objectPosition: content.image.position }}
            />
          </div>

          <div className="flex items-center p-4 sm:p-10 lg:p-12">
            <div className="glass-frame-3d w-full">
              <div className="glass-frame-3d-inner flex flex-col gap-5 p-5 sm:p-8">
                <h2 className="text-2xl font-bold leading-tight text-brand-navy sm:text-3xl">{content.heading[locale]}</h2>

                {content.lines[locale].length > 0 && (
                  <ul className="flex flex-col gap-2.5">
                    {content.lines[locale].map((line, index) => (
                      <li key={index} className="flex items-start gap-2.5 text-sm leading-relaxed text-brand-ink-soft sm:text-base">
                        <span className="chip mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full">
                          <Icon name="check" className="h-3 w-3" />
                        </span>
                        {line}
                      </li>
                    ))}
                  </ul>
                )}

                {/* Phones: two equal full-width buttons with the number; the "Call now" label joins from sm up. */}
                <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <Button href={contactInfo.phoneHref} size="lg" withArrow aria-label={`${content.buttonLabel[locale]} ${contactInfo.phoneDisplay}`} className="w-full sm:w-fit">
                    <span className="inline-flex items-center gap-x-2">
                      <Icon name="phone" className="h-4 w-4 shrink-0" />
                      <span className="hidden sm:inline">{content.buttonLabel[locale]}</span>
                      <span dir="ltr" className="sm:font-normal sm:opacity-90">
                        {contactInfo.phoneDisplay}
                      </span>
                    </span>
                  </Button>
                  {contactInfo.phone2Display && contactInfo.phone2Href && (
                    <Button href={contactInfo.phone2Href} size="lg" variant="secondary" className="w-full sm:w-fit">
                      <span className="inline-flex items-center gap-2">
                        <Icon name="phone" className="h-4 w-4 shrink-0" />
                        <span dir="ltr">{contactInfo.phone2Display}</span>
                      </span>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
