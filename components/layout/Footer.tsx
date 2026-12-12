import Image from "next/image";
import Link from "next/link";
import type { NavItem } from "@/data/navigation";
import type { ContactInfo } from "@/lib/cms/publicSettings";
import type { ContactLocation, SocialLink } from "@/data/contact";
import { Icon } from "@/components/icons/Icon";
import { contactPhones } from "@/lib/phones";
import { AgencyCredit } from "./AgencyCredit";
import type { Locale } from "@/lib/i18n/config";
import type { Localized, MediaImage } from "@/lib/types";
import type { UiLabels } from "@/lib/uiLabels";

interface FooterProps {
  locale: Locale;
  navigationItems: NavItem[];
  socialLinks: SocialLink[];
  brandName: Localized;
  brandCredentials: Localized;
  tagline: Localized;
  rights: Localized;
  contactInfo: ContactInfo;
  locations: ContactLocation[];
  labels: UiLabels;
  /** Shown beside the name once a logo is uploaded (Global Settings → Navbar). */
  logo?: MediaImage | null;
}

export function Footer({
  locale,
  navigationItems,
  socialLinks,
  brandName,
  brandCredentials,
  tagline,
  rights,
  contactInfo,
  locations,
  labels,
  logo,
}: FooterProps) {
  const localeRoot = `/${locale}`;
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 px-3 pb-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-3xl border border-white/10 bg-brand-navy px-6 py-10 shadow-glass-lg sm:px-10 sm:py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            {logo ? (
              <span className="flex items-center gap-2.5">
                <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl">
                  <Image src={logo.src} alt={logo.alt[locale]} fill sizes="40px" className="object-cover" />
                </span>
                <span className="font-heading text-xl font-extrabold text-white">{brandName[locale]}</span>
              </span>
            ) : (
              <span className="font-heading text-xl font-extrabold text-white">{brandName[locale]}</span>
            )}
            <p className="mt-2 text-sm font-semibold text-brand-accent-light">
              {brandCredentials[locale]}
            </p>
            {tagline[locale] && <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">{tagline[locale]}</p>}
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-white">
              {labels.footer_quick_links[locale]}
            </h3>
            {/* Two columns on phones keep the footer short; roomy rows keep every link easy to tap. */}
            <ul className="mt-3 grid grid-cols-2 gap-x-6 sm:mt-4 sm:grid-cols-1">
              {navigationItems.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.path ? `${localeRoot}/${item.path}` : localeRoot}
                    className="inline-block py-2 text-sm text-white/70 transition-colors hover:text-brand-accent-light sm:py-1.5"
                  >
                    {item.label[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-white">
              {labels.footer_contact[locale]}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent-light" />
                <span className="flex flex-col gap-1">
                  {contactPhones(contactInfo).map((phone) => (
                    <a key={phone.href} href={phone.href} dir="ltr" className="-my-1.5 w-fit py-2 hover:text-brand-accent-light">
                      {phone.display}
                    </a>
                  ))}
                </span>
              </li>
              {contactInfo.email && (
              <li className="flex items-start gap-2.5">
                <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent-light" />
                <a href={contactInfo.emailHref} className="hover:text-brand-accent-light">
                  {contactInfo.email}
                </a>
              </li>
              )}
              {locations.map((location) => (
                <li key={location.id} className="flex items-start gap-2.5">
                  <Icon name="map-pin" className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent-light" />
                  <span className="flex flex-col">
                    <span className="font-semibold text-white">{location.name[locale]}</span>
                    <span>{location.address[locale]}</span>
                  </span>
                </li>
              ))}
              {contactInfo.workingHours[locale] && (
              <li className="flex items-start gap-2.5">
                <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent-light" />
                <span>
                  <span className="font-semibold text-white">{labels.booking_times[locale]}:</span> {contactInfo.workingHours[locale]}
                </span>
              </li>
              )}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-white">
              {labels.footer_follow[locale]}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {socialLinks.map((social, index) => (
                <a
                  key={`${social.key}-${index}`}
                  href={social.href}
                  {...(/^https?:/.test(social.href) ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                  aria-label={social.label[locale]}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-all hover:-translate-y-0.5 hover:bg-brand-accent"
                >
                  <Icon name={social.key} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-4 border-t border-white/15 pt-6 text-center text-xs text-white/60">
          <p>
            © {year} {brandName[locale]} — {rights[locale]}
          </p>
          <AgencyCredit locale={locale} />
        </div>
      </div>
    </footer>
  );
}
