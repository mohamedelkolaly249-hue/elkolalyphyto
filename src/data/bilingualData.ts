export type CaseTheme = 'cruise' | 'flight' | 'reflux' | 'breastfeeding';

export interface BilingualCaseTranslation {
  caseTheme: CaseTheme;
  audioEn: string;
  audioAr: string;
  titleAr: string;
  ageSexAr: string;
  complaintAr: string;
  triggerAr: string;
  durationAr: string;
  conditionsAr: string;
  allergiesAr: string;
  preferenceAr?: string;
  medicationsAr: string[];
  additionalPlanAr?: string;
  proposedProductAr: string;
  quoteLabelAr: string;
  patientQuoteAr: string;
  verdictSummaryAr: string;
  safetyWarningAr: string;
}

export const SUPERVISION_INFO = {
  headingAr: 'تحت إشراف',
  headingEn: 'Under the Supervision of',
  departmentAr: 'قسم العقاقير — كلية الصيدلة — جامعة المنصورة الأهلية',
  departmentEn: 'Department of Pharmacognosy & Phytotherapy • Faculty of Pharmacy, Mansoura National University',
  cardDisclaimerAr: 'كارت تعليمي — لا يغني عن استشارة الطبيب',
  cardDisclaimerEn: 'Educational card — not a substitute for medical advice.',
  supervisors: [
    { nameAr: 'أ.م.د. أحمد السعيد', roleHint: 'Associate Professor Supervision' },
    { nameAr: 'د. عبدالله هيكل', roleHint: 'Faculty Supervisor' },
    { nameAr: 'ص. منة القناوي', roleHint: 'Pharmacist (ص = صيدلي)' },
  ],
};

