import type { Localized } from "@/lib/types";
import type { CareItem, CareItemSeed } from "@/lib/content";

export type SpecialtyItem = CareItem;

export const specialtiesIntro = {
  eyebrow: { en: "Areas of Expertise", ar: "مجالات التخصص" } satisfies Localized,
  title: { en: "Orthopedic Care Built on 30 Years of Experience", ar: "رعاية للعظام بخبرة ٣٠ عامًا" } satisfies Localized,
  description: {
    en: "Orthopedic, joint and spine surgery, sports injuries and musculoskeletal conditions — every plan starts with an accurate diagnosis, and surgery is advised only when it is truly the right choice.",
    ar: "جراحة العظام والمفاصل والعمود الفقري، وإصابات الملاعب، وأمراض الجهاز العضلي الهيكلي. كل خطة علاج بتبدأ بتشخيص دقيق، والجراحة بتكون الاختيار بس لما تكون فعلًا الأنسب لحالتك.",
  } satisfies Localized,
};

/**
 * The doctor's verified areas of practice. Procedure-level pages (e.g. a
 * specific operation) are deliberately not listed until the doctor confirms
 * which procedures he performs — see CONTENT-NEEDED.md.
 */
export const specialtySeeds: CareItemSeed[] = [
  {
    id: "orthopedic-surgery",
    slug: "orthopedic-surgery",
    icon: "fracture",
    title: { en: "Orthopedic Surgery", ar: "جراحة العظام" },
    description: {
      en: "Diagnosis and surgical care for bone and joint problems, from fractures and injuries to conditions that limit everyday movement.",
      ar: "تشخيص وعلاج لمشكلات العظام والمفاصل، من الكسور والإصابات لحد الحالات اللي بتعطّل حركتك اليومية.",
    },
    image: {
      src: "/images/specialties/orthopedic-surgery.webp",
      alt: { en: "Reviewing an X-ray of the leg bones", ar: "مراجعة صورة أشعة سينية لعظام الساق" },
    },
    details: {
      en: [
        "Orthopedic surgery covers the bones, joints, ligaments, tendons and muscles that carry you through the day. With 30 years in the specialty and approximately 6,500 surgical operations, Dr. Ayman El-Tanany has treated a wide range of orthopedic problems — and knows that two patients with the same pain can need very different treatment.",
        "Every case starts with a careful clinical examination and a review of your X-rays or scans. When an operation is the right answer, you will know why, what it involves and what recovery looks like before anything is decided.",
      ],
      ar: [
        "جراحة العظام بتتعامل مع العظام والمفاصل والأربطة والأوتار والعضلات اللي بتشيلك طول اليوم. وبخبرة ٣٠ عامًا في التخصص وحوالي ٦٥٠٠ عملية جراحية، د. أيمن الطناني اتعامل مع مشكلات عظام كتير ومتنوعة، وعارف إن اتنين عندهم نفس الألم ممكن كل واحد فيهم يحتاج علاج مختلف تمامًا.",
        "كل حالة بتبدأ بكشف إكلينيكي دقيق ومراجعة الأشعة اللي معاك. ولو العملية هي الحل الصحيح، هتعرف ليه، وهتتعمل إزاي، وفترة التعافي شكلها إيه، قبل ما يتاخد أي قرار.",
      ],
    },
    benefits: {
      en: [
        "Fractures and bone injuries",
        "Joint pain, stiffness and loss of movement",
        "Ligament and tendon injuries",
        "Bone and joint problems that have not improved with earlier treatment",
      ],
      ar: [
        "الكسور وإصابات العظام",
        "ألم المفاصل وتيبّسها وصعوبة الحركة",
        "إصابات الأربطة والأوتار",
        "مشكلات العظام والمفاصل اللي ماتحسنتش مع العلاج السابق",
      ],
    },
    treatment: {
      en: [
        "Diagnosis combines your history, a hands-on examination and the right imaging — X-ray, MRI or CT — so the cause is clear before treatment begins.",
        "Many problems settle with non-surgical care such as medication, physiotherapy, activity changes or a period of support. Surgery is recommended when it offers a clearly better result, and the options are explained openly so you can decide with confidence.",
      ],
      ar: [
        "التشخيص بيعتمد على تاريخ الحالة والكشف الإكلينيكي والأشعة المناسبة، سواء إكس راي أو رنين أو مقطعية، علشان السبب يكون واضح قبل بداية العلاج.",
        "مشكلات كتير بتتحسن بالعلاج غير الجراحي زي الأدوية والعلاج الطبيعي وتعديل المجهود أو التثبيت لفترة. والجراحة بتكون الاختيار لما تدي نتيجة أفضل بوضوح، والخيارات كلها بتتشرح لك بصراحة علشان تاخد قرارك وأنت مطمّن.",
      ],
    },
    additional: {
      en: [
        "See an orthopedic specialist after any fall or injury followed by deformity, severe pain or inability to bear weight — these need prompt assessment.",
        "Also book a consultation if pain lasts more than a few weeks, keeps you awake at night, or limits your work, walking or daily activities.",
      ],
      ar: [
        "لازم تكشف عند استشاري عظام بعد أي وقعة أو إصابة يحصل بعدها تشوّه أو ألم شديد أو عدم قدرة على التحميل؛ الحالات دي محتاجة تقييم سريع.",
        "واحجز استشارة كمان لو الألم مكمّل أكتر من كام أسبوع، أو بيصحّيك من النوم، أو بيأثر على شغلك ومشيك ويومك.",
      ],
    },
    seo: {
      title: { en: "Orthopedic Surgery | Dr. Ayman El-Tanany", ar: "جراحة العظام | د. أيمن الطناني" },
      description: {
        en: "Orthopedic surgery and bone care with Dr. Ayman El-Tanany, consultant orthopedic surgeon with 30 years of experience. Clinics in Madinaty and Shibin El Qanater.",
        ar: "جراحة العظام وعلاج الكسور ومشكلات المفاصل مع د. أيمن الطناني، استشاري جراحة العظام بخبرة ٣٠ عامًا. عيادات في مدينتي وشبين القناطر.",
      },
    },
  },
  {
    id: "joint-surgery",
    slug: "joint-surgery",
    icon: "joint",
    title: { en: "Joint Surgery", ar: "جراحة المفاصل" },
    description: {
      en: "Treatment for painful, stiff or damaged knees, hips and shoulders — from non-surgical care to surgery when it is needed.",
      ar: "علاج الركبة والحوض والكتف لما يكون فيها ألم أو تيبّس أو تلف، من العلاج غير الجراحي للجراحة لما تكون مطلوبة.",
    },
    image: {
      src: "/images/specialties/joint-surgery.webp",
      alt: { en: "Gloved hands performing a knee arthroscopy", ar: "منظار جراحي على الركبة أثناء العملية" },
    },
    details: {
      en: [
        "Joints take the load of every step, climb and lift. When the knee, hip or shoulder becomes painful or stiff, the cause may be wear of the cartilage (osteoarthritis), an injury to a ligament or meniscus, inflammation, or a problem in the tissues around the joint.",
        "Dr. Ayman El-Tanany's approach is to find that cause precisely, protect the joint for as long as possible, and recommend surgery only when it will make a real difference to your pain and movement.",
      ],
      ar: [
        "المفاصل بتشيل حمل كل خطوة وكل طلعة سلم وكل حاجة بتشيلها. ولما الركبة أو الحوض أو الكتف يبدأ يوجع أو يتيبّس، السبب ممكن يكون خشونة في الغضروف، أو إصابة في رباط أو غضروف هلالي، أو التهاب، أو مشكلة في الأنسجة اللي حوالين المفصل.",
        "أسلوب د. أيمن الطناني إنه يوصل للسبب بدقة، ويحافظ على المفصل أطول فترة ممكنة، وما ينصحش بالجراحة غير لما تفرق فعلًا في الألم والحركة.",
      ],
    },
    benefits: {
      en: [
        "Knee osteoarthritis (knee roughness) and chronic knee pain",
        "Hip pain and stiffness",
        "Shoulder pain and restricted movement",
        "Meniscus and ligament injuries",
        "Joint swelling, locking or instability",
      ],
      ar: [
        "خشونة الركبة وألم الركبة المزمن",
        "ألم الحوض (مفصل الفخذ) وتيبّسه",
        "ألم الكتف وصعوبة رفع الدراع",
        "إصابات الغضروف الهلالي والأربطة",
        "تورم المفصل أو قفلته أو عدم ثباته",
      ],
    },
    treatment: {
      en: [
        "Assessment includes a detailed examination of the joint's movement and stability, and imaging when it is needed to see the cartilage, ligaments and bone.",
        "Treatment usually begins with weight management advice, physiotherapy, medication and changes to daily activity. If the joint keeps limiting your life despite good non-surgical care, surgical options are discussed with you step by step, including the expected recovery.",
      ],
      ar: [
        "التقييم بيشمل كشف تفصيلي على حركة المفصل وثباته، وأشعة لما تكون مطلوبة علشان نشوف الغضروف والأربطة والعظم.",
        "العلاج غالبًا بيبدأ بنصايح للتحكم في الوزن، وعلاج طبيعي، وأدوية، وتعديل في المجهود اليومي. ولو المفصل فضل يعطّل حياتك رغم العلاج غير الجراحي الصح، بتتناقش معاك الخيارات الجراحية خطوة بخطوة، ومعاها فترة التعافي المتوقعة.",
      ],
    },
    additional: {
      en: [
        "Book a consultation if a joint swells, locks or gives way, if pain stops you from walking, climbing stairs or sleeping, or if stiffness is getting worse month by month.",
      ],
      ar: [
        "احجز استشارة لو المفصل بيورم أو بيقفل أو بيخونك، أو لو الألم بيمنعك من المشي أو طلوع السلم أو النوم، أو لو التيبّس بيزيد شهر بعد شهر.",
      ],
    },
    seo: {
      title: { en: "Joint Surgery — Knee, Hip & Shoulder | Dr. Ayman El-Tanany", ar: "جراحة المفاصل: الركبة والحوض والكتف | د. أيمن الطناني" },
      description: {
        en: "Diagnosis and treatment of knee, hip and shoulder problems by consultant orthopedic surgeon Dr. Ayman El-Tanany in Madinaty and Shibin El Qanater.",
        ar: "تشخيص وعلاج خشونة الركبة وآلام الحوض والكتف مع استشاري جراحة العظام د. أيمن الطناني في مدينتي وشبين القناطر.",
      },
    },
  },
  {
    id: "spine-surgery",
    slug: "spine-surgery",
    icon: "spine",
    title: { en: "Spine Surgery", ar: "جراحة العمود الفقري" },
    description: {
      en: "Care for back and neck pain, disc problems and sciatica, with surgery reserved for the cases that truly need it.",
      ar: "علاج آلام الظهر والرقبة والانزلاق الغضروفي وعرق النسا، والجراحة بس للحالات اللي فعلًا محتاجاها.",
    },
    image: {
      src: "/images/specialties/spine-surgery.webp",
      alt: { en: "A surgical team at work in the operating room", ar: "فريق جراحي أثناء العمل في غرفة العمليات" },
    },
    details: {
      en: [
        "Back and neck pain are among the most common reasons people see an orthopedic surgeon. Most cases improve without an operation, but some — such as a disc pressing on a nerve, or pain that spreads down the arm or leg — need a careful specialist assessment.",
        "Dr. Ayman El-Tanany examines the spine and the nerves it protects, matches your symptoms with your MRI or X-rays, and builds a plan that starts with the least invasive option likely to work.",
      ],
      ar: [
        "ألم الظهر والرقبة من أكتر الأسباب اللي بتخلي الناس تروح لدكتور عظام. وأغلب الحالات بتتحسن من غير عملية، لكن فيه حالات زي غضروف ضاغط على عصب، أو ألم نازل على الدراع أو الرجل، محتاجة تقييم دقيق من متخصص.",
        "د. أيمن الطناني بيكشف على العمود الفقري والأعصاب اللي بيحميها، وبيربط أعراضك بالرنين أو الأشعة، وبيعمل خطة تبدأ بأقل تدخل ممكن يجيب نتيجة.",
      ],
    },
    benefits: {
      en: [
        "Lower back pain, acute or long-standing",
        "Neck pain and stiffness",
        "Disc herniation (slipped disc)",
        "Sciatica and pain spreading down the leg or arm",
        "Numbness or weakness linked to nerve pressure",
      ],
      ar: [
        "ألم أسفل الظهر، المفاجئ أو المزمن",
        "ألم الرقبة وتيبّسها",
        "الانزلاق الغضروفي (الغضروف)",
        "عرق النسا والألم النازل على الرجل أو الدراع",
        "التنميل أو الضعف الناتج عن ضغط على الأعصاب",
      ],
    },
    treatment: {
      en: [
        "The examination checks movement, posture, reflexes, strength and sensation, and an MRI is requested when the symptoms suggest nerve involvement.",
        "First-line care usually includes medication, physiotherapy, posture correction and a gradual return to activity. Surgery is considered when nerve pressure causes progressive weakness, or when pain persists and seriously limits life despite proper treatment.",
      ],
      ar: [
        "الكشف بيشمل الحركة والقوام وردود الأفعال العصبية والقوة والإحساس، والرنين بيتطلب لما الأعراض تشير لضغط على عصب.",
        "العلاج في الأول غالبًا بيكون أدوية وعلاج طبيعي وتصحيح للقوام ورجوع تدريجي للنشاط. والجراحة بتتطرح لما الضغط على العصب يسبب ضعف بيزيد، أو لما الألم يستمر ويعطّل حياتك بشكل كبير رغم العلاج الصحيح.",
      ],
    },
    additional: {
      en: [
        "Seek urgent medical care if back pain comes with loss of bladder or bowel control, numbness around the groin, or rapidly worsening weakness in the legs.",
        "Book a consultation if pain spreads down a leg or arm, lasts more than a few weeks, or comes with numbness or tingling.",
      ],
      ar: [
        "اطلب رعاية طبية فورًا لو ألم الظهر جه معاه فقدان تحكم في البول أو البراز، أو تنميل في منطقة الحوض من تحت، أو ضعف بيزيد بسرعة في الرجلين.",
        "واحجز استشارة لو الألم نازل على رجلك أو دراعك، أو مكمّل أكتر من كام أسبوع، أو معاه تنميل أو وخز.",
      ],
    },
    seo: {
      title: { en: "Spine Surgery & Back Pain Treatment | Dr. Ayman El-Tanany", ar: "جراحة العمود الفقري وعلاج آلام الظهر | د. أيمن الطناني" },
      description: {
        en: "Treatment for back and neck pain, slipped disc and sciatica by consultant orthopedic surgeon Dr. Ayman El-Tanany, with surgery only when truly needed.",
        ar: "علاج آلام الظهر والرقبة والانزلاق الغضروفي وعرق النسا مع استشاري جراحة العظام د. أيمن الطناني، والجراحة فقط عند الحاجة الحقيقية.",
      },
    },
  },
  {
    id: "sports-injuries",
    slug: "sports-injuries",
    icon: "sports",
    title: { en: "Sports Injuries", ar: "إصابات الملاعب" },
    description: {
      en: "Accurate diagnosis and treatment of ligament, meniscus, muscle and tendon injuries, with a safe plan back to sport.",
      ar: "تشخيص وعلاج دقيق لإصابات الأربطة والغضروف الهلالي والعضلات والأوتار، مع خطة آمنة للرجوع للملعب.",
    },
    image: {
      src: "/images/specialties/sports-injuries.webp",
      alt: { en: "A football player holding her injured knee on the pitch", ar: "لاعبة كرة قدم تمسك ركبتها المصابة في الملعب" },
    },
    details: {
      en: [
        "Sports injuries are not only for professional athletes. A twisted knee in a football match, a shoulder strained at the gym or an ankle sprain on a run all deserve the same careful diagnosis — because an injury that is not treated properly can come back, or lead to longer-term joint problems.",
        "Dr. Ayman El-Tanany identifies exactly which structure is injured and how badly, then plans treatment around two goals: healing properly, and returning to your sport or activity at the right time.",
      ],
      ar: [
        "إصابات الملاعب مش للاعبين المحترفين بس. التواء الركبة في ماتش كورة، أو شد في الكتف في الجيم، أو التواء الكاحل وأنت بتجري، كلها محتاجة نفس التشخيص الدقيق؛ لأن الإصابة اللي ماتتعالجش صح ممكن ترجع تاني أو تسبب مشكلة في المفصل على المدى الطويل.",
        "د. أيمن الطناني بيحدد بالظبط إيه الجزء المصاب ودرجة الإصابة، وبعدها بيخطط العلاج على هدفين: إن الإصابة تلم صح، وإنك ترجع لرياضتك أو نشاطك في الوقت المناسب.",
      ],
    },
    benefits: {
      en: [
        "Knee ligament injuries, including the ACL",
        "Meniscus tears",
        "Ankle sprains and instability",
        "Shoulder injuries and dislocations",
        "Muscle strains and tendon injuries",
      ],
      ar: [
        "إصابات أربطة الركبة، ومنها الرباط الصليبي",
        "قطع الغضروف الهلالي",
        "التواء الكاحل وعدم ثباته",
        "إصابات الكتف وخلعه",
        "الشد العضلي وإصابات الأوتار",
      ],
    },
    treatment: {
      en: [
        "Diagnosis relies on a careful examination of stability and movement, supported by MRI when a ligament or meniscus injury is suspected.",
        "Many sports injuries heal with rest, protection and a structured physiotherapy program. Some — such as a complete ligament tear in a person who wants to return to pivoting sports — may need surgery. Either way, return to sport is staged, so the injury is not repeated.",
      ],
      ar: [
        "التشخيص بيعتمد على كشف دقيق لثبات المفصل وحركته، ومعاه رنين لما يكون فيه شك في إصابة رباط أو غضروف هلالي.",
        "إصابات كتير بتلم بالراحة والتثبيت وبرنامج علاج طبيعي منظم. وفيه إصابات، زي القطع الكامل في رباط عند حد عايز يرجع لرياضة فيها لف وتغيير اتجاه، ممكن تحتاج جراحة. وفي الحالتين، الرجوع للرياضة بيكون على مراحل علشان الإصابة ماتتكررش.",
      ],
    },
    additional: {
      en: [
        "See a specialist soon after an injury if you heard a pop, the joint swelled quickly, it feels unstable or gives way, or you cannot bear weight or move it normally.",
      ],
      ar: [
        "اكشف عند متخصص بسرعة بعد الإصابة لو سمعت صوت طقة، أو المفصل ورم بسرعة، أو حاسس إنه مش ثابت أو بيخونك، أو مش قادر تحمّل عليه أو تحركه طبيعي.",
      ],
    },
    seo: {
      title: { en: "Sports Injury Treatment | Dr. Ayman El-Tanany", ar: "علاج إصابات الملاعب | د. أيمن الطناني" },
      description: {
        en: "Diagnosis and treatment of ligament, meniscus, shoulder and ankle sports injuries by Dr. Ayman El-Tanany, consultant orthopedic surgeon in Madinaty and Shibin El Qanater.",
        ar: "تشخيص وعلاج إصابات الملاعب: الرباط الصليبي والغضروف الهلالي والكتف والكاحل، مع د. أيمن الطناني استشاري جراحة العظام في مدينتي وشبين القناطر.",
      },
    },
  },
  {
    id: "musculoskeletal-conditions",
    slug: "musculoskeletal-conditions",
    icon: "bone",
    title: { en: "Musculoskeletal Conditions", ar: "أمراض الجهاز العضلي الهيكلي" },
    description: {
      en: "Diagnosis and treatment of long-standing pain and problems in the bones, muscles, tendons and ligaments.",
      ar: "تشخيص وعلاج الآلام والمشكلات المزمنة في العظام والعضلات والأوتار والأربطة.",
    },
    image: {
      src: "/images/specialties/musculoskeletal-conditions.webp",
      alt: { en: "Kinesiology tape applied across a patient's back and shoulder", ar: "شريط علاجي لاصق على ظهر وكتف مريض" },
    },
    details: {
      en: [
        "Not every orthopedic problem starts with an injury. Arthritis, tendon inflammation, persistent muscle and joint pain and age-related changes can build up slowly until they affect sleep, work and mobility.",
        "These conditions are often managed without surgery. The key is an accurate diagnosis — ruling out other causes — and a practical plan you can follow, reviewed over time as your condition changes.",
      ],
      ar: [
        "مش كل مشكلة في العظام بتبدأ بإصابة. الخشونة، والتهاب الأوتار، وآلام العضلات والمفاصل المستمرة، والتغيرات اللي بتيجي مع السن، ممكن تتراكم بالراحة لحد ما تأثر على نومك وشغلك وحركتك.",
        "الحالات دي في الغالب بتتعالج من غير جراحة. المهم يكون فيه تشخيص دقيق يستبعد الأسباب التانية، وخطة عملية تقدر تمشي عليها، وبتتراجع مع الوقت حسب تطور حالتك.",
      ],
    },
    benefits: {
      en: [
        "Osteoarthritis and joint wear",
        "Tendon inflammation (tendinitis)",
        "Chronic muscle and joint pain",
        "Stiffness and reduced mobility",
        "Posture-related back and neck problems",
      ],
      ar: [
        "الخشونة وتآكل المفاصل",
        "التهاب الأوتار",
        "آلام العضلات والمفاصل المزمنة",
        "التيبّس وقلة الحركة",
        "مشكلات الظهر والرقبة المرتبطة بالقوام",
      ],
    },
    treatment: {
      en: [
        "The consultation focuses on where the pain is, how it behaves and what makes it better or worse, with imaging or lab tests when they will change the plan.",
        "Treatment typically combines medication when appropriate, physiotherapy and exercise, weight and activity advice, and regular follow-up. Surgery is discussed only if a structural problem remains that non-surgical care cannot solve.",
      ],
      ar: [
        "الاستشارة بتركز على مكان الألم، وبيتصرف إزاي، وإيه اللي بيزوده أو بيريحه، ومعاها أشعة أو تحاليل لما تكون هتغيّر في الخطة.",
        "العلاج عادة بيجمع بين الأدوية لما تكون مناسبة، والعلاج الطبيعي والتمارين، ونصايح للوزن والمجهود، ومتابعة منتظمة. والجراحة بتتناقش بس لو فيه مشكلة في التركيب نفسه ماينفعش العلاج غير الجراحي يحلها.",
      ],
    },
    additional: {
      en: [
        "Book a consultation if pain or stiffness lasts more than a few weeks, keeps coming back, wakes you at night, or is making it harder to do things you could do before.",
      ],
      ar: [
        "احجز استشارة لو الألم أو التيبّس مكمّل أكتر من كام أسبوع، أو بيروح ويرجع، أو بيصحّيك بالليل، أو بقى بيصعّب عليك حاجات كنت بتعملها قبل كده.",
      ],
    },
    seo: {
      title: { en: "Musculoskeletal Conditions | Dr. Ayman El-Tanany", ar: "أمراض الجهاز العضلي الهيكلي | د. أيمن الطناني" },
      description: {
        en: "Diagnosis and non-surgical treatment of arthritis, tendinitis and chronic bone, muscle and joint pain with consultant orthopedic surgeon Dr. Ayman El-Tanany.",
        ar: "تشخيص وعلاج الخشونة والتهاب الأوتار وآلام العظام والعضلات والمفاصل المزمنة مع استشاري جراحة العظام د. أيمن الطناني.",
      },
    },
  },
  {
    id: "orthopedic-consultation",
    slug: "orthopedic-consultation",
    icon: "plan",
    title: { en: "Orthopedic Consultation & Treatment Planning", ar: "استشارة العظام وخطة العلاج" },
    description: {
      en: "A thorough consultation to understand your problem, review your imaging and agree on a clear treatment plan.",
      ar: "استشارة وافية تفهم فيها مشكلتك، وتتراجع فيها أشعتك، وتتفق فيها على خطة علاج واضحة.",
    },
    image: {
      src: "/images/specialties/orthopedic-consultation.webp",
      alt: { en: "Notes being written on a clipboard during a consultation", ar: "تدوين الملاحظات أثناء الكشف" },
    },
    details: {
      en: [
        "A good treatment plan starts with a good consultation. Dr. Ayman El-Tanany takes the time to listen to how the problem started, examines you carefully and goes through any X-rays, MRI or CT scans you bring.",
        "You leave understanding your diagnosis, the options available — including whether surgery is needed at all — and the next step. If you have already been advised to have an operation and want to understand your options before deciding, a consultation is a good place to start.",
      ],
      ar: [
        "خطة العلاج الكويسة بتبدأ باستشارة كويسة. د. أيمن الطناني بياخد وقته يسمع منك المشكلة بدأت إزاي، ويكشف عليك بدقة، ويراجع أي أشعة إكس راي أو رنين أو مقطعية جايبها معاك.",
        "وهتخرج وأنت فاهم تشخيصك، والخيارات المتاحة، ومنها هل محتاج جراحة أصلًا ولا لأ، والخطوة الجاية. ولو اتقال لك قبل كده إنك محتاج عملية وعايز تفهم خياراتك قبل ما تقرر، الاستشارة هي البداية الصح.",
      ],
    },
    benefits: {
      en: [
        "New bone, joint or back pain",
        "Injuries that have not healed as expected",
        "Reviewing imaging and earlier reports",
        "Understanding your options before surgery",
        "Follow-up and progress review during recovery",
      ],
      ar: [
        "ألم جديد في العظام أو المفاصل أو الظهر",
        "إصابات ماتحسنتش زي المتوقع",
        "مراجعة الأشعة والتقارير السابقة",
        "فهم خياراتك قبل أي جراحة",
        "المتابعة ومراجعة التحسن أثناء التعافي",
      ],
    },
    treatment: {
      en: [
        "Bring your previous X-rays, MRI or CT images and reports, recent lab results and a list of your current medications.",
        "At the end of the visit you will have a clear plan: further tests if they are needed, a non-surgical treatment program, or a full discussion of surgery — its purpose, preparation and recovery.",
      ],
      ar: [
        "هات معاك الأشعة السابقة (إكس راي أو رنين أو مقطعية) بالصور والتقارير، وآخر تحاليل، وقائمة بالأدوية اللي بتاخدها.",
        "وفي آخر الزيارة هيكون معاك خطة واضحة: فحوصات إضافية لو محتاجها، أو برنامج علاج من غير جراحة، أو مناقشة كاملة للجراحة: الهدف منها، والتحضير ليها، وفترة التعافي.",
      ],
    },
    additional: {
      en: [
        "Book a consultation for bone, joint or back pain that is new, lasting or getting worse — or when you want a clear opinion before deciding on surgery. Consultations are available at both clinics, in Madinaty and in Shibin El Qanater: call 0100 300 6307 or 0122 340 6728.",
      ],
      ar: [
        "احجز استشارة لو عندك ألم في العظام أو المفاصل أو الظهر جديد أو مستمر أو بيزيد، أو لو عايز رأي واضح قبل ما تقرر أي جراحة. والاستشارة متاحة في العيادتين، في مدينتي وفي شبين القناطر: اتصل على 01003006307 أو 01223406728.",
      ],
    },
    seo: {
      title: { en: "Orthopedic Consultation | Dr. Ayman El-Tanany", ar: "استشارة عظام | د. أيمن الطناني" },
      description: {
        en: "Book an orthopedic consultation with Dr. Ayman El-Tanany in Madinaty or Shibin El Qanater: careful examination, imaging review and a clear treatment plan.",
        ar: "احجز استشارة عظام مع د. أيمن الطناني في مدينتي أو شبين القناطر: كشف دقيق، ومراجعة للأشعة، وخطة علاج واضحة.",
      },
    },
  },
];
