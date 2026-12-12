import type { Localized, MediaImage } from "@/lib/types";

export const certificatesIntro = {
  eyebrow: { en: "Credentials", ar: "المؤهلات" } satisfies Localized,
  title: { en: "Education & Certificates", ar: "التعليم والشهادات" } satisfies Localized,
  description: {
    en: "Medical education at Kasr Al Ainy Faculty of Medicine, Cairo University, and professional qualifications.",
    ar: "التعليم الطبي في كلية طب قصر العيني – جامعة القاهرة، والمؤهلات المهنية.",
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

/**
 * Empty on purpose: no certificate scans have been supplied, and placeholder
 * credentials must never be published for a real doctor. The About page hides
 * the certificates slider until real certificates are added in the CMS
 * (Content → Certificates); the seeded placeholder rows there start hidden.
 */
export const certificates: CertificateItem[] = [];
