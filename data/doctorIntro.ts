import type { Localized, MediaVideo } from "@/lib/types";

export interface DoctorIntroContent {
  eyebrow: Localized;
  title: Localized;
  paragraph: Localized;
  supporting: Localized;
  cta: { label: Localized; path: string };
  video: MediaVideo;
}

export const doctorIntroContent: DoctorIntroContent = {
  eyebrow: { en: "Meet Your Surgeon", ar: "تعرّف على طبيبك" },
  title: {
    en: "A Clear Path from Diagnosis to Recovery",
    ar: "طريق واضح من التشخيص حتى التعافي",
  },
  paragraph: {
    en: "Every visit starts with listening to how the pain began and how it affects your day, followed by a careful examination and only the imaging your case actually needs. Dr. Ayman then explains what is going on in plain language and walks you through every option, from physiotherapy and medication to surgery when it is truly indicated.",
    ar: "كل زيارة تبدأ بالاستماع لك: إزاي بدأ الألم وإزاي بيأثر على يومك، ثم كشف دقيق والأشعة والتحاليل اللي حالتك محتاجاها فعلًا. بعدها يشرح لك د. أيمن حالتك بكلام بسيط، ويعرض عليك كل الاختيارات، من العلاج الطبيعي والأدوية وحتى الجراحة عندما تكون ضرورية فعلًا.",
  },
  supporting: {
    en: "When surgery is the right step, you will know why, what to expect and how recovery will go — and follow-up continues until you are back to your normal routine.",
    ar: "ولو كانت الجراحة هي الخطوة الصحيحة، هتكون فاهم ليه، وإيه اللي هيحصل، وإزاي هتكون فترة التعافي، والمتابعة مستمرة لحد ما ترجع لحياتك الطبيعية.",
  },
  cta: {
    label: { en: "More About Dr. Ayman El-Tanany", ar: "تعرّف أكثر على د. أيمن الطناني" },
    path: "about",
  },
  video: {
    poster: {
      src: "/images/doctor/ayman-eltanany-intro-cover.webp",
      alt: {
        en: "Dr. Ayman El-Tanany, introduction video",
        ar: "د. أيمن الطناني، فيديو تعريفي",
      },
    },
    // Empty until Dr. Ayman El-Tanany's real introduction video is available:
    // the modal shows its built-in "Full video coming soon." state.
    src: "",
  },
};
