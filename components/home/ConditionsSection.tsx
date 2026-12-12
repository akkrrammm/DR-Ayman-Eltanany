import type { ConditionItem } from "@/data/conditions";
import { UiText } from "@/components/ui/UiText";
import type { IntroContent } from "@/lib/cms/publicSections";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import type { Locale } from "@/lib/i18n/config";
import { ConditionCard } from "./ConditionCard";

interface ConditionsSectionProps {
  locale: Locale;
  intro: IntroContent;
  conditions: ConditionItem[];
}

export function ConditionsSection({ locale, intro, conditions }: ConditionsSectionProps) {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8" aria-labelledby="conditions-heading">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          locale={locale}
          headingId="conditions-heading"
          eyebrow={intro.eyebrow}
          title={intro.title}
          description={intro.description}
        />

        <Stagger className="mt-10 flex flex-wrap justify-center gap-4 sm:mt-12 sm:gap-6">
          {conditions.map((condition) => (
            <StaggerItem key={condition.id} className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
              <ConditionCard condition={condition} locale={locale} />
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-12 flex justify-center">
          <Button href={`/${locale}/services`} variant="secondary" withArrow>
            <UiText k="explore_all_conditions" locale={locale} />
          </Button>
        </div>
      </div>
    </section>
  );
}
