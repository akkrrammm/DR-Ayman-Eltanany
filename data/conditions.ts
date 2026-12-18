import type { Localized } from "@/lib/types";
import type { CareItem, CareItemSeed } from "@/lib/content";

export type ConditionItem = CareItem;

export const conditionsIntro = {
  eyebrow: { en: "Conditions We Treat", ar: "حالات نعالجها" } satisfies Localized,
  title: { en: "What Is Causing Your Pain?", ar: "إيه سبب الألم اللي عندك؟" } satisfies Localized,
  description: {
    en: "Learn the common symptoms, how each condition is diagnosed, the treatment options and when it is time to see an orthopedic specialist.",
    ar: "اعرف الأعراض الشائعة، وإزاي كل حالة بتتشخص، وخيارات العلاج، وإمتى لازم تكشف عند استشاري عظام.",
  } satisfies Localized,
};

/** The pop-up shows: details → "Common Symptoms" (benefits) → treatment → "When to See a Specialist" (additional). */
export const conditionSeeds: CareItemSeed[] = [
  {
    id: "knee-pain",
    slug: "knee-pain",
    icon: "knee",
    title: { en: "Knee Pain & Knee Osteoarthritis", ar: "ألم الركبة وخشونة الركبة" },
    description: {
      en: "From cartilage wear to injuries, knee pain has many causes — and finding the right one decides the right treatment.",
      ar: "من خشونة الغضروف للإصابات، ألم الركبة أسبابه كتير، ومعرفة السبب الصح هي اللي بتحدد العلاج الصح.",
    },
    image: {
      src: "/images/conditions/knee-pain.webp",
      alt: { en: "Hands holding a painful knee", ar: "يدان تمسكان ركبة تؤلم صاحبها" },
    },
    details: {
      en: [
        "The knee is one of the most heavily loaded joints in the body. Pain can come from gradual wear of the cartilage (osteoarthritis, often called knee roughness), a meniscus or ligament injury, inflammation, or strain of the tendons around the kneecap.",
        "Osteoarthritis is more common with age, extra body weight and previous knee injuries, while sudden pain after a twist or fall points more towards an injury inside the joint.",
      ],
      ar: [
        "الركبة من أكتر المفاصل اللي بتشيل حمل في الجسم. والألم ممكن يكون من تآكل الغضروف بالتدريج (الخشونة)، أو إصابة في الغضروف الهلالي أو الأربطة، أو التهاب، أو شد في الأوتار اللي حوالين صابونة الركبة.",
        "الخشونة بتزيد مع السن وزيادة الوزن والإصابات القديمة في الركبة، أما الألم المفاجئ بعد التواء أو وقعة فغالبًا بيشير لإصابة جوه المفصل.",
      ],
    },
    benefits: {
      en: [
        "Pain when walking, climbing stairs or standing up",
        "Stiffness, especially in the morning or after sitting",
        "Swelling around the knee",
        "A grinding or crackling feeling when moving",
        "Locking, catching or the knee giving way",
      ],
      ar: [
        "ألم مع المشي أو طلوع السلم أو القيام من القعدة",
        "تيبّس، خصوصًا الصبح أو بعد القعدة الطويلة",
        "تورم حوالين الركبة",
        "إحساس بطقطقة أو احتكاك مع الحركة",
        "الركبة بتقفل أو بتخونك",
      ],
    },
    treatment: {
      en: [
        "Diagnosis starts with an examination of the knee's movement, stability and tender points, usually with an X-ray, and an MRI when a meniscus or ligament injury is suspected.",
        "Most knee pain improves with weight management, strengthening exercises and physiotherapy, medication and activity changes. When damage inside the knee keeps causing pain or instability despite this, surgical options are discussed according to the cause.",
      ],
      ar: [
        "التشخيص بيبدأ بكشف على حركة الركبة وثباتها وأماكن الألم، وغالبًا معاه إكس راي، ورنين لو فيه شك في إصابة غضروف هلالي أو رباط.",
        "أغلب حالات ألم الركبة بتتحسن بالتحكم في الوزن، وتمارين التقوية والعلاج الطبيعي، والأدوية، وتعديل المجهود. ولو فيه تلف جوه الركبة مكمّل يسبب ألم أو عدم ثبات رغم كده، بتتناقش الخيارات الجراحية حسب السبب.",
      ],
    },
    additional: {
      en: [
        "See an orthopedic specialist if the knee swells, locks or gives way, if you cannot put weight on it, or if pain lasts more than a few weeks or stops you from walking, climbing stairs or sleeping. Pain after a twist or fall should be seen sooner.",
      ],
      ar: [
        "اكشف عند استشاري عظام لو الركبة بتورم أو بتقفل أو بتخونك، أو مش قادر تحمّل عليها، أو الألم مكمّل أكتر من كام أسبوع أو بيمنعك من المشي أو طلوع السلم أو النوم. والألم بعد التواء أو وقعة لازم يتشاف أسرع.",
      ],
    },
    seo: {
      title: { en: "Knee Pain & Osteoarthritis Treatment | Dr. Ayman El-Tanany", ar: "علاج ألم الركبة وخشونة الركبة | د. أيمن الطناني" },
      description: {
        en: "Causes, symptoms and treatment of knee pain and knee osteoarthritis, with consultant orthopedic surgeon Dr. Ayman El-Tanany in Madinaty and Shibin El Qanater.",
        ar: "أسباب وأعراض وعلاج ألم الركبة وخشونة الركبة مع استشاري جراحة العظام د. أيمن الطناني في مدينتي وشبين القناطر.",
      },
    },
  },
  {
    id: "lower-back-pain",
    slug: "lower-back-pain",
    icon: "spine",
    title: { en: "Lower Back Pain", ar: "ألم أسفل الظهر" },
    description: {
      en: "One of the most common reasons for an orthopedic visit — usually treatable without surgery once the cause is clear.",
      ar: "من أكتر أسباب الكشف عند دكتور العظام، وغالبًا بيتعالج من غير جراحة لما السبب يكون واضح.",
    },
    image: {
      src: "/images/conditions/lower-back-pain.webp",
      alt: { en: "A man holding his lower back in pain", ar: "رجل يمسك أسفل ظهره من الألم" },
    },
    details: {
      en: [
        "Lower back pain can follow lifting, a sudden movement or long hours of sitting, or build up gradually from posture, muscle weakness and wear in the spine. Most episodes are caused by strained muscles and ligaments and settle within weeks.",
        "Sometimes the pain is linked to a disc problem, narrowing around the nerves or another condition of the spine — which is why pain that lasts, returns often or spreads down the leg deserves a specialist assessment.",
      ],
      ar: [
        "ألم أسفل الظهر ممكن ييجي بعد شيل حاجة تقيلة أو حركة مفاجئة أو قعدة طويلة، أو يتراكم بالتدريج من القوام الغلط وضعف العضلات والتآكل في الفقرات. وأغلب النوبات بتكون من شد في العضلات والأربطة وبتهدى خلال أسابيع.",
        "وأحيانًا الألم بيكون مرتبط بمشكلة في الغضروف، أو ضيق حوالين الأعصاب، أو حالة تانية في العمود الفقري؛ علشان كده الألم اللي بيستمر أو بيتكرر كتير أو بينزل على الرجل محتاج تقييم من متخصص.",
      ],
    },
    benefits: {
      en: [
        "Aching or stiffness in the lower back",
        "Pain that worsens with sitting, bending or lifting",
        "Muscle spasm and difficulty standing straight",
        "Pain spreading to the buttock or leg",
        "Pain that wakes you at night",
      ],
      ar: [
        "وجع أو تيبّس في أسفل الظهر",
        "ألم بيزيد مع القعدة أو الانحناء أو الشيل",
        "تقلص في العضلات وصعوبة إنك تقف مفرود",
        "ألم بيمتد للمقعدة أو الرجل",
        "ألم بيصحّيك من النوم",
      ],
    },
    treatment: {
      en: [
        "The examination looks at movement, posture and the nerves supplying the legs. Imaging is not always needed at first; X-ray or MRI is requested when symptoms persist, spread down the leg or suggest a nerve problem.",
        "Treatment focuses on staying active, short-term pain relief, physiotherapy to strengthen the back and core, and posture and lifting advice. Surgery is only considered for specific causes, such as nerve compression that does not improve.",
      ],
      ar: [
        "الكشف بيركز على الحركة والقوام والأعصاب اللي بتغذي الرجلين. والأشعة مش دايمًا مطلوبة في الأول؛ الإكس راي أو الرنين بيتطلب لما الأعراض تستمر، أو تنزل على الرجل، أو تشير لمشكلة في عصب.",
        "العلاج بيركز على إنك تفضل متحرك، ومسكنات لفترة قصيرة، وعلاج طبيعي لتقوية عضلات الظهر والبطن، ونصايح للقعدة الصح وطريقة الشيل. والجراحة بتتطرح بس لأسباب محددة، زي ضغط على عصب مابيتحسنش.",
      ],
    },
    additional: {
      en: [
        "Seek urgent care if back pain comes with loss of bladder or bowel control, numbness around the groin, weakness in the legs, fever, or follows a significant fall or accident.",
        "Book a consultation if pain lasts more than four to six weeks, keeps returning, spreads below the knee or limits your work and sleep.",
      ],
      ar: [
        "اطلب رعاية طبية فورًا لو ألم الظهر جه معاه فقدان تحكم في البول أو البراز، أو تنميل في منطقة الحوض من تحت، أو ضعف في الرجلين، أو سخونية، أو لو حصل بعد وقعة أو حادثة قوية.",
        "واحجز استشارة لو الألم مكمّل أكتر من ٤ لـ ٦ أسابيع، أو بيتكرر، أو نازل لتحت الركبة، أو بيأثر على شغلك ونومك.",
      ],
    },
    seo: {
      title: { en: "Lower Back Pain Treatment | Dr. Ayman El-Tanany", ar: "علاج ألم أسفل الظهر | د. أيمن الطناني" },
      description: {
        en: "Causes, warning signs and treatment of lower back pain with consultant orthopedic surgeon Dr. Ayman El-Tanany. Clinics in Madinaty and Shibin El Qanater.",
        ar: "أسباب ألم أسفل الظهر وعلامات الخطر وطرق العلاج مع استشاري جراحة العظام د. أيمن الطناني. عيادات في مدينتي وشبين القناطر.",
      },
    },
  },
  {
    id: "disc-herniation-sciatica",
    slug: "disc-herniation-sciatica",
    icon: "spine",
    title: { en: "Slipped Disc & Sciatica", ar: "الانزلاق الغضروفي وعرق النسا" },
    description: {
      en: "When a disc presses on a nerve, pain can travel down the leg or arm. Most cases improve without surgery.",
      ar: "لما الغضروف يضغط على عصب، الألم ممكن ينزل على الرجل أو الدراع. وأغلب الحالات بتتحسن من غير جراحة.",
    },
    image: {
      src: "/images/conditions/disc-herniation-sciatica.webp",
      alt: { en: "MRI images of the spine", ar: "صور رنين مغناطيسي للعمود الفقري" },
    },
    details: {
      en: [
        "The discs between the vertebrae act as cushions. With wear or strain, the soft centre of a disc can bulge or herniate — commonly called a slipped disc — and press on a nearby nerve.",
        "In the lower back this causes sciatica: pain, numbness or tingling running from the buttock down the leg. In the neck, a similar problem can send symptoms down the arm. Many herniated discs shrink and settle with time and the right treatment.",
      ],
      ar: [
        "الغضاريف اللي بين الفقرات شغلها زي المخدات اللي بتمتص الصدمات. ومع التآكل أو المجهود، الجزء الطري اللي في نص الغضروف ممكن يبرز أو ينزلق، وده اللي بنسميه الغضروف أو الانزلاق الغضروفي، ويضغط على عصب قريب.",
        "في أسفل الظهر ده بيسبب عرق النسا: ألم أو تنميل أو وخز من المقعدة نازل على الرجل. وفي الرقبة، نفس المشكلة ممكن تنزّل الأعراض على الدراع. وغضاريف كتير بتصغر وبتهدى مع الوقت والعلاج الصحيح.",
      ],
    },
    benefits: {
      en: [
        "Pain spreading from the back down the leg, or from the neck down the arm",
        "Numbness, tingling or pins and needles",
        "Pain that worsens with sitting, coughing or sneezing",
        "Weakness in the leg, foot or hand",
      ],
      ar: [
        "ألم ممتد من الظهر للرجل، أو من الرقبة للدراع",
        "تنميل أو وخز أو إحساس زي الشكشكة",
        "ألم بيزيد مع القعدة أو الكحة أو العطس",
        "ضعف في الرجل أو القدم أو الإيد",
      ],
    },
    treatment: {
      en: [
        "A neurological examination checks strength, reflexes and sensation, and an MRI confirms the level and size of the disc problem when it will guide treatment.",
        "Initial treatment includes pain relief, nerve-calming medication when appropriate, physiotherapy and a gradual return to activity. Surgery is considered when there is progressive weakness, loss of bladder or bowel control, or severe pain that does not improve with proper non-surgical care.",
      ],
      ar: [
        "الكشف العصبي بيقيس القوة وردود الأفعال والإحساس، والرنين بيأكد مكان الغضروف وحجمه لما يكون هيفرق في العلاج.",
        "العلاج في الأول بيشمل مسكنات، وأدوية مهدئة للأعصاب لو مناسبة، وعلاج طبيعي، ورجوع تدريجي للحركة. والجراحة بتتطرح لو فيه ضعف بيزيد، أو فقدان تحكم في البول أو البراز، أو ألم شديد مابيتحسنش مع العلاج غير الجراحي الصحيح.",
      ],
    },
    additional: {
      en: [
        "Seek urgent care for loss of bladder or bowel control, numbness around the groin, or weakness that is getting worse quickly.",
        "Book a consultation if leg or arm pain lasts more than a few weeks, or comes with numbness or weakness.",
      ],
      ar: [
        "اطلب رعاية فورية لو فيه فقدان تحكم في البول أو البراز، أو تنميل في منطقة الحوض من تحت، أو ضعف بيزيد بسرعة.",
        "واحجز استشارة لو ألم الرجل أو الدراع مكمّل أكتر من كام أسبوع، أو جه معاه تنميل أو ضعف.",
      ],
    },
    seo: {
      title: { en: "Slipped Disc & Sciatica Treatment | Dr. Ayman El-Tanany", ar: "علاج الانزلاق الغضروفي وعرق النسا | د. أيمن الطناني" },
      description: {
        en: "Symptoms, diagnosis and treatment of herniated disc and sciatica — most improve without surgery. Dr. Ayman El-Tanany, consultant orthopedic surgeon.",
        ar: "أعراض وتشخيص وعلاج الانزلاق الغضروفي وعرق النسا، وأغلب الحالات بتتحسن من غير جراحة. د. أيمن الطناني، استشاري جراحة العظام.",
      },
    },
  },
  {
    id: "neck-pain",
    slug: "neck-pain",
    icon: "neck",
    title: { en: "Neck Pain", ar: "ألم الرقبة" },
    description: {
      en: "Neck pain and stiffness from posture, strain or the spine itself — and when it needs a specialist's attention.",
      ar: "ألم الرقبة وتيبّسها بسبب القوام أو المجهود أو العمود الفقري نفسه، وإمتى يحتاج متخصص.",
    },
    image: {
      src: "/images/conditions/neck-pain.webp",
      alt: { en: "A man holding the back of his neck in pain", ar: "رجل يمسك رقبته من الألم" },
    },
    details: {
      en: [
        "Long hours looking down at phones and screens, poor sleeping positions and stress all strain the muscles of the neck. Wear in the cervical spine and disc problems can also cause neck pain, sometimes with symptoms spreading to the shoulder and arm.",
        "Most neck pain improves with simple measures, but pain with arm symptoms, pain after an injury or pain that keeps coming back should be properly examined.",
      ],
      ar: [
        "الساعات الطويلة وأنت باصص لتحت على الموبايل والشاشات، ونومة الرقبة الغلط، والضغط العصبي، كلها بتشد عضلات الرقبة. وكمان التآكل في فقرات الرقبة ومشكلات الغضروف ممكن تسبب ألم، وأحيانًا الأعراض بتمتد للكتف والدراع.",
        "أغلب حالات ألم الرقبة بتتحسن بإجراءات بسيطة، لكن الألم اللي معاه أعراض في الدراع، أو اللي بعد إصابة، أو اللي بيرجع كتير، لازم يتكشف عليه كويس.",
      ],
    },
    benefits: {
      en: [
        "Neck stiffness and reduced movement",
        "Pain spreading to the shoulder blade or arm",
        "Numbness or tingling in the arm or hand",
        "Headaches starting from the back of the neck",
      ],
      ar: [
        "تيبّس الرقبة وصعوبة تحريكها",
        "ألم ممتد للوح الكتف أو الدراع",
        "تنميل أو وخز في الدراع أو الإيد",
        "صداع بيبدأ من ورا الرقبة",
      ],
    },
    treatment: {
      en: [
        "The doctor examines neck movement, posture and the nerves supplying the arms, with X-ray or MRI when symptoms suggest a disc or nerve problem.",
        "Treatment usually includes posture and workstation advice, physiotherapy and stretching, and medication for a short period. More specialized or surgical options are reserved for nerve compression that does not improve.",
      ],
      ar: [
        "الدكتور بيكشف على حركة الرقبة والقوام والأعصاب اللي بتغذي الدراعات، ومعاه إكس راي أو رنين لو الأعراض بتشير لمشكلة في غضروف أو عصب.",
        "العلاج غالبًا بيشمل نصايح للقوام وطريقة القعدة على المكتب، وعلاج طبيعي وتمارين إطالة، وأدوية لفترة قصيرة. والخيارات المتخصصة أو الجراحية بتكون بس لضغط على عصب مابيتحسنش.",
      ],
    },
    additional: {
      en: [
        "See a doctor promptly if neck pain follows an accident or fall, or comes with arm weakness, problems with balance or walking, or fever.",
        "Book a consultation if pain spreads into the arm, causes numbness, or lasts more than a few weeks.",
      ],
      ar: [
        "اكشف بسرعة لو ألم الرقبة جه بعد حادثة أو وقعة، أو معاه ضعف في الدراع، أو مشكلة في التوازن أو المشي، أو سخونية.",
        "واحجز استشارة لو الألم نازل على الدراع، أو عامل تنميل، أو مكمّل أكتر من كام أسبوع.",
      ],
    },
    seo: {
      title: { en: "Neck Pain Treatment | Dr. Ayman El-Tanany", ar: "علاج ألم الرقبة | د. أيمن الطناني" },
      description: {
        en: "Causes and treatment of neck pain and stiffness, including pain spreading to the arm, with Dr. Ayman El-Tanany, consultant orthopedic surgeon.",
        ar: "أسباب وعلاج ألم الرقبة وتيبّسها والألم الممتد للدراع مع د. أيمن الطناني، استشاري جراحة العظام.",
      },
    },
  },
  {
    id: "shoulder-pain",
    slug: "shoulder-pain",
    icon: "shoulder",
    title: { en: "Shoulder Pain", ar: "ألم الكتف" },
    description: {
      en: "Pain or stiffness when raising the arm, from tendon problems, injury or a frozen shoulder.",
      ar: "ألم أو تيبّس لما ترفع دراعك، بسبب مشكلة في الأوتار، أو إصابة، أو تجمد الكتف.",
    },
    image: {
      src: "/images/conditions/shoulder-pain.webp",
      alt: { en: "A man holding his painful shoulder", ar: "رجل يمسك كتفه من الألم" },
    },
    details: {
      en: [
        "The shoulder has the widest range of movement of any joint, which also makes it prone to problems. Common causes of pain include irritation or tears of the rotator cuff tendons, impingement, frozen shoulder, dislocation and arthritis.",
        "Shoulder pain is often felt on the outer side of the upper arm and at night, and can make simple tasks — reaching a shelf, dressing, sleeping on that side — difficult.",
      ],
      ar: [
        "الكتف أكتر مفصل في الجسم بيتحرك في اتجاهات كتير، وده نفسه بيخليه معرض للمشكلات. ومن أشهر أسباب الألم: التهاب أو قطع في أوتار الكتف، والانحشار، وتجمد الكتف، والخلع، والخشونة.",
        "ألم الكتف غالبًا بيتحس في الجنب الخارجي من الدراع وبالليل، وممكن يصعّب حاجات بسيطة زي إنك تطول رف، أو تلبس هدومك، أو تنام على الجنب ده.",
      ],
    },
    benefits: {
      en: [
        "Pain when lifting the arm or reaching overhead",
        "Night pain, especially lying on the affected side",
        "Stiffness and loss of movement",
        "Weakness when lifting",
        "A feeling that the shoulder slips or is unstable",
      ],
      ar: [
        "ألم لما ترفع دراعك أو تطول حاجة فوق",
        "ألم بالليل، خصوصًا لما تنام على نفس الجنب",
        "تيبّس وقلة في الحركة",
        "ضعف وأنت بتشيل حاجة",
        "إحساس إن الكتف بيفلت أو مش ثابت",
      ],
    },
    treatment: {
      en: [
        "The examination tests the shoulder's movement, strength and stability, with X-ray, ultrasound or MRI to look at the bones and tendons when needed.",
        "Treatment often starts with targeted physiotherapy, medication and activity changes. Surgery is discussed for problems such as significant tendon tears, repeated dislocations or pain that does not respond to treatment.",
      ],
      ar: [
        "الكشف بيختبر حركة الكتف وقوته وثباته، ومعاه إكس راي أو سونار أو رنين لما يكون محتاج نشوف العظام والأوتار.",
        "العلاج غالبًا بيبدأ بعلاج طبيعي موجّه، وأدوية، وتعديل في المجهود. والجراحة بتتناقش في مشكلات زي القطع الكبير في الأوتار، أو الخلع المتكرر، أو الألم اللي مابيستجيبش للعلاج.",
      ],
    },
    additional: {
      en: [
        "See a specialist promptly after a fall or injury that leaves you unable to lift the arm, or if the shoulder looks deformed.",
        "Book a consultation if shoulder pain lasts more than a few weeks, disturbs your sleep or keeps limiting your movement.",
      ],
      ar: [
        "اكشف بسرعة بعد وقعة أو إصابة خلتك مش قادر ترفع دراعك، أو لو شكل الكتف متغير.",
        "واحجز استشارة لو ألم الكتف مكمّل أكتر من كام أسبوع، أو بيقلقك من النوم، أو مكمّل يقلل حركتك.",
      ],
    },
    seo: {
      title: { en: "Shoulder Pain Treatment | Dr. Ayman El-Tanany", ar: "علاج ألم الكتف | د. أيمن الطناني" },
      description: {
        en: "Causes and treatment of shoulder pain, frozen shoulder, tendon problems and dislocation with consultant orthopedic surgeon Dr. Ayman El-Tanany.",
        ar: "أسباب وعلاج ألم الكتف وتجمد الكتف ومشكلات الأوتار والخلع مع استشاري جراحة العظام د. أيمن الطناني.",
      },
    },
  },
  {
    id: "hip-pain",
    slug: "hip-pain",
    icon: "hip",
    title: { en: "Hip Pain", ar: "ألم الحوض ومفصل الفخذ" },
    description: {
      en: "Pain in the groin, hip or thigh that affects walking, sitting and sleep — and the many conditions that can cause it.",
      ar: "ألم في الحوض أو أعلى الفخذ أو الأُربية بيأثر على المشي والقعدة والنوم، وأسبابه الكتير.",
    },
    image: {
      src: "/images/conditions/hip-pain.webp",
      alt: { en: "Anatomical model of the pelvis and hip joints", ar: "نموذج تشريحي لعظام الحوض ومفصل الفخذ" },
    },
    details: {
      en: [
        "True hip-joint pain is usually felt in the groin or front of the thigh. Pain on the outer side of the hip often comes from the tendons and soft tissues, while pain in the buttock may actually start in the lower back.",
        "Common causes include hip osteoarthritis, tendon and bursa inflammation and, in some patients, problems with the blood supply to the head of the thigh bone. Because the causes are so varied, an accurate diagnosis matters before any treatment.",
      ],
      ar: [
        "ألم مفصل الحوض الحقيقي غالبًا بيتحس في الأُربية أو قدام الفخذ. أما الألم في الجنب الخارجي من الحوض فكتير بيكون من الأوتار والأنسجة الرخوة، والألم في المقعدة ممكن يكون أصله من أسفل الظهر.",
        "ومن الأسباب الشائعة: خشونة مفصل الحوض، والتهاب الأوتار والأكياس الزلالية، وعند بعض المرضى مشكلة في الدم الواصل لرأس عظمة الفخذ. وعلشان الأسباب متنوعة جدًا، التشخيص الدقيق مهم قبل أي علاج.",
      ],
    },
    benefits: {
      en: [
        "Groin or thigh pain when walking",
        "Stiffness and difficulty putting on shoes and socks",
        "Pain on the outer side of the hip when lying on it",
        "Limping or reduced walking distance",
      ],
      ar: [
        "ألم في الأُربية أو الفخذ مع المشي",
        "تيبّس وصعوبة في لبس الشراب والجزمة",
        "ألم في الجنب الخارجي للحوض لما تنام عليه",
        "عرج أو إن مسافة المشي بقت أقل",
      ],
    },
    treatment: {
      en: [
        "Diagnosis includes an examination of hip movement and gait and an X-ray of the pelvis, with MRI when an early or soft-tissue problem is suspected.",
        "Treatment can include physiotherapy and strengthening, weight management, walking aids for a period, and medication. When the joint is badly damaged and pain seriously limits daily life, surgical options are discussed in detail.",
      ],
      ar: [
        "التشخيص بيشمل كشف على حركة الحوض وطريقة المشي، وإكس راي على الحوض، ورنين لو فيه شك في مشكلة مبكرة أو في الأنسجة الرخوة.",
        "العلاج ممكن يشمل علاج طبيعي وتقوية، والتحكم في الوزن، ومساعد للمشي لفترة، وأدوية. ولما المفصل يكون متأثر بشدة والألم معطّل حياتك اليومية، بتتناقش الخيارات الجراحية بالتفصيل.",
      ],
    },
    additional: {
      en: [
        "After a fall, especially in older adults, hip pain with inability to stand or walk needs urgent medical assessment.",
        "Book a consultation if hip pain lasts more than a few weeks, causes a limp, or makes walking, sitting or sleeping difficult.",
      ],
      ar: [
        "بعد أي وقعة، خصوصًا عند كبار السن، ألم الحوض مع عدم القدرة على الوقوف أو المشي محتاج تقييم طبي عاجل.",
        "واحجز استشارة لو ألم الحوض مكمّل أكتر من كام أسبوع، أو عامل لك عرج، أو مصعّب عليك المشي أو القعدة أو النوم.",
      ],
    },
    seo: {
      title: { en: "Hip Pain Treatment | Dr. Ayman El-Tanany", ar: "علاج ألم الحوض ومفصل الفخذ | د. أيمن الطناني" },
      description: {
        en: "Causes and treatment of hip pain and hip osteoarthritis with Dr. Ayman El-Tanany, consultant orthopedic surgeon in Madinaty and Shibin El Qanater.",
        ar: "أسباب وعلاج ألم الحوض وخشونة مفصل الفخذ مع د. أيمن الطناني، استشاري جراحة العظام في مدينتي وشبين القناطر.",
      },
    },
  },
  {
    id: "arthritis-joint-pain",
    slug: "arthritis-joint-pain",
    icon: "joint",
    title: { en: "Arthritis & Joint Pain", ar: "الخشونة وآلام المفاصل" },
    description: {
      en: "Painful, stiff or swollen joints from wear or inflammation, managed with a long-term plan that protects movement.",
      ar: "مفاصل بتوجع أو متيبسة أو وارمة بسبب التآكل أو الالتهاب، وبتتعالج بخطة طويلة المدى بتحافظ على الحركة.",
    },
    image: {
      src: "/images/conditions/arthritis-joint-pain.webp",
      alt: { en: "Anatomical model of the knee joint", ar: "نموذج تشريحي لمفصل الركبة" },
    },
    details: {
      en: [
        "Arthritis is a broad term for conditions that affect the joints. The most common is osteoarthritis — gradual wear of the cartilage that covers the ends of the bones — which mostly affects the knees, hips, hands and spine. Inflammatory types of arthritis behave differently and may need joint care alongside other specialists.",
        "Arthritis cannot always be reversed, but the right plan can reduce pain, keep you moving and slow its impact on your life.",
      ],
      ar: [
        "التهاب المفاصل اسم عام لحالات كتير بتصيب المفاصل. وأشهرها الخشونة، وهي تآكل تدريجي في الغضروف اللي بيغطي أطراف العظام، وغالبًا بتصيب الركبة والحوض والإيدين والعمود الفقري. أما أنواع الالتهاب الروماتيزمي فطبيعتها مختلفة، وممكن تحتاج متابعة مع تخصصات تانية جنب علاج المفاصل.",
        "الخشونة مش دايمًا ينفع ترجع زي الأول، لكن الخطة الصح ممكن تقلل الألم، وتخليك متحرك، وتقلل تأثيرها على حياتك.",
      ],
    },
    benefits: {
      en: [
        "Joint pain that worsens with activity",
        "Morning stiffness",
        "Swelling or warmth around a joint",
        "Reduced range of movement",
        "Pain in several joints at once",
      ],
      ar: [
        "ألم في المفصل بيزيد مع الحركة والمجهود",
        "تيبّس الصبح",
        "تورم أو سخونية حوالين المفصل",
        "قلة في مدى حركة المفصل",
        "ألم في كذا مفصل في نفس الوقت",
      ],
    },
    treatment: {
      en: [
        "Assessment combines examination, X-rays and, when inflammation is suspected, blood tests to tell the different types of arthritis apart.",
        "Management usually includes exercise and physiotherapy, weight control, medication and practical changes to daily activities, reviewed regularly. Surgery is considered when a joint is severely damaged and pain or disability persists despite good non-surgical care.",
      ],
      ar: [
        "التقييم بيجمع بين الكشف والأشعة، وتحاليل دم لو فيه شك في التهاب، علشان نفرّق بين أنواع التهاب المفاصل.",
        "العلاج غالبًا بيشمل تمارين وعلاج طبيعي، والتحكم في الوزن، وأدوية، وتغييرات عملية في المجهود اليومي، مع مراجعة منتظمة. والجراحة بتتطرح لما يكون المفصل متأثر بشدة والألم أو الإعاقة مستمرين رغم العلاج غير الجراحي الصح.",
      ],
    },
    additional: {
      en: [
        "See a doctor promptly if a joint becomes suddenly hot, red and swollen, especially with fever.",
        "Book a consultation if joint pain or stiffness lasts more than a few weeks, affects several joints, or is limiting your work and daily life.",
      ],
      ar: [
        "اكشف بسرعة لو مفصل سخن واحمر وورم فجأة، خصوصًا لو معاه سخونية.",
        "واحجز استشارة لو ألم المفاصل أو تيبّسها مكمّل أكتر من كام أسبوع، أو في كذا مفصل، أو بيأثر على شغلك وحياتك اليومية.",
      ],
    },
    seo: {
      title: { en: "Arthritis & Joint Pain Treatment | Dr. Ayman El-Tanany", ar: "علاج الخشونة وآلام المفاصل | د. أيمن الطناني" },
      description: {
        en: "Diagnosis and long-term management of osteoarthritis and joint pain with consultant orthopedic surgeon Dr. Ayman El-Tanany in Madinaty and Shibin El Qanater.",
        ar: "تشخيص وعلاج الخشونة وآلام المفاصل على المدى الطويل مع استشاري جراحة العظام د. أيمن الطناني في مدينتي وشبين القناطر.",
      },
    },
  },
  {
    id: "ligament-meniscus-injuries",
    slug: "ligament-meniscus-injuries",
    icon: "sports",
    title: { en: "Ligament & Meniscus Injuries", ar: "إصابات الأربطة والغضروف الهلالي" },
    description: {
      en: "Twisting knee injuries such as ACL and meniscus tears — common in sport, and important to diagnose early.",
      ar: "إصابات التواء الركبة زي قطع الرباط الصليبي والغضروف الهلالي، منتشرة في الرياضة ومهم تتشخص بدري.",
    },
    image: {
      src: "/images/conditions/ligament-meniscus-injuries.webp",
      alt: { en: "A football player receiving care for a knee injury on the pitch", ar: "لاعب كرة قدم يتلقى الإسعاف لإصابة في الركبة داخل الملعب" },
    },
    details: {
      en: [
        "The ligaments hold the knee stable, and the two menisci act as shock absorbers between the bones. A sudden twist, a change of direction or a direct blow — in football, other sports or everyday life — can tear either of them.",
        "Some tears heal or settle with rehabilitation, while others leave the knee unstable or cause it to lock. An early, accurate diagnosis helps protect the knee's cartilage in the long term.",
      ],
      ar: [
        "الأربطة هي اللي بتثبّت الركبة، والغضروفين الهلاليين شغلهم امتصاص الصدمات بين العظم. ولفة مفاجئة، أو تغيير اتجاه، أو خبطة مباشرة، في الكورة أو أي رياضة أو حتى في الحياة العادية، ممكن تقطع أي واحد فيهم.",
        "فيه قطوع بتلم أو بتهدى مع التأهيل، وفيه قطوع بتخلي الركبة مش ثابتة أو بتخليها تقفل. والتشخيص الدقيق بدري بيساعد يحمي غضروف الركبة على المدى الطويل.",
      ],
    },
    benefits: {
      en: [
        "A pop at the time of injury",
        "Rapid swelling of the knee",
        "The knee giving way, especially when turning",
        "Locking or catching",
        "Pain along the joint line",
      ],
      ar: [
        "صوت طقة وقت الإصابة",
        "ورم سريع في الركبة",
        "الركبة بتخونك، خصوصًا وأنت بتلف",
        "الركبة بتقفل أو بتعلّق",
        "ألم على خط المفصل",
      ],
    },
    treatment: {
      en: [
        "Specific examination tests assess each ligament and the menisci, and an MRI confirms the type and extent of the tear.",
        "Treatment depends on the injury, your age and your activity level. Many injuries are treated with rest, bracing and structured physiotherapy. Surgery may be recommended for tears that cause instability or locking, particularly in people returning to sport — and rehabilitation is planned in stages either way.",
      ],
      ar: [
        "فيه اختبارات محددة في الكشف بتقيّم كل رباط والغضروف الهلالي، والرنين بيأكد نوع القطع ومداه.",
        "العلاج بيعتمد على نوع الإصابة وسنك ومستوى نشاطك. إصابات كتير بتتعالج بالراحة والدعامة وبرنامج علاج طبيعي منظم. والجراحة ممكن تكون الاختيار في القطوع اللي بتسبب عدم ثبات أو قفلة، خصوصًا عند اللي راجع للرياضة، والتأهيل بيتخطط على مراحل في الحالتين.",
      ],
    },
    additional: {
      en: [
        "See a specialist within days of a twisting injury if the knee swelled quickly, feels unstable, locks, or you cannot straighten it fully or walk normally.",
      ],
      ar: [
        "اكشف عند متخصص خلال أيام من إصابة الالتواء لو الركبة ورمت بسرعة، أو حاسس إنها مش ثابتة، أو بتقفل، أو مش قادر تفردها للآخر أو تمشي طبيعي.",
      ],
    },
    seo: {
      title: { en: "ACL, Ligament & Meniscus Injuries | Dr. Ayman El-Tanany", ar: "قطع الرباط الصليبي والغضروف الهلالي | د. أيمن الطناني" },
      description: {
        en: "Symptoms, diagnosis and treatment of ACL, knee ligament and meniscus tears with consultant orthopedic surgeon Dr. Ayman El-Tanany.",
        ar: "أعراض وتشخيص وعلاج قطع الرباط الصليبي وأربطة الركبة والغضروف الهلالي مع استشاري جراحة العظام د. أيمن الطناني.",
      },
    },
  },
];
