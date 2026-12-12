import type { DoctorGalleryPhoto } from "@/lib/cms/publicContent";

/**
 * The About page's photo slider without a CMS. Empty until real clinic or
 * practice photos are supplied — the doctor's portraits already appear in
 * the hero and About sections. An empty list hides the slider. Add photos in
 * the CMS (Content → Doctor Gallery). See CONTENT-NEEDED.md.
 */
export const fallbackDoctorGallery: DoctorGalleryPhoto[] = [];
