import type { IconName } from "@/components/icons/Icon";
import type { Localized, MediaImage } from "@/lib/types";

/**
 * A rich-text document in Tiptap's JSON format — what the CMS article
 * editor produces (articles.content_en / content_ar). Rendered by
 * components/ui/RichText.tsx with an allow-list of node types, never as
 * raw HTML.
 */
export interface RichNode {
  type: string;
  attrs?: Record<string, unknown>;
  content?: RichNode[];
  text?: string;
  marks?: { type: string; attrs?: Record<string, unknown> }[];
}

/** Wraps plain paragraphs (the bundled fallback copy) as a rich-text document. */
export function paragraphsToDoc(paragraphs: string[]): RichNode {
  return {
    type: "doc",
    content: paragraphs.map((text) => ({ type: "paragraph", content: text ? [{ type: "text", text }] : [] })),
  };
}

/** Inline text with **bold** and [label](href) links, as rich-text nodes. */
function inline(text: string): RichNode[] {
  const nodes: RichNode[] = [];
  const pattern = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    if (match.index > last) nodes.push({ type: "text", text: text.slice(last, match.index) });
    if (match[1]) nodes.push({ type: "text", text: match[1], marks: [{ type: "bold" }] });
    else nodes.push({ type: "text", text: match[2], marks: [{ type: "link", attrs: { href: match[3] } }] });
    last = match.index + match[0].length;
  }
  if (last < text.length) nodes.push({ type: "text", text: text.slice(last) });
  return nodes;
}

/**
 * Builds a rich-text document from simple lines — the format the bundled
 * articles are written in, and exactly what the CMS editor would produce:
 * "## " a section heading, "### " a subheading, "- " a bullet, "1. " a
 * numbered item, anything else a paragraph. Inline **bold** and
 * [label](/path) links are supported.
 */
export function linesToDoc(lines: string[]): RichNode {
  const content: RichNode[] = [];
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;
    const heading = line.match(/^(#{2,3})\s+(.*)$/);
    const bullet = line.match(/^-\s+(.*)$/);
    const numbered = line.match(/^\d+\.\s+(.*)$/);
    if (heading) {
      content.push({ type: "heading", attrs: { level: heading[1].length }, content: inline(heading[2]) });
    } else if (bullet || numbered) {
      const listType = bullet ? "bulletList" : "orderedList";
      const item: RichNode = { type: "listItem", content: [{ type: "paragraph", content: inline((bullet ?? numbered)![1]) }] };
      const previous = content[content.length - 1];
      if (previous?.type === listType) previous.content!.push(item);
      else content.push({ type: listType, ...(numbered ? { attrs: { start: 1 } } : {}), content: [item] });
    } else {
      content.push({ type: "paragraph", content: inline(line) });
    }
  }
  return { type: "doc", content };
}

/** Optional search-result copy for an item's own page (SEO → Service / Condition / Article SEO). */
export interface ItemSeoCopy {
  title: Localized;
  description: Localized;
}

/** Plain text of a rich-text document, e.g. for meta descriptions and structured data. */
export function docToPlainText(doc: RichNode | null | undefined): string {
  if (!doc) return "";
  if (typeof doc.text === "string") return doc.text;
  const parts = (doc.content ?? []).map(docToPlainText);
  return ["paragraph", "heading", "listItem", "blockquote", "doc"].includes(doc.type) ? parts.join(" ").trim() : parts.join("");
}

export function isRichDoc(value: unknown): value is RichNode {
  return typeof value === "object" && value !== null && (value as RichNode).type === "doc";
}

/** Another service or condition linked from a pop-up's "Related" list. */
export interface RelatedLink {
  kind: "service" | "condition";
  slug: string;
  title: Localized;
}

/**
 * A service or a condition — the two share one shape, one card design,
 * one pop-up and one detail page layout.
 */
export interface CareItem {
  /** Services and conditions share one design; the kind picks the pop-up's headings. */
  kind: "service" | "condition";
  id: string;
  slug: string;
  icon: IconName;
  title: Localized;
  description: Localized;
  image: MediaImage;
  /** Longer paragraphs shown in the pop-up. */
  details: Localized<string[]>;
  /** Short, scannable highlights shown in the pop-up. */
  benefits: Localized<string[]>;
  /** Optional "Treatment" block; hidden while empty. */
  treatment: Localized<string[]>;
  /** Optional "Additional Information" block; hidden while empty. */
  additional: Localized<string[]>;
  /** Optional button at the end of the pop-up. */
  cta: { label: Localized; url: string } | null;
  related: RelatedLink[];
  /** Shown in the Home page's (and About page's) selection. */
  featured: boolean;
  /** Search-result copy for the item's own page; defaults to its title and short description. */
  seo?: ItemSeoCopy;
}

/** How a service or condition is written in /data: everything but the computed fields. */
export type CareItemSeed = Omit<CareItem, "kind" | "related" | "featured" | "cta"> & {
  featured?: boolean;
  cta?: CareItem["cta"];
};
