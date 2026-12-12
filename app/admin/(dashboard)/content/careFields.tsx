import Link from "next/link";
import type { FieldConfig } from "@/components/admin/CollectionManager";
import { ICON_SETS } from "@/components/admin/IconPicker";

/** The fields of a service or a condition — one shape, one pop-up, one page layout on the site. */
export function careFields(kind: "service" | "condition"): FieldConfig[] {
  const noun = kind === "service" ? "service" : "condition";
  return [
    { key: "slug", label: "Slug (web address)", type: "text", required: true, group: "Basics", help: `The ${noun}'s own page is /en/${kind === "service" ? "services" : "conditions"}/<slug>. Lowercase English, numbers and hyphens, e.g. ${kind === "service" ? "spine-surgery" : "knee-pain"}. Changing it changes the page address.` },
    { key: "icon", label: "Icon", type: "icon", iconOptions: [...ICON_SETS.medical, ...ICON_SETS.general], required: true, group: "Basics" },
    { key: "image_id", label: "Card & Pop-up Image", type: "media", mediaCategory: kind === "service" ? "services" : "conditions", group: "Basics", help: "Landscape, roughly 4:3. Used on the card, at the top of the pop-up and on the page." },
    { key: "cta_url", label: "Pop-up Button Link (optional)", type: "url", group: "Pop-up button", help: "e.g. /contact. The button appears only when both a link and a label are set." },
    { key: "title", label: kind === "service" ? "Title" : "Name", type: "text", bilingual: true, required: true, group: "Card" },
    { key: "short_description", label: "Short Description", type: "textarea", bilingual: true, required: true, group: "Card", help: "Shown on the card and under the title in the pop-up." },
    { key: "image_alt", label: "Image Alt Text", type: "text", bilingual: true, group: "Card", help: "Describes the image for screen readers and search engines." },
    { key: "full_description", label: "Full Description (one paragraph per line)", type: "stringArray", bilingual: true, group: "Pop-up" },
    {
      key: "benefits",
      label: kind === "service" ? "\"What It Covers\" list (one per line)" : "\"Common Symptoms\" list (one per line)",
      type: "stringArray",
      bilingual: true,
      group: "Pop-up",
      help: `Short points under the heading set in Global Settings → Buttons & Labels (${kind === "service" ? "key_benefits" : "symptoms_heading"}).`,
    },
    { key: "treatment_info", label: "\"Diagnosis & Treatment\" (one paragraph per line, optional)", type: "stringArray", bilingual: true, group: "Pop-up" },
    { key: "additional_info", label: "\"When to See a Specialist\" (one paragraph per line, optional)", type: "stringArray", bilingual: true, group: "Pop-up" },
    { key: "cta_label", label: "Pop-up Button Label (optional)", type: "text", bilingual: true, group: "Pop-up" },
  ];
}

export function careEmptyRow() {
  const empty: string[] = [];
  return {
    slug: "",
    icon: "knee",
    is_active: true,
    is_featured: true,
    full_description_en: empty,
    full_description_ar: empty,
    benefits_en: empty,
    benefits_ar: empty,
    treatment_info_en: empty,
    treatment_info_ar: empty,
    additional_info_en: empty,
    additional_info_ar: empty,
  };
}

export function SelectionNote({ kind }: { kind: "service" | "condition" }) {
  return (
    <>
      Each {kind} exists once and appears everywhere it&apos;s used: the Services page lists every visible {kind}; Home
      {kind === "service" ? " and About show" : " shows"} the ones marked ★ Featured. Every visible {kind} also has its own
      page (for search engines and sharing); its SEO is in{" "}
      <Link href={`/admin/seo/${kind === "service" ? "services" : "conditions"}`} className="font-semibold text-brand-accent-strong hover:underline">
        SEO → {kind === "service" ? "Service" : "Condition"} SEO
      </Link>
      .
    </>
  );
}
