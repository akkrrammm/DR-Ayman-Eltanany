import type { Localized, MediaImage } from "@/lib/types";

/**
 * The About page's main biography section — one logical content group,
 * kept separate from the shorter Home page introduction in `doctorIntro.ts`.
 *
 * Built only from the verified facts (title, 30 years, ~6,500 operations,
 * Kasr Al Ainy, the four hospitals he worked at, the five specialties, the
 * two clinic towns). Never add assumed credentials such as fellowships,
 * posts or memberships; they go in once the doctor supplies them (see
 * CONTENT-NEEDED.md).
 */
export interface DoctorBioContent {
  eyebrow: Localized;
  title: Localized;
  paragraphs: Localized<string[]>;
  supportingStatement: Localized;
  image: MediaImage;
}

export const doctorBioContent: DoctorBioContent = {
  eyebrow: { en: "Meet Dr. Ayman El-Tanany", ar: "تعرّف على د. أيمن الطناني" },
  title: {
    en: "Three Decades of Orthopedic Surgery, One Patient at a Time",
    ar: "٣٠ عامًا في جراحة العظام.. واهتمام بكل مريض على حدة",
  },
  paragraphs: {
    en: [
      "Dr. Ayman El-Tanany is a consultant orthopedic surgeon and a graduate of Kasr Al Ainy Faculty of Medicine, Cairo University. Over 30 years of practice he has performed around 6,500 successful operations, caring for patients with bone, joint and spine problems and with injuries from sport and everyday life.",
      "Over his career he has worked at Nasser Institute Hospital for Research and Treatment, Red Crescent Hospital, Agouza Hospital and Al Haram Hospital. His work covers orthopedic surgery, joint surgery, spine surgery, sports injuries and musculoskeletal conditions — from knee and back pain that limits daily activity to fractures and conditions that need surgical treatment.",
      "Experience has taught him that the right treatment depends on the right diagnosis. He takes the time to examine carefully, reads every scan with the whole picture in mind, and explains clearly what is happening and why. Many conditions improve with medication, physiotherapy and changes to daily habits, so surgery is recommended only when it offers the best chance of lasting relief.",
      "When an operation is needed, patients know what to expect at each stage: preparation, the procedure itself, and a recovery plan with regular follow-up. Dr. Ayman sees patients at his clinics in Madinaty and in Shibin El Qanater, Qalyubia.",
    ],
    ar: [
      "د. أيمن الطناني استشاري جراحة العظام، وخريج كلية طب قصر العيني – جامعة القاهرة. على مدار ٣٠ عامًا من الممارسة أجرى حوالي ٦٥٠٠ عملية جراحية ناجحة، وتعامل مع مشكلات العظام والمفاصل والعمود الفقري، وإصابات الملاعب والحياة اليومية.",
      "وخلال مسيرته عمل في مستشفى معهد ناصر للبحوث والعلاج، ومستشفى الهلال الأحمر، ومستشفى العجوزة، ومستشفى الهرم. ويشمل تخصصه جراحة العظام، وجراحة المفاصل، وجراحة العمود الفقري، وإصابات الملاعب، وأمراض الجهاز العضلي الهيكلي؛ من آلام الركبة والظهر اللي بتعطّل الحياة اليومية، وحتى الكسور والحالات اللي تحتاج تدخلًا جراحيًا.",
      "علّمته سنوات الخبرة أن العلاج الصحيح يبدأ من التشخيص الصحيح. لذلك يهتم بالكشف الدقيق، ويقرأ الأشعة في إطار الصورة الكاملة لحالتك، ويشرح لك بوضوح إيه اللي بيحصل وليه. وكثير من الحالات تتحسن بالأدوية والعلاج الطبيعي وتعديل بعض العادات اليومية، فلا يرشّح الجراحة إلا عندما تكون الفرصة الأفضل لتحسن دائم.",
      "وعندما تكون الجراحة ضرورية، يعرف المريض ما ينتظره في كل مرحلة: التحضير، والعملية نفسها، وخطة التعافي مع متابعة منتظمة. يستقبل د. أيمن مرضاه في عيادتيه بمدينتي وشبين القناطر بالقليوبية.",
    ],
  },
  supportingStatement: {
    en: "The right treatment starts with the right diagnosis — and with a patient who understands every step of the plan.",
    ar: "العلاج الصحيح يبدأ من التشخيص الصحيح، ومن مريض فاهم كل خطوة في خطة علاجه.",
  },
  image: {
    src: "/images/doctor/ayman-eltanany-about.webp",
    alt: { en: "Dr. Ayman El-Tanany, orthopedic surgeon", ar: "د. أيمن الطناني، جراحة العظام" },
    position: "center 30%",
  },
};
