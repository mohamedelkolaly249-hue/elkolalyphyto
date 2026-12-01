export type ConsultationQuestionId =
  | 'q-complaint'
  | 'q-diet'
  | 'q-conditions'
  | 'q-allergies'
  | 'q-meds'
  | 'q-travel-pref'
  | 'q-special'
  | 'q-request';

export interface ConsultationQuestionPrompt {
  id: ConsultationQuestionId;
  shortLabelEn: string;
  shortLabelAr: string;
  questionEn: string;
  questionAr: string;
  category: 'symptoms' | 'history' | 'allergy' | 'medications' | 'special' | 'request' | 'lifestyle';
  isDistractor?: boolean;
}

export interface PatientConsultationReply {
  answerEn: string;
  answerAr: string;
  isRedFlag?: boolean;
}

export interface CaseConsultationScript {
  greetingEn: string;
  greetingAr: string;
  patientBadgeEn: string;
  patientBadgeAr: string;
  criticalQuestions: ConsultationQuestionId[];
  criticalNoteEn: string;
  criticalNoteAr: string;
  replies: Record<ConsultationQuestionId, PatientConsultationReply>;
}

export const PHARMACIST_CONSULTATION_QUESTIONS: ConsultationQuestionPrompt[] = [
  {
    id: 'q-complaint',
    shortLabelEn: 'Symptoms & Trigger',
    shortLabelAr: 'عندك إيه وإمتى؟',
    questionEn: 'What symptoms are you experiencing, when do they happen, and for how long?',
    questionAr: 'عندك إيه بالظبط؟ الأعراض بتجيلك إمتى وبقالها قد إيه؟',
    category: 'symptoms',
  },
  {
    id: 'q-diet',
    shortLabelEn: 'Recent Meals & Caffeine',
    shortLabelAr: 'أكلت إيه / قهوة وشاي؟',
    questionEn: 'What did you eat or drink today—did you have a heavy meal or morning coffee?',
    questionAr: 'فطرت إيه النهاردة؟ شربت قهوة أو أكلت وجبة دسمة قبل التحرك؟',
    category: 'lifestyle',
    isDistractor: true,
  },
  {
    id: 'q-conditions',
    shortLabelEn: 'Chronic Conditions',
    shortLabelAr: 'أمراض مزمنة / ارتجاع',
    questionEn:
      'Do you have any chronic medical conditions (such as GERD/reflux, hiatal hernia, glaucoma, gallstones, or bleeding disorders)?',
    questionAr:
      'عندك أي أمراض مزمنة زي ارتجاع المريء، فتق الحجاب الحاجز، المياه الزرقاء، حصوات المرارة، أو مشاكل سيولة؟',
    category: 'history',
  },
  {
    id: 'q-allergies',
    shortLabelEn: 'Allergies',
    shortLabelAr: 'حساسية أكل / أعشاب',
    questionEn: 'Do you have any allergies to herbs, foods, pollen, or medications?',
    questionAr: 'عندك حساسية من أي أعشاب أو أكل أو حبوب لقاح أو أدوية؟',
    category: 'allergy',
  },
  {
    id: 'q-meds',
    shortLabelEn: 'Current Medications',
    shortLabelAr: 'بتاخد أدوية إيه؟',
    questionEn:
      'Are you currently taking any prescription drugs, OTC painkillers, antacids/PPIs, or supplements?',
    questionAr:
      'بتاخد أي أدوية حالياً—سواء بروشتة أو مسكنات أو مضادات حموضة أو مكملات؟',
    category: 'medications',
  },
  {
    id: 'q-travel-pref',
    shortLabelEn: 'Seating & Packing Time',
    shortLabelAr: 'تفاصيل التذكرة والشنط',
    questionEn: 'Are you traveling alone or with luggage, and did you choose a window or aisle seat?',
    questionAr: 'مسافر لوحدك ولا معاك شنط كتير؟ وحجزت كرسي جنب الشباك ولا في الممر؟',
    category: 'lifestyle',
    isDistractor: true,
  },
  {
    id: 'q-special',
    shortLabelEn: 'Pregnancy / Breastfeeding / Child',
    shortLabelAr: 'حمل / رضاعة / أطفال؟',
    questionEn:
      'Are you pregnant or breastfeeding, or planning to use this product for a child or anyone else?',
    questionAr:
      'هل فيه حمل أو رضاعة؟ أو ناوي تستخدم المنتج لطفل أو لأي حد تاني غيرك؟',
    category: 'special',
  },
  {
    id: 'q-request',
    shortLabelEn: 'Product, Preference & Question',
    shortLabelAr: 'طالب إيه وسؤالك؟',
    questionEn:
      'Which product are you asking for, do you have any taste or route preference, and what is your main question?',
    questionAr:
      'طالب أي منتج بالظبط؟ عندك تفضيل في الطعم أو طريقة الاستخدام، وإيه سؤالك الأساسي؟',
    category: 'request',
  },
];

