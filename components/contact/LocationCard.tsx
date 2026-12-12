import Image from "next/image";
import type { ContactLocation } from "@/data/contact";
import { Icon } from "@/components/icons/Icon";
import { GlassCard } from "@/components/ui/GlassCard";
import { UiText } from "@/components/ui/UiText";
import type { Locale } from "@/lib/i18n/config";
import type { Phone } from "@/lib/phones";


/**
 * A stylized, on-brand map visual — or the location photo/map image set in
 * the CMS (Content → Clinic Locations). With a map link, clicking anywhere on
 * the card opens it; without one, the card offers the booking numbers
 * instead, so it never links nowhere. One card per clinic location.
 */
export function LocationCard({ locale, location, phones = [] }: { locale: Locale; location: ContactLocation; phones?: Phone[] }) {
  const mapUrl = location.mapUrl.trim();

  const card = (
    <GlassCard hover={Boolean(mapUrl)} className="group relative flex h-full flex-col items-center justify-center overflow-hidden p-6 py-10">
      {location.image && (
        <>
          <Image src={location.image.src} alt={location.image.alt[locale]} fill sizes="(min-width: 1024px) 36rem, 100vw" className="object-cover" />
          {/* Keeps the name, address and button readable over any photo. */}
          <div aria-hidden="true" className="absolute inset-0 bg-white/80" />
        </>
      )}
      <div
        aria-hidden="true"
        className={location.image ? "hidden" : "absolute inset-0 opacity-[0.35]"}
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, var(--color-brand-line) 0, var(--color-brand-line) 1px, transparent 1px, transparent 64px)," +
            "repeating-linear-gradient(90deg, var(--color-brand-line) 0, var(--color-brand-line) 1px, transparent 1px, transparent 64px)",
        }}
      />
      <div
        aria-hidden="true"
        className="animate-float-slow absolute -top-10 end-[-3rem] h-56 w-56 rounded-full bg-brand-accent/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-float-slow absolute -bottom-12 start-[-3rem] h-64 w-64 rounded-full bg-brand-navy/10 blur-3xl [animation-delay:-3s]"
      />

      <span className="glass-card-strong shadow-glass-lg relative z-10 flex h-14 w-14 items-center justify-center rounded-full text-brand-accent transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105 sm:h-16 sm:w-16">
        <Icon name="map-pin" className="h-7 w-7 sm:h-8 sm:w-8" />
      </span>

      <h3 className="relative z-10 mt-5 text-center text-base font-bold text-brand-accent-strong">{location.name[locale]}</h3>

      <p className="relative z-10 mt-2 max-w-xs text-center text-sm font-semibold leading-relaxed text-brand-ink sm:text-base">
        {location.address[locale]}
      </p>

      {location.hours[locale] && (
        <p className="relative z-10 mt-3 flex items-center gap-1.5 text-xs text-brand-ink-soft">
          <Icon name="clock" className="h-3.5 w-3.5 shrink-0" />
          <span className="font-semibold text-brand-ink"><UiText k="booking_times" locale={locale} />:</span>
          {location.hours[locale]}
        </p>
      )}

      {mapUrl ? (
        <span className="chip relative z-10 mt-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wide">
          <UiText k="open_in_maps" locale={locale} />
          <Icon name="arrow" className="h-3.5 w-3.5 rtl:rotate-180" />
        </span>
      ) : (
        phones.length > 0 && (
          <div className="relative z-10 mt-5 flex flex-wrap justify-center gap-2">
            {phones.map((phone) => (
              <a
                key={phone.href}
                href={phone.href}
                className="chip inline-flex min-h-10 items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-colors hover:text-brand-navy"
              >
                <Icon name="phone" className="h-3.5 w-3.5" />
                <span dir="ltr">{phone.display}</span>
              </a>
            ))}
          </div>
        )
      )}
    </GlassCard>
  );

  return mapUrl ? (
    <a href={mapUrl} target="_blank" rel="noreferrer noopener" className="block h-full">
      {card}
    </a>
  ) : (
    card
  );
}
