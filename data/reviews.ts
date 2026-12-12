import type { Review } from "@/lib/cms/publicContent";

/**
 * The About page's Patient Reviews section without a CMS. Empty on purpose:
 * reviews must be real, come from the clinic and be published with each
 * patient's consent — never write sample testimonials here. An empty list
 * hides the section. Add them in the CMS (Content → Reviews).
 * See CONTENT-NEEDED.md.
 */
export const fallbackReviews: Review[] = [];