export const CASE_CONSULTATION_SCRIPTS: Record<string, CaseConsultationScript> = {
  'case-01-cruise': {
    greetingEn:
      'Hello pharmacist! I am a 19-year-old student heading out on a cruise soon and I need something to stop travel sickness.',
    greetingAr:
      'أهلاً يا دكتور! أنا طالب عندي ١٩ سنة وطالع رحلة بحرية قريب ومحتاج حاجة تمنع دوار السفر.',
    patientBadgeEn: '19-year-old male student',
    patientBadgeAr: 'طالب شاب، ١٩ سنة',
    criticalQuestions: ['q-complaint', 'q-meds', 'q-request'],
    criticalNoteEn:
      'Screening his request, lack of medications, and taste aversion separates safe Ginger Capsules from dangerous Hyoscyamus tea.',
    criticalNoteAr:
      'سؤال المريض عن طلبه وتاريخه الدوائي وكرهه لطعم الأعشاب بيكشف خطورة شاي الهيوسياموس وأن كبسولات الزنجبيل أو العلاج الطبي المعتمد أأمن.',
    replies: {
      'q-complaint': {
        answerEn:
          'I get nausea, vomiting, and dizziness on every cruise—it has happened for the last 3 years and is always worst during the first 2 days of a 4-day trip.',
        answerAr:
          'بيجيلي غثيان وقيء ودوخة في كل رحلة بحرية بقالها ٣ سنين، وأسوأ وقت بيكون أول يومين من رحلة مدتها ٤ أيام.',
      },
      'q-diet': {
        answerEn:
          'Just a light sandwich and some water earlier—nothing unusual with my meals today.',
        answerAr: 'سندوتش خفيف ومية بس الصبح—مفيش حاجة غريبة في أكلي.',
      },
      'q-conditions': {
        answerEn:
          'No, I am healthy with no known chronic diseases—no reflux, glaucoma, gallstones, or bleeding problems.',
        answerAr:
          'لأ الحمد لله، معنديش أي أمراض مزمنة معروفة—لا ارتجاع ولا مياه زرقاء ولا حصوات ولا مشاكل سيولة.',
      },
      'q-allergies': {
        answerEn: 'No known allergies to any foods, herbs, or medicines.',
        answerAr: 'معنديش أي حساسية معروفة من أكل أو أعشاب أو أدوية.',
      },
      'q-meds': {
        answerEn:
          'None right now—I am not taking any prescription or over-the-counter medications.',
        answerAr: 'مباخدش أي أدوية حالياً خالص، لا بروشتة ولا من غير روشتة.',
      },
      'q-travel-pref': {
        answerEn:
          'I am traveling with university friends on the main deck—still hoping for actual remedy guidance though!',
        answerAr: 'طالع مع صحابي من الكلية—بس كنت مستني نصيحتك عن الدواء نفسه يا دكتور!',
      },
      'q-special': {
        answerEn:
          'No—it is only for me, and I have no upcoming surgery or special household use for children.',
        answerAr: 'لأ، الاستخدام ليا أنا بس، ومعنديش أي عمليات قريبة ومش لحد تاني.',
      },
      'q-request': {
        answerEn:
          'I really dislike the taste of herbal remedies! Someone suggested Hyoscyamus + Ginger Tea (versus Ginger Capsules), and I want to ask: "Why does my remedy need ginger in it? Is ginger the one that actually prevents the sickness?"',
        answerAr:
          'بصراحة أنا بكره طعم المشروبات والأدوية العشبية! واتعرض عليا شاي الهيوسياموس + الزنجبيل (مقابل كبسولات الزنجبيل)، وبسأل: «ليه التركيبة بتاعتي محتاجة زنجبيل؟ وهل الزنجبيل فعلاً هو اللي بيمنع دوار البحر؟»',
        isRedFlag: true,
      },
    },
  },

  'case-02-flight': {
    greetingEn:
      'Hi pharmacist! I fly fairly often and get awful motion sickness in the air. Can you check if an herbal option is safe for me?',
    greetingAr:
      'أهلاً يا دكتور! بسافر بالطيارة كتير وبيجيلي تعب جامد في الجو، كنت عايزة أعرف لو منتج عشبي ينفعني بأمان؟',
    patientBadgeEn: '31-year-old woman',
    patientBadgeAr: 'سيدة عمرها ٣١ سنة',
    criticalQuestions: ['q-allergies', 'q-special', 'q-meds', 'q-request'],
    criticalNoteEn:
      'Asking about specific allergies (pollen & peanut vs. ginger), pregnancy status, and hidden NSAIDs/anticoagulants is essential before clearing Ginger Capsules.',
    criticalNoteAr:
      'سؤال المريضة عن تفاصيل الحساسية (حبوب اللقاح والفول السوداني vs الزنجبيل) وحالة الحمل والأدوية هو مفتاح القرار الصحيح.',
    replies: {
      'q-complaint': {
        answerEn:
          'I get nausea, dizziness, and cold sweating on every flight—mainly during take-off and turbulence. This has gone on for the past 2 years.',
        answerAr:
          'بيجيلي غثيان ودوخة وعرق بارد في كل رحلة طيران، خصوصاً وقت الإقلاع والمطبات الهوائية، والموضوع ده معايا من سنتين.',
      },
      'q-diet': {
        answerEn: 'I had tea and toast this morning; food does not seem to trigger it—only flying.',
        answerAr: 'شربت شاي وتوست الصبح؛ الأكل مش هو السبب، الطيران بس.',
      },
      'q-conditions': {
        answerEn:
          'No chronic conditions reported—no bleeding disorders, no gallstones, and no acid reflux.',
        answerAr: 'معنديش أمراض مزمنة مسجلة—لا سيولة في الدم ولا حصوات مرارة ولا ارتجاع.',
      },
      'q-allergies': {
        answerEn:
          'Yes! I have allergies to pollen and peanuts, though I have NO known allergy to ginger itself.',
        answerAr:
          'أيوه! عندي حساسية من حبوب اللقاح والفول السوداني، بس معنديش أي حساسية معروفة للزنجبيل نفسه.',
        isRedFlag: true,
      },
      'q-meds': {
        answerEn: 'I am not taking any medications at the moment.',
        answerAr: 'مباخدش أي أدوية حالياً.',
      },
      'q-travel-pref': {
        answerEn: 'Usually an aisle seat near the wing, with one carry-on bag.',
        answerAr: 'غالباً كرسي جنب الممر عند الجناح ومعايا شنطة يد صغيرة.',
      },
      'q-special': {
        answerEn:
          'I am NOT pregnant, not breastfeeding, and this is solely for my own flight travel.',
        answerAr: 'لأ مش حامل ومش برضع، والاستخدام ليا أنا فقط في السفر.',
      },
      'q-request': {
        answerEn:
          'I was looking at Ginger Capsules, and since I have pollen and peanut allergies, I want to ask: "I am allergic to a few things. Will that be a problem?"',
        answerAr:
          'كنت بسأل عن كبسولات الزنجبيل، وبما إن عندي حساسية، بسأل حضرتك: «أنا عندي حساسية من كذا حاجة، هل ده هيعمل لي مشكلة؟»',
      },
    },
  },

  'case-03-reflux': {
    greetingEn:
      'Good afternoon pharmacist. I get nauseous during road trips and already know which peppermint product I want.',
    greetingAr:
      'مساء الخير يا دكتور. بيجيلي غثيان في السفر على الطريق وعارفة أنا عايزة أنهي منتج نعناع.',
    patientBadgeEn: '37-year-old woman',
    patientBadgeAr: 'سيدة عمرها ٣٧ سنة',
    criticalQuestions: ['q-conditions', 'q-meds', 'q-request'],
    criticalNoteEn:
      'Asking about GERD/hiatal hernia and antacids/PPIs uncovers why she is arguing about inhalation vs. enteric-coated capsules!',
    criticalNoteAr:
      'السؤال عن الارتجاع وفتق الحجاب الحاجز وأدوية الحموضة (Antacid + PPI) بيكشف الفارق الدقيق بين الاستنشاق والكبسولات المغلفة معوياً.',
    replies: {
      'q-complaint': {
        answerEn: 'I get recurrent nausea whenever I travel by road in cars or buses.',
        answerAr: 'بيجيلي غثيان متكرر أثناء السفر على الطرق بالسيارة أو الأتوبيس.',
      },
      'q-diet': {
        answerEn: 'I avoid spicy meals before driving, though I still need help with nausea.',
        answerAr: 'بتجنب الأكل الحراق قبل السفر بالعربية، بس لسه بحس بغثيان.',
      },
      'q-conditions': {
        answerEn:
          'Yes, I have GERD (acid reflux) and a previously diagnosed hiatal hernia.',
        answerAr: 'أيوه، عندي ارتجاع مريئي (GERD) وفتق في الحجاب الحاجز مشخص قبل كده.',
        isRedFlag: true,
      },
      'q-allergies': {
        answerEn: 'No known allergy to peppermint or menthol.',
        answerAr: 'معنديش أي حساسية معروفة للنعناع أو المنثول.',
      },
      'q-meds': {
        answerEn:
          'I take an antacid when symptoms occur, and I recently started a Proton Pump Inhibitor (PPI).',
        answerAr:
          'باخد مضاد حموضة عند اللزوم، ولسه بادئة مؤخراً آخد مثبط لمضخة البروتون (PPI).',
        isRedFlag: true,
      },
      'q-travel-pref': {
        answerEn: 'Usually riding in the front seat of the car.',
        answerAr: 'غالباً بركب قدام في العربية.',
      },
      'q-special': {
        answerEn:
          'It is only for me during road travel—not for any child (good clinical reminder to verify pregnancy status before dispensing anything systemic!).',
        answerAr: 'للاستخدام الشخصي في السفر بالسيارة، ومش لأي طفل.',
      },
      'q-request': {
        answerEn:
          'I want the Peppermint Oil Inhaler—and frankly, I believe the warnings about reflux and antacids should not matter because I intend to inhale the oil and will NOT swallow an enteric-coated capsule!',
        answerAr:
          'عايزة جهاز استنشاق زيت النعناع—وبصراحة: «تحذيرات الارتجاع ومضادات الحموضة مش المفروض تفرق معايا لأني هستنشق الزيت ومش هبلع كبسولة مغلفة معوياً!»',
        isRedFlag: true,
      },
    },
  },

  'case-04-breastfeeding': {
    greetingEn:
      'Hello pharmacist! I am preparing for a trip and hoping to pick up a natural peppermint inhaler for travel nausea.',
    greetingAr:
      'أهلاً يا دكتور! أنا مسافرة قريب وكنت عايزة آخد حاجة طبيعية بالنعناع لغثيان السفر.',
    patientBadgeEn: '30-year-old woman',
    patientBadgeAr: 'سيدة عمرها ٣٠ سنة',
    criticalQuestions: ['q-special', 'q-request', 'q-allergies'],
    criticalNoteEn:
      'CRITICAL SCREENING: Only by asking about breastfeeding and child exposure do you discover she has an 11-month-old infant and plans to put peppermint oil near the baby’s face!',
    criticalNoteAr:
      'سؤال إنقاذ حياة: لو مسألتش عن الرضاعة والأطفال، مكنتش هتعرف إنها بترضع طفل عمره ١١ شهر وناوية تحط زيت النعناع قرب وشه!',
    replies: {
      'q-complaint': {
        answerEn: 'I feel nauseous during travel and want a pleasant natural remedy.',
        answerAr: 'بحس بغثيان أثناء السفر وكنت بدور على حاجة طبيعية ومريحة.',
      },
      'q-diet': {
        answerEn: 'Just normal light home meals—nothing unusual.',
        answerAr: 'أكل بيت عادي خفيف—مفيش حاجة مختلفة.',
      },
      'q-conditions': {
        answerEn: 'No chronic diseases—no GERD, gallstones, glaucoma, or bleeding disorders.',
        answerAr: 'معنديش أمراض مزمنة—لا ارتجاع ولا حصوات ولا مياه زرقاء ولا سيولة.',
      },
      'q-allergies': {
        answerEn: 'No known allergies to peppermint or anything else.',
        answerAr: 'معنديش أي حساسية معروفة للنعناع أو لأي حاجة تانية.',
      },
      'q-meds': {
        answerEn: 'No current medications listed.',
        answerAr: 'مباخدش أي أدوية حالياً.',
      },
      'q-travel-pref': {
        answerEn: 'Packing a large family bag for a daytime trip.',
        answerAr: 'بجهز شنطة سفر عائلية كبيرة لرحلة بالنهار.',
      },
      'q-special': {
        answerEn:
          'ALERT! I am currently breastfeeding my 11-month-old baby—AND I also plan to apply a small amount of Peppermint oil near my 11-month-old child’s face just for its aroma!',
        answerAr:
          'تنبيه هام! أنا حالياً برضع طفلي اللي عمره ١١ شهر—وكمان كنت ناوية أحط نقطة صغيرة من زيت النعناع قرب وش ابني (عمره ١١ شهر) علشان الريحة بس!',
        isRedFlag: true,
      },
      'q-request': {
        answerEn:
          'I want the Peppermint Oil Inhaler (plus oil near my baby’s face). Is it safe for me while breastfeeding, can I put it near my baby for the smell, and doesn’t "natural" mean there are no adverse effects?',
        answerAr:
          'عايزة جهاز استنشاق زيت النعناع (ومعاه نقطة قرب وش ابني). بسألك: «هل الزيت آمن ليا وأنا برضع؟ وهل ينفع أستخدمه جنب ابني لو علشان الريحة بس؟ ومش معناه إنه طبيعي إنه ملهوش أضرار؟»',
        isRedFlag: true,
      },
    },
  },
};
