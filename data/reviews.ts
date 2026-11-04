import type { Review } from "@/lib/cms/publicContent";

/**
 * Layout placeholders for the About page's Patient Reviews section, shown only
 * while no CMS is connected (see getReviews). NOT PROVIDED YET: real reviews
 * must come from the clinic, with each patient's consent — never write sample
 * testimonials here. See CONTENT-NEEDED.md.
 */
export const placeholderReviews: Review[] = Array.from({ length: 10 }, (_, index) => ({
  id: `review-${index + 1}`,
  name: { en: "[Patient name]", ar: "[اسم المريض]" },
  review: {
    en: "[Patient review to be provided by the clinic, with the patient's consent.]",
    ar: "[رأي المريض تقدمه العيادة بعد موافقة المريض.]",
  },
  icon: null,
}));
