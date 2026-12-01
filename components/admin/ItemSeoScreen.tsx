"use client";

import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import { updateItemSeo, updatePageSeo } from "@/app/admin/actions/pageSeo";
import { getAllPagesWithSeo, getItemsWithSeo, type SeoKind } from "@/lib/cms/adminSeoQueries";
import { useAdminData } from "@/components/admin/useAdminData";
import { AdminLoading } from "@/components/admin/AdminLoading";
import { SeoEditor } from "@/components/admin/SeoEditor";
import { inputClasses } from "@/components/admin/CollectionManager";
import { useFeedback } from "@/components/admin/feedback";
import { PAGE_SEO_FALLBACK, type PublicPath } from "@/lib/seo";
import { cn } from "@/lib/utils";

const SITE_NAME = "Dr. Ayman El-Tanany";

/** SEO → Page SEO: the six pages, each with its own SEO in both languages. */
export function PageSeoScreen() {
  const data = useAdminData(getAllPagesWithSeo);
  const [activeId, setActiveId] = useState<string | null>(null);
  const { confirmDiscard } = useFeedback();
  if (data === undefined) return <AdminLoading />;
  const active = data.entries.find((e) => e.page.id === activeId) ?? data.entries[0];
  if (!active) return <p className="text-sm text-brand-muted">No pages found.</p>;
  const path = active.page.slug as PublicPath;
  const fallback = PAGE_SEO_FALLBACK[path] ?? PAGE_SEO_FALLBACK[""];

  return (
    <div>
      <h1 className="text-xl font-bold text-brand-navy">Page SEO</h1>
      <p className="mt-1 text-sm text-brand-muted">Each of the six pages has its own search and sharing settings, in English and Arabic.</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {data.entries.map(({ page }) => (
          <button
            key={page.id}
            type="button"
            onClick={() => confirmDiscard() && setActiveId(page.id)}
            className={cn("rounded-full px-4 py-2 text-xs font-bold", active.page.id === page.id ? "bg-brand-navy text-white" : "glass-panel text-brand-muted")}
          >
            {page.name_en}
          </button>
        ))}
      </div>
      <div className="mt-6">
        <SeoEditor
          key={active.page.id}
          heading={active.page.name_en}
          fallback={fallback}
          url={{ en: `${data.siteUrl}/en${path ? `/${path}` : ""}`, ar: `${data.siteUrl}/ar${path ? `/${path}` : ""}` }}
          initial={active.seo ?? { is_indexed: true, is_followed: true }}
          options={{ og: true, twitter: true }}
          onSave={(payload) => updatePageSeo(active.page.id, payload)}
        />
      </div>
    </div>
  );
}

const KIND_INFO: Record<SeoKind, { title: string; table: "service_seo" | "condition_seo" | "article_seo"; segment: string; contentHref: string; plural: string }> = {
  service: { title: "Service SEO", table: "service_seo", segment: "services", contentHref: "/admin/content/services", plural: "services" },
  condition: { title: "Condition SEO", table: "condition_seo", segment: "conditions", contentHref: "/admin/content/conditions", plural: "conditions" },
  article: { title: "Article SEO", table: "article_seo", segment: "articles", contentHref: "/admin/content/articles", plural: "articles" },
};

