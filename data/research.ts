import type { ResearchPaper } from "@/lib/cms/publicContent";

/**
 * The About page's research section without a CMS. Empty on purpose: no
 * publication has been verified yet, and inventing one would misrepresent the
 * doctor's record — an empty list hides the section. Add real papers in the
 * CMS (Content → Research Papers). See CONTENT-NEEDED.md.
 */
export const fallbackResearchPapers: ResearchPaper[] = [];
