import type { Localized } from "@/lib/types";

export interface FaqItem {
  id: string;
  question: Localized;
  answer: Localized;
}

export const faqIntro = {
  eyebrow: { en: "Common Questions", ar: "أسئلة شائعة" } satisfies Localized,
  title: { en: "Answers Before Your Visit", ar: "إجابات قبل زيارتك" } satisfies Localized,
  description: {
    en: "What patients often ask about orthopedic consultations, pain, injuries and surgery.",
    ar: "أكثر ما يسأل عنه المرضى عن استشارات العظام والآلام والإصابات والجراحة.",
  } satisfies Localized,
};

/**
 * General guidance only — answers never diagnose. Medical content to be
 * reviewed by the doctor before launch (CONTENT-NEEDED.md).
 */
export const faqItems: FaqItem[] = [
  {
    id: "faq-first-visit",
    question: {
      en: "What happens at my first orthopedic consultation?",
      ar: "إيه اللي بيحصل في أول استشارة عظام؟",
    },
    answer: {
      en: "Dr. Ayman will ask how your symptoms started and how they affect daily life, examine the painful area, and review any imaging you already have. You will leave with a clear explanation of what is likely going on and the next steps, whether that is more tests, non-surgical treatment or a discussion about surgery.",
      ar: "د. أيمن هيسألك إزاي بدأت الأعراض وإزاي بتأثر على يومك، وهيكشف على المكان المصاب، ويراجع أي أشعة معاك. وهتخرج وأنت فاهم حالتك والخطوة الجاية، سواء كانت فحوصات إضافية، أو علاجًا بدون جراحة، أو مناقشة لخيار الجراحة.",
    },
  },
  {
    id: "faq-what-to-bring",
    question: {
      en: "What should I bring to my appointment?",
      ar: "أجيب معايا إيه في الكشف؟",
    },
    answer: {
      en: "Bring any previous X-rays, MRI or CT scans (the images and the reports), recent lab results, a list of the medications you take, and notes on when your pain started and what makes it better or worse.",
      ar: "هات معاك أي أشعة سابقة (إكس راي أو رنين أو مقطعية) بالصور والتقارير، وآخر تحاليل عملتها، وقائمة بالأدوية اللي بتاخدها، وملاحظات عن إمتى بدأ الألم وإيه اللي بيزوده أو بيريحه.",
    },
  },
  {
    id: "faq-knee-pain",
    question: {
      en: "When should knee pain be checked by a specialist?",
      ar: "إمتى ألم الركبة محتاج دكتور متخصص؟",
    },
    answer: {
      en: "See a specialist if the knee swells, locks or gives way, if you cannot put weight on it, or if pain lasts more than a few weeks or keeps you from walking, climbing stairs or sleeping. Pain after a twisting injury or a fall should be checked sooner.",
      ar: "لازم تكشف لو الركبة بتورم، أو بتقفل، أو بتخونك وأنت ماشي، أو مش قادر تحمّل عليها، أو لو الألم مستمر أكتر من كام أسبوع أو بيمنعك من المشي أو طلوع السلم أو النوم. والألم بعد التواء أو وقعة لازم يتشاف أسرع.",
    },
  },
  {
    id: "faq-joint-pain",
    question: {
      en: "Is joint pain always caused by arthritis?",
      ar: "هل ألم المفاصل سببه دائمًا الخشونة؟",
    },
    answer: {
      en: "No. Joint pain can come from wear of the cartilage (osteoarthritis), inflammation, tendon or ligament problems, old injuries or pain referred from another area. An examination and the right imaging identify the cause, which is what determines the treatment.",
      ar: "لا. ألم المفاصل ممكن يكون سببه تآكل الغضروف (الخشونة)، أو التهاب، أو مشكلة في الأوتار أو الأربطة، أو إصابة قديمة، أو ألم جاي من مكان تاني. الكشف والأشعة المناسبة بيحددوا السبب، والسبب هو اللي بيحدد العلاج.",
    },
  },
  {
    id: "faq-back-neck",
    question: {
      en: "When is back or neck pain an emergency?",
      ar: "إمتى يكون ألم الظهر أو الرقبة حالة طارئة؟",
    },
    answer: {
      en: "Seek care urgently if back or neck pain comes with weakness in an arm or leg, numbness in the groin area, loss of bladder or bowel control, fever, unexplained weight loss, or follows a serious fall or accident. Most back and neck pain is not an emergency, but these signs should never wait.",
      ar: "لازم تتوجه للطبيب فورًا لو ألم الظهر أو الرقبة معاه ضعف في دراع أو رجل، أو تنميل في منطقة الحوض، أو فقدان التحكم في البول أو البراز، أو سخونية، أو نقص وزن غير مفهوم، أو لو جه بعد وقعة أو حادثة قوية. أغلب آلام الظهر والرقبة مش طارئة، لكن العلامات دي مايصحش تستنى.",
    },
  },
  {
    id: "faq-disc",
    question: {
      en: "Does a slipped disc always need surgery?",
      ar: "هل الانزلاق الغضروفي محتاج عملية دائمًا؟",
    },
    answer: {
      en: "No. Many disc herniations improve with time, medication, physiotherapy and activity changes. Surgery is considered when there is significant or worsening nerve weakness, loss of bladder or bowel control, or pain that remains severe despite a proper course of treatment.",
      ar: "لا. حالات كتير من الانزلاق الغضروفي بتتحسن مع الوقت والأدوية والعلاج الطبيعي وتعديل النشاط. الجراحة بتتطرح لما يكون فيه ضعف واضح أو بيزيد في الأعصاب، أو فقدان التحكم في البول أو البراز، أو ألم شديد مستمر رغم العلاج المناسب.",
    },
  },
  {
    id: "faq-sports",
    question: {
      en: "I injured my knee or ankle playing sport. Should I rest or see a doctor?",
      ar: "اتصبت في ركبتي أو كاحلي أثناء الرياضة.. أرتاح ولا أكشف؟",
    },
    answer: {
      en: "Rest, ice and elevation help in the first days. See a doctor if you heard a pop, the joint swelled quickly, feels unstable, or you cannot bear weight. Ligament and meniscus injuries treated early often recover better, and returning to sport too soon can make them worse.",
      ar: "الراحة والثلج ورفع المكان المصاب بيساعدوا في أول أيام. لكن اكشف لو سمعت صوت طقة، أو المفصل ورم بسرعة، أو حاسس إنه مش ثابت، أو مش قادر تدوس عليه. إصابات الأربطة والغضروف الهلالي لما تتعالج بدري نتيجتها غالبًا أحسن، والرجوع للرياضة بدري ممكن يزود الإصابة.",
    },
  },
  {
    id: "faq-fracture",
    question: {
      en: "How do I know if an injury is a fracture?",
      ar: "إزاي أعرف إن الإصابة كسر؟",
    },
    answer: {
      en: "Severe pain, swelling, bruising, a visible deformity or being unable to move or put weight on the limb all suggest a fracture. Only an X-ray can confirm it. Keep the limb still and seek medical care promptly rather than waiting to see if it improves.",
      ar: "الألم الشديد والتورم والكدمة، أو وجود تشوه واضح، أو عدم القدرة على تحريك الطرف أو التحميل عليه، كلها علامات ممكن تكون كسر. والأشعة هي الوحيدة اللي بتأكد. ثبّت المكان المصاب واتوجه للطبيب بسرعة، وماتستناش تشوف هيتحسن ولا لأ.",
    },
  },
  {
    id: "faq-surgery-decision",
    question: {
      en: "How is the decision about surgery made?",
      ar: "إزاي بيتاخد قرار الجراحة؟",
    },
    answer: {
      en: "Surgery is recommended only when it offers a clear benefit over non-surgical treatment — for example when a structural problem will not heal on its own, when nerves are under pressure, or when pain and limitation persist despite proper treatment. Dr. Ayman explains the expected benefits, risks and recovery so the decision is made together.",
      ar: "الجراحة بتترشّح بس لما يكون ليها فايدة واضحة مقارنة بالعلاج من غير جراحة، زي لما تكون فيه مشكلة في التركيب مش هتلتئم لوحدها، أو ضغط على الأعصاب، أو ألم وتقييد في الحركة مستمرين رغم العلاج الصحيح. ود. أيمن بيشرح لك الفوايد المتوقعة والمخاطر وفترة التعافي، علشان القرار يتاخد بالمشاركة معاك.",
    },
  },
  {
    id: "faq-recovery",
    question: {
      en: "How long is recovery after orthopedic surgery?",
      ar: "التعافي بعد عمليات العظام بياخد قد إيه؟",
    },
    answer: {
      en: "It depends on the operation, the condition and your general health — from a few weeks for smaller procedures to several months after major joint or spine surgery. You will get a realistic timeline before surgery and a follow-up plan, often including physiotherapy, to guide your return to normal activity.",
      ar: "بيختلف حسب نوع العملية والحالة وصحتك العامة؛ من كام أسبوع في العمليات البسيطة لعدة شهور بعد جراحات المفاصل أو العمود الفقري الكبيرة. هتعرف قبل العملية جدول زمني واقعي، ومعاه خطة متابعة غالبًا فيها علاج طبيعي، علشان ترجع لنشاطك الطبيعي خطوة بخطوة.",
    },
  },
  {
    id: "faq-clinics",
    question: {
      en: "Where does Dr. Ayman see patients?",
      ar: "د. أيمن بيكشف فين؟",
    },
    answer: {
      en: "Dr. Ayman El-Tanany sees patients at two clinics, both in Madinaty: All Seasons Park and Medical Center 1. Call to book at the clinic that is most convenient for you.",
      ar: "د. أيمن الطناني بيستقبل المرضى في عيادتين، الاتنين في مدينتي: أول سيزونز بارك والمركز الطبي 1. اتصل واحجز في العيادة الأقرب ليك.",
    },
  },
  {
    id: "faq-booking",
    question: {
      en: "How do I book an appointment?",
      ar: "أحجز موعد إزاي؟",
    },
    answer: {
      en: "Call 0100 300 6307 or 0122 340 6728, or use the booking form on the Contact page to send your request on WhatsApp. Mention which clinic suits you and your preferred day.",
      ar: "اتصل على 01003006307 أو 01223406728، أو ابعت طلب الحجز على واتساب من نموذج الحجز في صفحة تواصل معنا، واذكر العيادة الأنسب ليك واليوم اللي يناسبك.",
    },
  },
];
