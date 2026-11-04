import type { ResearchPaper } from "@/lib/cms/publicContent";

/**
 * Layout placeholders for the About page's research section, shown only while
 * no CMS is connected (see getResearchPapers). NOT PROVIDED YET: these name no
 * paper on purpose — inventing one would misrepresent the doctor's real
 * publication record. `pdfUrl: "#"` only keeps the card's button in place until
 * a real PDF exists. See CONTENT-NEEDED.md.
 */
export const placeholderResearchPapers: ResearchPaper[] = Array.from({ length: 7 }, (_, index) => ({
  id: `paper-${index + 1}`,
  title: { en: "[Research paper title]", ar: "[عنوان البحث]" },
  journalName: "",
  publishYear: "",
  excerpt: { en: "[Short summary to be provided]", ar: "[ملخص قصير قيد الإضافة]" },
  externalUrl: null,
  image: null,
  pdfUrl: "#",
}));
