import type { CareItem, CareItemSeed, RelatedLink } from "@/lib/content";
import type { Localized } from "@/lib/types";
import { conditionSeeds } from "./conditions";
import { specialtySeeds } from "./specialties";

/**
 * Services and conditions as the site shows them without Supabase: the
 * seeds from data/specialties.ts and data/conditions.ts plus their kind,
 * the two-way "related" links, the Featured flag and the pop-up button.
 * The CMS seed (migration 0021) is generated from the same values.
 */

/** Which conditions each service covers — shown both ways as "related" chips. */
export const careLinks: Record<string, string[]> = {
  "spinal-fixation": ["lower-back-pain", "disc-herniation-sciatica"],
  "long-bone-fracture-fixation": [],
  "orthopedic-surgery": ["knee-pain", "hip-pain", "shoulder-pain", "arthritis-joint-pain"],
  "joint-surgery": ["knee-pain", "hip-pain", "shoulder-pain", "arthritis-joint-pain", "ligament-meniscus-injuries"],
  "spine-surgery": ["lower-back-pain", "disc-herniation-sciatica", "neck-pain"],
  "sports-injuries": ["ligament-meniscus-injuries", "knee-pain", "shoulder-pain"],
  "musculoskeletal-conditions": ["arthritis-joint-pain", "lower-back-pain", "neck-pain", "shoulder-pain"],
  "orthopedic-consultation": ["knee-pain", "lower-back-pain", "arthritis-joint-pain"],
};

/**
 * Services shown on the Home and About pages, in the doctor's chosen order:
 * spinal fixation and long bone fracture fixation took the places of
 * Orthopedic Surgery and Joint Surgery, which stay on the Services page.
 */
export const featuredServiceSlugs = [
  "spinal-fixation",
  "long-bone-fracture-fixation",
  "spine-surgery",
  "sports-injuries",
  "musculoskeletal-conditions",
  "orthopedic-consultation",
];

/** Conditions shown on the Home page; the others appear on the Services page. */
export const featuredConditionSlugs = [
  "knee-pain",
  "lower-back-pain",
  "disc-herniation-sciatica",
  "neck-pain",
  "shoulder-pain",
  "arthritis-joint-pain",
];

export const careCta: { label: Localized; url: string } = {
  label: { en: "Book a Consultation", ar: "احجز استشارة" },
  url: "/contact",
};

const link = (kind: RelatedLink["kind"], seed: CareItemSeed): RelatedLink => ({ kind, slug: seed.slug, title: seed.title });

export const specialties: CareItem[] = specialtySeeds.map((seed) => ({
  ...seed,
  kind: "service",
  cta: careCta,
  featured: featuredServiceSlugs.includes(seed.slug),
  related: conditionSeeds.filter((c) => careLinks[seed.slug]?.includes(c.slug)).map((c) => link("condition", c)),
}));

export const conditions: CareItem[] = conditionSeeds.map((seed) => ({
  ...seed,
  kind: "condition",
  cta: careCta,
  featured: featuredConditionSlugs.includes(seed.slug),
  related: specialtySeeds.filter((s) => careLinks[s.slug]?.includes(seed.slug)).map((s) => link("service", s)),
}));
