"use client";

import Image from "next/image";
import { Modal } from "@/components/ui/Modal";
import { RichText } from "@/components/ui/RichText";
import { useUiLabels } from "@/components/ui/UiLabelsProvider";
import type { Locale } from "@/lib/i18n/config";
import { formatArticleDate } from "@/lib/dates";
import type { ArticleItem } from "@/data/articles";

interface ArticleModalProps {
  article: ArticleItem;
  open: boolean;
  onClose: () => void;
  locale: Locale;
}

export function ArticleModal({ article, open, onClose, locale }: ArticleModalProps) {
  const labels = useUiLabels();
  const date = formatArticleDate(article.date, locale);

  return (
    <Modal open={open} onClose={onClose} closeLabel={labels.close[locale]} className="max-w-2xl">
      <div className="relative aspect-video w-full overflow-hidden rounded-t-3xl">
        <Image
          src={article.image.src}
          alt={article.image.alt[locale]}
          fill
          sizes="(min-width: 640px) 42rem, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/55 via-brand-navy/5 to-transparent" />
      </div>
      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-brand-muted">
          {article.category[locale] && <span className="chip rounded-full px-3 py-1 font-semibold">{article.category[locale]}</span>}
          <time dateTime={article.date}>{date}</time>
          <span aria-hidden="true">·</span>
          <span>
            {article.readTimeMinutes} {labels.min_read[locale]}
          </span>
        </div>
        <h2 className="mt-4 text-2xl font-bold text-brand-navy sm:text-3xl">{article.title[locale]}</h2>
        <RichText doc={article.body[locale]} className="mt-6" />
      </div>
    </Modal>
  );
}
