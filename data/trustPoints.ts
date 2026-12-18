import type { Localized, MediaImage } from "@/lib/types";
import type { IconName } from "@/components/icons/Icon";

export interface TrustPoint {
  id: string;
  icon: IconName;
  title: Localized;
  description: Localized;
}

export const trustContent = {
  eyebrow: { en: "Why Patients Choose Him", ar: "لماذا يختاره المرضى" } satisfies Localized,
  title: { en: "Why Dr. Ayman El-Tanany?", ar: "لماذا د. أيمن الطناني؟" } satisfies Localized,
  description: {
    en: "Experience you can rely on, and a consultation where you are heard, examined properly and told the whole picture.",
    ar: "خبرة تقدر تعتمد عليها، واستشارة يُسمع فيها كلامك ويتم فيها الكشف بدقة وتعرف فيها الصورة كاملة.",
  } satisfies Localized,
  portrait: {
    src: "/images/doctor/ayman-eltanany-portrait.webp",
    alt: { en: "Dr. Ayman El-Tanany, orthopedic surgeon", ar: "د. أيمن الطناني، جراحة العظام" },
    position: "center 30%",
  } satisfies MediaImage,
};

export const trustPoints: TrustPoint[] = [
  {
    id: "experience",
    icon: "experience",
    title: { en: "25 Years of Experience", ar: "خبرة ٢٥ عامًا" },
    description: {
      en: "A quarter of a century in orthopedic surgery, including work at Nasser Institute, Red Crescent, Agouza and Al Haram hospitals.",
      ar: "ربع قرن في جراحة العظام، منها العمل في مستشفيات معهد ناصر والهلال الأحمر والعجوزة والهرم.",
    },
  },
  {
    id: "operations",
    icon: "procedures",
    title: { en: "15,000+ Successful Operations", ar: "أكثر من ١٥ ألف عملية ناجحة" },
    description: {
      en: "Extensive surgical experience behind every recommendation, including the decision not to operate.",
      ar: "خبرة جراحية واسعة وراء كل توصية، بما فيها قرار عدم اللجوء للجراحة.",
    },
  },
  {
    id: "education",
    icon: "graduation",
    title: { en: "Kasr Al Ainy Graduate", ar: "خريج قصر العيني" },
    description: {
      en: "Medical education at the Faculty of Medicine, Cairo University (Kasr Al Ainy).",
      ar: "درس الطب في كلية طب قصر العيني – جامعة القاهرة.",
    },
  },
  {
    id: "consultation",
    icon: "patient",
    title: { en: "Unhurried Consultations", ar: "استشارة بدون استعجال" },
    description: {
      en: "Time to listen to your story, examine you properly and answer every question.",
      ar: "وقت كافٍ للاستماع لحالتك، والكشف بدقة، والإجابة عن كل أسئلتك.",
    },
  },
  {
    id: "plan",
    icon: "plan",
    title: { en: "A Plan Built for Your Case", ar: "خطة علاج تناسب حالتك" },
    description: {
      en: "Non-surgical options first whenever they can work; surgery when it is truly the better choice.",
      ar: "العلاج التحفظي أولًا كلما أمكن، والجراحة عندما تكون فعلًا الاختيار الأفضل.",
    },
  },
  {
    id: "follow-up",
    icon: "safety",
    title: { en: "Clear Explanations & Follow-Up", ar: "شرح واضح ومتابعة مستمرة" },
    description: {
      en: "You understand your diagnosis and your recovery plan, with follow-up at every stage.",
      ar: "تفهم تشخيصك وخطة تعافيك، مع متابعة في كل مرحلة.",
    },
  },
];
