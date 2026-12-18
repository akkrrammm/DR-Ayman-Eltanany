import type { Localized, MediaImage } from "@/lib/types";

/**
 * The About page's main biography section — one logical content group,
 * kept separate from the shorter Home page introduction in `doctorIntro.ts`.
 *
 * Built only from the verified facts (title, 25 years, 15,000+ successful
 * operations, 50,000+ cases treated, 5,000 fracture fixation cases, Kasr Al
 * Ainy, the four hospitals he worked at, the specialties, the two clinics in
 * Madinaty). Never add assumed credentials such as fellowships,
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
    en: "25 Years of Orthopedic Surgery, One Patient at a Time",
    ar: "٢٥ عامًا في جراحة العظام.. واهتمام بكل مريض على حدة",
  },
  paragraphs: {
    en: [
      "Dr. Ayman El-Tanany is a consultant orthopedic surgeon and a graduate of Kasr Al Ainy Faculty of Medicine, Cairo University. Over 25 years of practice he has performed more than 15,000 successful operations and treated more than 50,000 cases, caring for patients with bone, joint and spine problems and with injuries from sport and everyday life.",
      "Over his career he has worked at Nasser Institute Hospital for Research and Treatment, Red Crescent Hospital, Agouza Hospital and Al Haram Hospital. His work covers orthopedic, joint and spine surgery, spinal fixation, long bone fracture fixation, sports injuries and musculoskeletal conditions — from knee and back pain that limits daily activity to fractures and conditions that need surgical treatment. His record includes 5,000 fracture fixation cases.",
      "Experience has taught him that the right treatment depends on the right diagnosis. He takes the time to examine carefully, reads every scan with the whole picture in mind, and explains clearly what is happening and why. Many conditions improve with medication, physiotherapy and changes to daily habits, so surgery is recommended only when it offers the best chance of lasting relief.",
      "When an operation is needed, patients know what to expect at each stage: preparation, the procedure itself, and a recovery plan with regular follow-up. Dr. Ayman sees patients at his two clinics in Madinaty: All Seasons Park and Medical Center 1.",
    ],
    ar: [
      "د. أيمن الطناني استشاري جراحة العظام، وخريج كلية طب قصر العيني – جامعة القاهرة. على مدار ٢٥ عامًا من الممارسة أجرى أكثر من ١٥ ألف عملية جراحية ناجحة، وعالج أكثر من ٥٠ ألف حالة، وتعامل مع مشكلات العظام والمفاصل والعمود الفقري، وإصابات الملاعب والحياة اليومية.",
      "وخلال مسيرته عمل في مستشفى معهد ناصر للبحوث والعلاج، ومستشفى الهلال الأحمر، ومستشفى العجوزة، ومستشفى الهرم. ويشمل تخصصه جراحة العظام والمفاصل والعمود الفقري، وتثبيت العمود الفقري، وتثبيت كسور العظام الطويلة، وإصابات الملاعب، وأمراض الجهاز العضلي الهيكلي؛ من آلام الركبة والظهر اللي بتعطّل الحياة اليومية، وحتى الكسور والحالات اللي تحتاج تدخلًا جراحيًا. وفي رصيده ٥ آلاف حالة تثبيت كسور.",
      "علّمته سنوات الخبرة أن العلاج الصحيح يبدأ من التشخيص الصحيح. لذلك يهتم بالكشف الدقيق، ويقرأ الأشعة في إطار الصورة الكاملة لحالتك، ويشرح لك بوضوح إيه اللي بيحصل وليه. وكثير من الحالات تتحسن بالأدوية والعلاج الطبيعي وتعديل بعض العادات اليومية، فلا يرشّح الجراحة إلا عندما تكون الفرصة الأفضل لتحسن دائم.",
      "وعندما تكون الجراحة ضرورية، يعرف المريض ما ينتظره في كل مرحلة: التحضير، والعملية نفسها، وخطة التعافي مع متابعة منتظمة. يستقبل د. أيمن مرضاه في عيادتيه بمدينتي: أول سيزونز بارك والمركز الطبي 1.",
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