export const ARABIC_CASE_DATA: Record<string, BilingualCaseTranslation> = {
  'case-01-cruise': {
    caseTheme: 'cruise',
    audioEn: 'assets/audio/case-01-en.mp3',
    audioAr: 'assets/audio/case-01-ar.mp3',
    titleAr: 'الحالة ٠١ — لغز الرحلة البحرية',
    ageSexAr: 'طالب شاب سليم، عمره ١٩ عاماً',
    complaintAr: 'غثيان وقيء ودوخة',
    triggerAr: 'في كل رحلة بحرية، وتشتد الأعراض في أول يومين من رحلة مدتها ٤ أيام',
    durationAr: 'آخر ٣ سنوات',
    conditionsAr: 'لا توجد أمراض مزمنة معروفة',
    allergiesAr: 'لا توجد حساسية معروفة',
    preferenceAr: 'يكره طعم المشروبات والأدوية العشبية',
    medicationsAr: ['لا يتناول أي أدوية حالياً'],
    proposedProductAr: 'التركيبة المقترحة: شاي الهيوسياموس + الزنجبيل (مقابل كبسولات الزنجبيل)',
    quoteLabelAr: 'يسأل الصيدلي:',
    patientQuoteAr:
      '«ليه التركيبة بتاعتي محتاجة زنجبيل؟ وهل الزنجبيل فعلاً هو اللي بيمنع دوار البحر؟»',
    verdictSummaryAr:
      'يُرفض تماماً استخدام شاي الهيوسياموس دون إشراف طبي لسمية قلويدات التروبان (الهيوسيامين والسكوبولامين). يُوضح للمريض أن الزنجبيل يخفف الغثيان والقيء بينما تستهدف مضادات الكولين القياسية مسار دوار البحر، وأن كبسولات الزنجبيل المعايرة (بدون طعم أعشاب) أو بدائل دوار البحر الطبية المعتمدة هي الخيار الأكثر أماناً.',
    safetyWarningAr:
      'تحذير أمان: يحتوي نبات الهيوسياموس (البنج الأسود) على قلويدات تروبان شديدة السمية، ولا يجوز أبداً تقديمه كشاي عشبي منزلي آمن أو للاستخدام الذاتي.',
  },
  'case-02-flight': {
    caseTheme: 'flight',
    audioEn: 'assets/audio/case-02-en.mp3',
    audioAr: 'assets/audio/case-02-ar.mp3',
    titleAr: 'الحالة ٠٢ — لغز رحلة الطيران',
    ageSexAr: 'سيدة غير حامل، عمرها ٣١ عاماً',
    complaintAr: 'غثيان ودوخة وعرق بارد',
    triggerAr: 'في كل رحلة طيران، خصوصاً أثناء الإقلاع والمطبات الهوائية',
    durationAr: 'منذ سنتين',
    conditionsAr: 'غير حامل؛ لا توجد أمراض نزيف أو حصوات مرارة مسجلة',
    allergiesAr: 'حساسية من حبوب اللقاح والفول السوداني (لا توجد حساسية معروفة للزنجبيل)',
    medicationsAr: ['لا تتناول أي أدوية حالياً'],
    proposedProductAr: 'المنتج المرشح: كبسولات الزنجبيل',
    quoteLabelAr: 'تسأل الصيدلي:',
    patientQuoteAr: '«أنا عندي حساسية من كذا حاجة، هل ده هيعمل لي مشكلة؟»',
    verdictSummaryAr:
      'حساسية حبوب اللقاح والفول السوداني لا تُعدّ مانعاً تلقائياً لاستخدام الزنجبيل طالما لا توجد حساسية معروفة للزنجبيل نفسه. يمكن استخدام كبسولات الزنجبيل بحذر بعد التأكد من خلو التاريخ المرضي من اضطرابات النزيف أو حصوات المرارة أو المسكنات غير المعلنة، وفحص مكونات الكبسولة وخلوها من آثار الفول السوداني.',
    safetyWarningAr:
      'تنبيه: راقب أي علامات تحسس (طفح جلدي، حكة، تورم) وأوقف الاستخدام فوراً عند ظهورها.',
  },
  'case-03-reflux': {
    caseTheme: 'reflux',
    audioEn: 'assets/audio/case-03-en.mp3',
    audioAr: 'assets/audio/case-03-ar.mp3',
    titleAr: 'الحالة ٠٣ — لغز الارتجاع المريئي',
    ageSexAr: 'سيدة عمرها ٣٧ عاماً',
    complaintAr: 'غثيان أثناء السفر بالسيارة',
    triggerAr: 'السفر على الطرق',
    durationAr: 'غثيان متكرر أثناء السفر',
    conditionsAr: 'ارتجاع مريئي (GERD) وفتق بالحجاب الحاجز مشخص سابقاً',
    allergiesAr: 'لا توجد حساسية معروفة للنعناع',
    medicationsAr: ['مضاد حموضة عند اللزوم', 'بدأت مؤخراً مثبط لمضخة البروتون (PPI)'],
    proposedProductAr: 'المنتج المطلوب: جهاز استنشاق زيت النعناع',
    quoteLabelAr: 'تجادل المريضة قائلة:',
    patientQuoteAr:
      '«تحذيرات الارتجاع ومضادات الحموضة مش المفروض تفرق معايا لأني هستنشق الزيت ومش هبلع كبسولة مغلفة معوياً!»',
    verdictSummaryAr:
      'تمييز إكلينيكي دقيق: المريضة محقة في أن تداخل مضادات الحموضة ومثبطات البروتون (التحرر المبكر في المعدة) يخص الكبسولات الفموية المغلفة معوياً وليس الاستنشاق، لكن وجود الارتجاع المريئي وفتق الحجاب الحاجز يظل مدرجاً ضمن محاذير النعناع ويستلزم توخي الحذر من تهيج الأغشية المخاطية أو تفاقم الحموضة.',
    safetyWarningAr:
      'لا تخلط بين تحذيرات الكبسولات الفموية المغلفة معوياً وبين الاستنشاق الأنفي، ولا تهمل تاريخ الارتجاع وفتق الحجاب الحاجز.',
  },
  'case-04-breastfeeding': {
    caseTheme: 'breastfeeding',
    audioEn: 'assets/audio/case-04-en.mp3',
    audioAr: 'assets/audio/case-04-ar.mp3',
    titleAr: 'الحالة ٠٤ — لغز الرضاعة والطفل الرضيع',
    ageSexAr: 'أم مُرضعة، عمرها ٣٠ عاماً',
    complaintAr: 'غثيان أثناء السفر',
    triggerAr: 'أثناء السفر',
    durationAr: 'غير محدد',
    conditionsAr: 'تُرضع طفلاً رضيعاً عمره ١١ شهراً',
    allergiesAr: 'لا توجد حساسية معروفة',
    medicationsAr: ['لا توجد أدوية مسجلة'],
    additionalPlanAr:
      'تخطط أيضاً لوضع كمية صغيرة من زيت النعناع قرب وجه طفلها (عمره ١١ شهراً) من أجل الرائحة فقط',
    proposedProductAr: 'الطلب: استنشاق زيت النعناع للأم + دهان زيت قرب وجه الرضيع',
    quoteLabelAr: 'تسأل الصيدلي:',
    patientQuoteAr:
      '«هل الزيت آمن ليا وأنا برضع؟ وهل ينفع أستخدمه جنب ابني لو علشان الريحة بس؟»',
    verdictSummaryAr:
      'قرار حاسم بفصل الحالتين: يُمنع تماماً وضع زيت النعناع على وجه الطفل الرضيع (١١ شهراً) أو قرب أنفه لخطورة تهيج الأغشية المخاطية ومضاعفات التنفس الحادة لدى الصغار. أما للأم المرضعة، فلا يُنصح بالاستخدام العلاجي دون استشارة طبية، وتظل الوسائل غير الدوائية الأكثر أماناً.',
    safetyWarningAr:
      'إنذار أطفال عاجل: «طبيعي» لا يعني «آمن»! لا تضع زيت النعناع قرب وجه الرضع والأطفال صغار السن أبداً.',
  },
};
