"use client";

import Image from "next/image";
import { Modal } from "@/components/ui/Modal";
import { IconBadge } from "@/components/ui/IconBadge";
import { useUiLabels } from "@/components/ui/UiLabelsProvider";
import { CareItemBody } from "@/components/services/CareItemBody";
import type { CareItem } from "@/lib/content";
import type { Locale } from "@/lib/i18n/config";

export type ContentModalItem = CareItem;

interface ContentModalProps {
  item: CareItem | null;
  open: boolean;
  onClose: () => void;
  locale: Locale;
}

/**
 * One reusable liquid-glass detail modal shared by every Specialty and
 * Condition card on the Services page — only the `item` passed in changes.
 * The modal provides the design; every word and image inside comes from the
 * CMS record.
 */
export function ContentModal({ item, open, onClose, locale }: ContentModalProps) {
  const labels = useUiLabels();
  if (!item) return null;

  return (
    <Modal open={open} onClose={onClose} closeLabel={labels.close[locale]} className="max-w-2xl">
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-t-3xl">
        <Image
          src={item.image.src}
          alt={item.image.alt[locale]}
          fill
          sizes="(min-width: 640px) 42rem, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/45 via-brand-navy/5 to-transparent" />
        <div className="absolute bottom-4 start-4">
          <IconBadge icon={item.icon} />
        </div>
      </div>
      <div className="p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-brand-navy sm:text-3xl">{item.title[locale]}</h2>
        <CareItemBody item={item} locale={locale} />
      </div>
    </Modal>
  );
}
