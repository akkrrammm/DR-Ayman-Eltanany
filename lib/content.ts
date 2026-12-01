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
}

export type CareItemSeed = Omit<CareItem, "treatment" | "additional" | "cta" | "related" | "featured">;

const emptyList: Localized<string[]> = { en: [], ar: [] };

/** Completes bundled fallback items with the fields that only the CMS fills in. */
export function withCareDefaults(seed: CareItemSeed): CareItem {
  return { ...seed, treatment: emptyList, additional: emptyList, cta: null, related: [], featured: true };
}