/** SEO → Service / Condition / Article SEO: pick an item, edit its page's SEO. */
export function ItemSeoScreen({ kind }: { kind: SeoKind }) {
  const info = KIND_INFO[kind];
  const loader = useCallback(() => getItemsWithSeo(kind), [kind]);
  const data = useAdminData(loader);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const { confirmDiscard } = useFeedback();

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (data?.items ?? []).filter(({ item }) => !q || [item.title_en, item.title_ar, item.slug].some((v) => String(v ?? "").toLowerCase().includes(q)));
  }, [data, query]);

  if (data === undefined) return <AdminLoading />;
  const active = data.items.find((e) => e.item.id === activeId) ?? data.items[0];

  const isLive = (item: Record<string, unknown>) => (kind === "article" ? item.status === "published" : item.is_active !== false);
  const description = (item: Record<string, unknown>, l: "en" | "ar") => String((kind === "article" ? item[`excerpt_${l}`] : item[`short_description_${l}`]) ?? "");

  return (
    <div>
      <h1 className="text-xl font-bold text-brand-navy">{info.title}</h1>
      <p className="mt-1 max-w-3xl text-sm text-brand-muted">
        Every {kind} has its own page on the site (for search engines and sharing) — the same content as its pop-up. Set
        how each one appears in search results and when shared. Only {kind === "article" ? "published articles" : `visible ${info.plural}`} have a
        live page and appear in the sitemap.
      </p>

      {data.items.length === 0 ? (
        <p className="glass-panel mt-6 rounded-xl p-6 text-center text-sm text-brand-muted">
          No {info.plural} yet. <Link href={info.contentHref} className="font-semibold text-brand-accent-strong hover:underline">Add one</Link>.
        </p>
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-[18rem_1fr]">
          <div>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search…" aria-label={`Search ${info.plural}`} className={inputClasses} />
            <div className="mt-3 flex max-h-[28rem] flex-col gap-1 overflow-y-auto lg:max-h-[70vh]">
              {list.map(({ item, seo }) => (
                <button
                  key={item.id as string}
                  type="button"
                  onClick={() => confirmDiscard() && setActiveId(item.id as string)}
                  className={cn("rounded-xl px-3 py-2.5 text-start", active?.item.id === item.id ? "bg-brand-navy text-white" : "glass-panel text-brand-ink hover:text-brand-accent-strong")}
                >
                  <span className="block truncate text-sm font-semibold">{String(item.title_en)}</span>
                  <span className={cn("text-[11px]", active?.item.id === item.id ? "text-white/70" : "text-brand-muted")}>
                    {isLive(item) ? (seo?.is_indexed === false ? "Live · noindex" : "Live") : kind === "article" ? String(item.status) : "Hidden"}
                    {seo?.seo_title_en ? " · custom title" : ""}
                  </span>
                </button>
              ))}
            </div>
          </div>
          {active && (
            <SeoEditor
              key={active.item.id as string}
              heading={String(active.item.title_en)}
              info={
                <>
                  Page address: <span dir="ltr">/{info.segment}/{String(active.item.slug)}</span>
                  {kind === "article" && active.item.published_at ? <> · published {String(active.item.published_at)}</> : null} ·{" "}
                  {isLive(active.item) ? (
                    <a href={`/en/${info.segment}/${String(active.item.slug)}`} target="_blank" rel="noreferrer" className="font-semibold text-brand-accent-strong hover:underline">
                      View live page ↗
                    </a>
                  ) : (
                    <span className="font-semibold">not live ({kind === "article" ? String(active.item.status) : "hidden"})</span>
                  )}{" "}
                  · The slug, title, image and publish date are edited in{" "}
                  <Link href={info.contentHref} className="font-semibold text-brand-accent-strong hover:underline">Content</Link>.
                </>
              }
              fallback={{
                title: { en: `${String(active.item.title_en)} | ${SITE_NAME}`, ar: `${String(active.item.title_ar)} | ${SITE_NAME}` },
                description: { en: description(active.item, "en"), ar: description(active.item, "ar") },
              }}
              url={{ en: `${data.siteUrl}/en/${info.segment}/${String(active.item.slug)}`, ar: `${data.siteUrl}/ar/${info.segment}/${String(active.item.slug)}` }}
              initial={active.seo ?? { is_indexed: true, is_followed: true }}
              options={{ og: kind === "article", twitter: false }}
              onSave={(payload) => updateItemSeo(info.table, active.item.id as string, payload)}
            />
          )}
        </div>
      )}
    </div>
  );
}
