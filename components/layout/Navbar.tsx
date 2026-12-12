"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUiLabels } from "@/components/ui/UiLabelsProvider";
import type { NavbarContent } from "@/lib/cms/publicSettings";
import { toLocaleHref } from "@/lib/links";
import type { NavItem } from "@/data/navigation";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/icons/Icon";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";
import type { Locale } from "@/lib/i18n/config";
import type { Localized, MediaImage } from "@/lib/types";
import { cn } from "@/lib/utils";

interface NavbarProps {
  locale: Locale;
  navigationItems: NavItem[];
  brandName: Localized;
  brandCredentials: Localized;
  logo: MediaImage | null;
  appointment: NavbarContent;
}

export function Navbar({ locale, navigationItems, brandName, brandCredentials, logo, appointment }: NavbarProps) {
  const labels = useUiLabels();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const localeRoot = `/${locale}`;

  const isActive = (path: string) => {
    const full = path ? `${localeRoot}/${path}` : localeRoot;
    if (path === "") return pathname === full;
    return pathname === full || pathname.startsWith(`${full}/`);
  };

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl border border-white/10 bg-brand-navy px-4 py-2.5 shadow-glass-lg sm:px-6 sm:py-3"
      >
        <Link href={localeRoot} className="-my-2 flex min-w-0 items-center gap-2.5 py-2">
          {logo && (
            <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl sm:h-10 sm:w-10">
              <Image src={logo.src} alt={logo.alt[locale]} fill sizes="40px" className="object-cover" />
            </span>
          )}
          <span className="flex flex-col leading-tight">
            <span className="font-heading text-base font-extrabold text-white sm:text-lg">
              {brandName[locale]}
            </span>
            <span className="hidden text-[0.68rem] font-medium text-white/70 sm:block">
              {brandCredentials[locale]}
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {navigationItems.map((item) => {
            const active = isActive(item.path);
            const href = item.path ? `${localeRoot}/${item.path}` : localeRoot;
            return (
              <li key={item.key} className="relative">
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative block rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300",
                    active ? "text-white" : "text-white/75 hover:text-white"
                  )}
                >
                  {item.label[locale]}
                  {active && (
                    <span className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-brand-accent shadow-[0_0_10px_var(--color-brand-accent)]" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher locale={locale} />
          <Button href={toLocaleHref(locale, appointment.appointmentUrl)} size="md">
            {appointment.appointmentLabel[locale]}
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher locale={locale} />
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={labels.menu[locale]}
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-transform hover:bg-white/15 active:scale-95"
          >
            <Icon name="menu" className="h-5 w-5" />
          </button>
        </div>
      </nav>

      <MobileMenu
        open={open}
        onClose={() => setOpen(false)}
        locale={locale}
        isActive={isActive}
        navigationItems={navigationItems}
        brandName={brandName}
        logo={logo}
        appointment={appointment}
      />
    </header>
  );
}
