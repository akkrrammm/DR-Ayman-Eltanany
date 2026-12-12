import type { SpecialtyItem } from "@/data/specialties";
import { UiText } from "@/components/ui/UiText";
import type { IntroContent } from "@/lib/cms/publicSections";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import type { Locale } from "@/lib/i18n/config";
import { ServiceCard } from "./ServiceCard";

interface SpecialtiesSectionProps {
  locale: Locale;
  intro: IntroContent;
  specialties: SpecialtyItem[];
}

export function SpecialtiesSection({ locale, intro, specialties }: SpecialtiesSectionProps) {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8" aria-labelledby="specialties-heading">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          locale={locale}
          headingId="specialties-heading"
          eyebrow={intro.eyebrow}
          title={intro.title}
          description={intro.description}
        />

        <Stagger className="mt-10 flex flex-wrap justify-center gap-4 sm:mt-12 sm:gap-6">
          {specialties.map((specialty) => (
            <StaggerItem key={specialty.id} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
              <ServiceCard specialty={specialty} locale={locale} />
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-12 flex justify-center">
          <Button href={`/${locale}/services`} variant="secondary" withArrow>
            <UiText k="view_all_services" locale={locale} />
          </Button>
        </div>
      </div>
    </section>
  );
}
