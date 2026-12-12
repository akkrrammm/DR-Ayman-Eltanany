import type { ContactLocation } from "@/data/contact";
import type { IntroContent } from "@/lib/cms/publicSections";
import { LocationCard } from "@/components/contact/LocationCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import type { Locale } from "@/lib/i18n/config";
import type { Phone } from "@/lib/phones";
import type { Localized } from "@/lib/types";

interface ClinicsSectionProps {
  locale: Locale;
  intro: IntroContent;
  locations: ContactLocation[];
  phones: Phone[];
  /** The booking button under the cards (the page hero's main button). */
  cta: { label: Localized; href: string };
}

/**
 * Home → "Two Clinics Near You": one card per clinic location (Content →
 * Clinic Locations), each offering its map link or the booking numbers.
 */
export function ClinicsSection({ locale, intro, locations, phones, cta }: ClinicsSectionProps) {
  if (locations.length === 0) return null;
  return (
    <section id="clinics" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24 lg:px-8" aria-labelledby="clinics-heading">
      <div className="mx-auto max-w-7xl">
        <SectionHeader locale={locale} headingId="clinics-heading" eyebrow={intro.eyebrow} title={intro.title} description={intro.description} />

        <Stagger className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
          {locations.map((location) => (
            <StaggerItem key={location.id} className="h-full">
              <LocationCard locale={locale} location={location} phones={phones} />
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-12 flex justify-center">
          <Button href={cta.href} withArrow>
            {cta.label[locale]}
          </Button>
        </div>
      </div>
    </section>
  );
}
