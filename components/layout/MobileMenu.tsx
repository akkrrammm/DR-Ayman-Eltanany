"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useUiLabels } from "@/components/ui/UiLabelsProvider";
import type { NavbarContent } from "@/lib/cms/publicSettings";
import { toLocaleHref } from "@/lib/links";
import type { NavItem } from "@/data/navigation";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/icons/Icon";
import type { Locale } from "@/lib/i18n/config";
import type { Localized, MediaImage } from "@/lib/types";
import { EASE_PREMIUM } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  locale: Locale;
  isActive: (path: string) => boolean;
  navigationItems: NavItem[];
  brandName: Localized;
  logo: MediaImage | null;
  appointment: NavbarContent;
}

export function MobileMenu({ open, onClose, locale, isActive, navigationItems, brandName, logo, appointment }: MobileMenuProps) {
  const localeRoot = `/${locale}`;
  const labels = useUiLabels();

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-40 bg-brand-navy/50 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            key="panel"
            role="dialog"
            aria-modal="true"
            aria-label={labels.menu[locale]}
            className="fixed inset-x-4 top-4 z-50 max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain rounded-3xl border border-white/10 bg-brand-navy p-6 shadow-glass-lg lg:hidden"
            initial={{ opacity: 0, y: -18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -18, scale: 0.97 }}
            transition={{ duration: 0.4, ease: EASE_PREMIUM }}
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2.5">
                {logo && (
                  <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl">
                    <Image src={logo.src} alt={logo.alt[locale]} fill sizes="36px" className="object-cover" />
                  </span>
                )}
                <span className="font-heading text-lg font-extrabold text-white">
                  {brandName[locale]}
                </span>
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label={labels.close[locale]}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-transform hover:scale-105 hover:bg-white/15 active:scale-95"
              >
                <Icon name="close" className="h-5 w-5" />
              </button>
            </div>

            <ul className="mt-6 flex flex-col gap-1">
              {navigationItems.map((item) => {
                const active = isActive(item.path);
                const href = item.path ? `${localeRoot}/${item.path}` : localeRoot;
                return (
                  <li key={item.key}>
                    <Link
                      href={href}
                      onClick={onClose}
                      className={cn(
                        "flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-semibold transition-colors",
                        active
                          ? "bg-white/10 text-white"
                          : "text-white/80 hover:bg-white/10 hover:text-white"
                      )}
                    >
                      {item.label[locale]}
                      <Icon name="arrow" className="h-4 w-4 rtl:rotate-180 opacity-60" />
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Button href={toLocaleHref(locale, appointment.appointmentUrl)} size="lg" className="mt-6 w-full" onClick={onClose}>
              {appointment.appointmentLabel[locale]}
            </Button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
