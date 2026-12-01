import type { Localized, MediaImage } from "@/lib/types";

export const certificatesIntro = {
  eyebrow: { en: "Credentials", ar: "المؤهلات" } satisfies Localized,
  title: { en: "Academic Background", ar: "المسيرة الأكاديمية" } satisfies Localized,
  description: {
    en: "Medical degrees, certifications and professional training.",
    ar: "الشهادات الطبية والمؤهلات والتدريب المهني.",
  } satisfies Localized,
};

export interface CertificateItem {
  id: string;
  title: Localized;
  institution: Localized;
  year: string;
  /** Optional line under the institution; hidden while empty. */
  description: Localized;
  image: MediaImage;
}

const placeholderCertificate = (id: string, imageNumber: string): CertificateItem => ({
  id,
  title: { en: "[Certificate title]", ar: "[اسم الشهادة]" },
  institution: { en: "[Issuing institution]", ar: "[الجهة المانحة]" },
  year: "—",
  description: { en: "", ar: "" },
  image: {
    src: `/images/certificates/certificate-placeholder-${imageNumber}.svg`,
    alt: { en: "Certificate placeholder", ar: "صورة توضيحية مؤقتة لشهادة" },
  },
});

/**
 * NOT PROVIDED YET: replace `title`, `institution`, `year` and `image.src` with
 * the doctor's real documents (see CONTENT-NEEDED.md) — the horizontal gallery
 * and card design stay exactly as they are.
 */
export const certificates: CertificateItem[] = [
  placeholderCertificate("certificate-01", "01"),
  placeholderCertificate("certificate-02", "02"),
  placeholderCertificate("certificate-03", "03"),
  placeholderCertificate("certificate-04", "04"),
  placeholderCertificate("certificate-05", "05"),
  placeholderCertificate("certificate-06", "01"),
  placeholderCertificate("certificate-07", "02"),
];
