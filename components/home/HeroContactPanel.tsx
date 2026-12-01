import type { SocialLink } from "@/data/contact";
import type { ContactInfo } from "@/lib/cms/publicSettings";
import { Icon } from "@/components/icons/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { UiText } from "@/components/ui/UiText";
import type { Locale } from "@/lib/i18n/config";


interface HeroContactPanelProps {
  locale: Locale;
  contactInfo: ContactInfo;
  socialLinks: SocialLink[];
  className?: string;
}

export function HeroContactPanel({ locale, contactInfo, socialLinks, className }: HeroContactPanelProps) {
  const socials = socialLinks.filter((social) => social.key !== "phone");

  return (
    <Reveal delay={0.5} y={22} className={className}>
      <div className="glass-card-strong glass-sheen animate-float-slow flex w-full max-w-sm flex-col gap-4 overflow-hidden rounded-3xl p-5 sm:p-6 lg:w-72">
        <a
          href={contactInfo.phoneHref}
          className="flex items-center gap-3 rounded-2xl p-3 transition-colors duration-300 hover:bg-brand-accent-soft"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-accent text-white">
            <Icon name="phone" className="h-5 w-5" />
          </span>
          <span className="min-w-0">
            <span className="block text-xs font-medium text-brand-muted"><UiText k="call_us_now" locale={locale} /></span>
            <span dir="ltr" className="block truncate text-sm font-bold text-brand-navy">
              {contactInfo.phoneDisplay}
            </span>
          </span>
        </a>

        <div className="flex items-center justify-between gap-2">
          {socials.map((social) => (
            <a
              key={social.key}
              href={social.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={social.label[locale]}
              className="glass-panel flex h-11 w-11 items-center justify-center rounded-xl text-brand-navy transition-all duration-300 hover:-translate-y-0.5 hover:text-brand-accent"
            >
              <Icon name={social.key} className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
