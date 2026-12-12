"use client";

import { useState } from "react";
import Image from "next/image";
import { Icon } from "@/components/icons/Icon";
import { GlassCard } from "@/components/ui/GlassCard";
import { UiText } from "@/components/ui/UiText";
import { PopupLink } from "@/components/ui/PopupLink";
import type { Locale } from "@/lib/i18n/config";
import type { ArticleItem } from "@/data/articles";
import { ArticleModal } from "./ArticleModal";

export function ArticleCard({ article, locale }: { article: ArticleItem; locale: Locale }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <GlassCard as="article" className="flex h-full flex-col overflow-hidden p-0">
        <PopupLink href={`/${locale}/articles/${article.slug}`} onOpen={() => setOpen(true)} className="group flex h-full flex-row text-start sm:flex-col">
          {/* Phones: a compact row (thumbnail beside the text). From sm up: the full card. */}
          <div className="relative m-3 me-0 h-24 w-24 shrink-0 overflow-hidden rounded-2xl sm:m-0 sm:aspect-[4/3] sm:h-auto sm:w-full sm:rounded-none">
            <Image
              src={article.image.src}
              alt={article.image.alt[locale]}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 96px"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
            />
            <span className="chip absolute start-4 top-4 hidden rounded-full px-3 py-1 text-xs font-semibold sm:inline-flex">
              {article.category[locale]}
            </span>
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/35 via-transparent to-transparent" />
          </div>
          <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-6">
            {article.category[locale] && (
              <span className="mb-1.5 text-xs font-semibold text-brand-accent-strong sm:hidden">{article.category[locale]}</span>
            )}
            <h3 className="text-base font-bold leading-snug text-brand-navy sm:text-lg">{article.title[locale]}</h3>
            <p className="mt-1.5 flex-1 text-sm leading-relaxed text-brand-muted sm:mt-2">{article.excerpt[locale]}</p>
            <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand-accent-strong sm:mt-4">
              <UiText k="read_more" locale={locale} />
              <Icon
                name="arrow"
                className="h-4 w-4 rtl:rotate-180 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
              />
            </span>
          </div>
        </PopupLink>
      </GlassCard>

      <ArticleModal article={article} open={open} onClose={() => setOpen(false)} locale={locale} />
    </>
  );
}
