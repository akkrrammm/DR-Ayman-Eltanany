import type { DoctorGalleryPhoto } from "@/lib/cms/publicContent";

const PLACEHOLDER_IMAGES = [
  "/images/about/doctor-about-placeholder.svg",
  "/images/trust/doctor-portrait-placeholder.svg",
  "/images/hero/doctor-hero-placeholder.svg",
];

/**
 * Layout placeholders for the About page's photo slider, shown only while no
 * CMS is connected (see getDoctorGallery). NOT PROVIDED YET: replace with the
 * doctor's real photos — see CONTENT-NEEDED.md.
 */
export const placeholderDoctorGallery: DoctorGalleryPhoto[] = Array.from({ length: 6 }, (_, index) => ({
  id: `photo-${index + 1}`,
  image: {
    src: PLACEHOLDER_IMAGES[index % PLACEHOLDER_IMAGES.length],
    alt: { en: "Dr. Ayman El-Tanany, photo placeholder", ar: "د. أيمن الطناني، صورة توضيحية مؤقتة" },
  },
}));
