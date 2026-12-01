/**
 * Arabic mirror of the Botanical Encyclopedia (Meet The Plants) and the
 * three game products. Keyed by the exact English string so the whole screen
 * can be rendered in Arabic without touching the source data files.
 */

/** Plant display names / parts used. */
export const AR_PLANT_NAMES: Record<string, string> = {
  ginger: 'الزنجبيل',
  peppermint: 'النعناع',
  hyoscyamus: 'الهيوسياموس (البنج)',
  'Ginger (Zingiber officinale)': 'الزنجبيل',
  'Peppermint (Mentha × piperita)': 'النعناع',
  'Hyoscyamus (Henbane) (Hyoscyamus niger)': 'الهيوسياموس (البنج)',
  'Ginger': 'الزنجبيل',
  'Peppermint': 'النعناع',
  'Hyoscyamus': 'الهيوسياموس',
};

export const AR_FAMILIES: Record<string, string> = {
  Zingiberaceae: 'العائلة الزنجبيلية',
  Lamiaceae: 'العائلة الشفوية',
  Solanaceae: 'العائلة الباذنجانية',
};

export const AR_PARTS: Record<string, string> = {
  Rhizome: 'الجذمور',
  Leaves: 'الأوراق',
  'Leaves & Seeds': 'الأوراق والبذور',
};

export const AR_CONSTITUENTS: Record<string, string> = {
  'Gingerols & Shogaols': 'جينجيرولات وشوجاولات',
  Gingerols: 'جينجيرولات',
  Shogaols: 'شوجاولات',
  Menthol: 'منثول',
  Menthone: 'منتون',
  Hyoscyamine: 'هيوسيامين',
  Scopolamine: 'سكوبولامين',
  'Menthol & Menthone': 'منثول ومنتون',
  'Hyoscyamine & Scopolamine': 'هيوسيامين وسكوبولامين',
  'Tropane alkaloids (hyoscyamine, scopolamine)': 'قلويدات التروبان (هيوسامين وسكوبولامين)',
};

/** Plant-level summaries (Safety First Cards). */
export const AR_PLANT_SUMMARY: Record<string, string> = {
  'Widely studied for travel and motion-related nausea, but requires screening for bleeding risk, gallstones, upcoming surgery, and drug interactions.':
    'مُدْرَس على نطاق واسع لدوار السفر والغثيان المرتبط بالحركة، لكنه يتطلب فحص خطر النزيف وحصوات المرارة والجراحة القريبة والتداخلات الدوائية.',
  'Route of administration is critical: inhalation avoids gastric enteric-coated capsule dissolution warnings, yet reflux sensitivity and strict pediatric essential-oil hazards remain major clinical boundaries.':
    'طريقة الاستخدام حرجة: الاستنشاق يتجنب تحذيرات تحلل الكبسولات المغلفة معوياً داخل المعدة، لكن حساسية الارتجاع ومخاطر الزيوت العطرية الشديدة على الأطفال تظل حدوداً إكلينيكية أساسية.',
  'Contains potent tropane alkaloids with a narrow therapeutic margin. NEVER safe as an unsupervised homemade herbal tea or self-care beverage.':
    'يحتوي قلويدات تروبان قوية بهامش علاجي ضيق. لا يُستخدم أبداً كشاي منزلي غير خاضع للإشراف أو كمشروب للرعاية الذاتية.',
};

export const AR_PRODUCT_FORM: Record<string, string> = {
  'Product 02: Ginger Capsules (also paired in Product 01: Hyoscyamus + Ginger Tea)':
    'المنتج 02: كبسولات الزنجبيل (ويُستخدم أيضاً ضمن المنتج 01: شاي الهيوسياموس + الزنجبيل)',
  'Product 03: Peppermint Oil Inhalation (distinguished from oral enteric-coated capsules)':
    'المنتج 03: استنشاق زيت النعناع (ويختلف عن الكبسولات الفموية المغلفة معوياً)',
  'Product 01: Hyoscyamus + Ginger Tea (CRITICAL TOXICITY WARNING)':
    'المنتج 01: شاي الهيوسياموس + الزنجبيل (تحذير سموم جسيم)',
};

/** Product texts. */
export const AR_PRODUCT_FIELDS: Record<string, { shortNameAr: string; routeAr: string; contextAr: string; ruleAr?: string }> = {
  hyoscyamus_ginger_tea: {
    shortNameAr: 'شاي الهيوسياموس + الزنجبيل',
    routeAr: 'منقوع عشبي فموي (تحضير خام عالي الخطورة)',
    contextAr:
      'تركيبة تجمع تأثير قلويدات التروبان المضادة للمسكارين (السكوبولامين والهيوسامين المستهدفين لمسارات الحركة الدهليزية) مع ريزوم الزنجبيل (دعم طرفي مضاد للقيء). ويجب رفضها رفضاً قاطعاً للاستخدام كشاي بدون إشراف.',
    ruleAr:
      'قاعدة سلامة حرجة: الهيوسياموس نيجَر يحتوي قلويدات تروبان قوية (هيوسيامين وسكوبولامين) بتركيز متغيّر في المنقوع الخام؛ ولا يجوز أبداً وصفه كشاي منزلي «غير ضار» أو استخدامه ذاتياً بسبب خطر السمية الشديدة المضادة للكولين.',
  },
  ginger_capsules: {
    shortNameAr: 'كبسولات الزنجبيل',
    routeAr: 'شكل صلب فموي معاير',
    contextAr:
      'كبسولات فموية معايرة تحتوي مسحوق أو مستخلص ريزوم الزنجبيل المجفف، تُستخدم في الغثيان ودوار السفر وتتجنب طعم الشاي العشبي، مع الحاجة لفحص خطر النزيف والحصوات والجراحة والتداخلات الدوائية.',
  },
  peppermint_inhalation: {
    shortNameAr: 'استنشاق زيت النعناع',
    routeAr: 'استنشاق عطري/أنفي (مختلف عن الكبسولات الفموية المغلفة معوياً)',
    contextAr:
      'بخاخ عطري يحتوي أبخرة زيت النعناع العطري (Mentha × piperita). ويُقيَّم منفصلاً عن الكبسولات الفموية المغلفة معوياً لغثيان السفر، مع احتياطات صارمة ضد تعرض وجه الأطفال، والارتجاع وفتق الحجاب الحاجز، وتخرش الأغشية والعين.',
  },
};

/**
 * Fact-level Arabic translations for every clinical bullet that appears inside
 * the Botanical Encyclopedia (plant cards and product cards).
 */
export const AR_CLINICAL_FACTS: Record<string, string> = {
  /* ---- Ginger ---- */
  'Bleeding disorders: may increase bleeding risk': 'اضطرابات النزيف: قد تزيد خطر النزيف',
  'Gallstones: may stimulate bile secretion': 'حصوات المرارة: قد يحفّز إفراز الصفراء',
  'Before surgery: may increase bleeding risk': 'قبل الجراحة: قد يزيد خطر النزيف',
  'Pregnancy & breastfeeding: medicinal doses need medical advice':
    'الحمل والرضاعة: الجرعات العلاجية تحتاج استشارة طبية',
  'Allergy to ginger: avoid use': 'حساسية من الزنجبيل: يُمنع الاستخدام',
  'Heartburn & stomach discomfort': 'حرقة المعدة وانزعاجها',
  Diarrhea: 'إسهال',
  'Mouth & throat irritation': 'تخرّش بالفم والحلق',
  'Allergic reactions: rash, itching, swelling': 'تفاعلات تحسسية: طفح، حكة، تورم',
  'Consult a professional if you have gallstones, bleeding disorder, or diabetes':
    'راجع مختصاً إذا كنت تعاني حصوات مرارة أو اضطراب نزيف أو سكري',
  'Pregnancy: supplements only after medical advice; breastfeeding safety not well established':
    'الحمل: المكملات فقط بعد استشارة طبية؛ وسلامتها في الرضاعة غير مؤكدة',
  'Inform your doctor before surgery / dental procedures — may need to stop':
    'أبلغ طبيبك قبل الجراحة أو إجراءات الأسنان — قد يلزم الإيقاف',
  'Botanical allergies to unrelated families (e.g., peanuts/Fabaceae or pollen) do not automatically contraindicate ginger unless ginger allergy is present.':
    'الحساسية النباتية لعائلات غير مرتبطة (مثل الفول السوداني/البقوليات أو حبوب اللقاح) لا تمنع الزنجبيل تلقائياً إلا عند وجود حساسية للزنجبيل نفسه.',
  'Anticoagulants / antiplatelets (warfarin, aspirin, clopidogrel): ↑ bleeding risk':
    'مضادات التجلط/الصفائح (وارفارين، أسبرين، كلوبيدوجريل): زيادة خطر النزيف',
  'مضادات الالتهاب اللاستيرويدية (ibuprofen, naproxen): additional bleeding risk':
    'مضادات الالتهاب غير الستيرويدية (إيبوبروفين، نابروكسين): خطر نزيف إضافي',
  'Diabetes medicines: ↑ risk of low blood sugar (hypoglycemia)':
    'أدوية السكري: زيادة خطر هبوط السكر',

  /* ---- Peppermint ---- */
  'Hypersensitivity to peppermint or menthol': 'فرط التحسس من النعناع أو المنثول',
  'GERD patients': 'مرضى الارتجاع المريئي (GERD)',
  'Hiatal hernia patients': 'مرضى فتق الحجاب الحاجز',
  'Use with caution with gallstones / biliary disorders': 'يُستخدم بحذر مع حصوات المرارة/اضطرابات القناة الصفراوية',
  'Not recommended for young children (esp. oil preparations)':
    'غير موصى به للأطفال الصغار (خاصة مستحضرات الزيت)',
  'Heartburn & worsening of acid reflux': 'حرقة المعدة وتفاقم الارتجاع الحمضي',
  'Nausea, vomiting & dry mouth': 'غثيان وقيء وجفاف الفم',
  'Allergic reactions: skin rash, contact dermatitis': 'تفاعلات تحسسية: طفح جلدي والتهاب تلامسي',
  'Skin & mucosal irritation': 'تخرّش الجلد والأغشية المخاطية',
  'In infants/young children, concentrated menthol near the face/nose risks reflex apnea, laryngospasm, and respiratory distress.':
    'في الرضع والأطفال الصغار، المنثول المركز قرب الوجه/الأنف يهدد بانقطاع نفس انعكاسي وتشنج حنجري وضيق تنفسي.',
  'Oral peppermint may worsen reflux / heartburn — avoid if GERD':
    'النعناع الفموي قد يفاقم الارتجاع/الحرقة — يُتجنب في مرضى الارتجاع',
  'Pregnancy & breastfeeding: medicinal use not recommended without professional advice':
    'الحمل والرضاعة: الاستخدام العلاجي غير منصوح به دون رأي مختص',
  'Avoid contact with eyes & irritated skin': 'تجنّب ملامسة العينين والجلد المتهيّج',
  'Age restrictions: oral oil not for children < 8 years':
    'قيود العمر: الزيت الفموي غير مخصص للأطفال أقل من 8 سنوات',
  'Inhalation route does not involve swallowing an enteric-coated capsule, so oral capsule gastric-pH interactions do not directly apply to inhalation; however, mucosal irritation and reflux caution still warrant clinical assessment.':
    'الاستنشاق لا يتضمن بلع كبسولة مغلفة معوياً، لذا لا تنطبق تداخلات أس المعدة الخاصة بالكبسولات الفموية على الاستنشاق مباشرة؛ ومع ذلك يظل تخرّش الأغشية والحذر مع الارتجاع مستلزماً للتقييم الإكلينيكي.',
  'Potential interactions with felodipine & cyclosporine': 'تداخلات محتملة مع الفيلوديبين والسيكلوسبورين',
  'Antacids, PPIs & H₂ blockers may cause premature release from enteric-coated capsules':
    'مضادات الحموضة ومثبطات البروتون وحاصرات H₂ قد تسبب تحرراً مبكراً من الكبسولات المغلفة معوياً',

  /* ---- Hyoscyamus ---- */
  'Pregnancy & breastfeeding': 'الحمل والرضاعة',
  'Narrow-angle glaucoma': 'المياه الزرقاء ضيقة الزاوية (الجلوكوما)',
  'Urinary retention / prostatic hypertrophy': 'احتباس البول / تضخم البروستاتا',
  'GI obstruction': 'انسداد الجهاز الهضمي',
  'Myasthenia gravis': 'الوهن العضلي الوبيل',
  'Cardiac arrhythmias & serious cardiovascular disease': 'اضطراب نظم القلب وأمراض القلب الخطيرة',
  'Avoid in children & elderly — ↑ toxicity risk': 'يُتجنب في الأطفال وكبار السن — زيادة خطر السمية',
  'Anticholinergic: dry mouth & thirst': 'مضاد للكولين: جفاف الفم والعطش',
  'Blurred vision, dilated pupils (mydriasis)': 'تشوش الرؤية وتوسع الحدقة',
  Tachycardia: 'تسرع القلب',
  Constipation: 'إمساك',
  'Urinary retention': 'احتباس البول',
  'Dizziness & drowsiness': 'دوار ونعاس',
  'Confusion, agitation, hallucinations in toxicity': 'هذيان واضطراب وهلاوس في حالات السمية',
  'Cardiac disease — tachycardia / arrhythmias risk': 'أمراض القلب — خطر تسرع القلب/اضطراب النظم',
  'GI disorders — delayed gastric emptying': 'اضطرابات الجهاز الهضمي — تأخر تفريغ المعدة',
  'Urinary disorders — retention': 'اضطرابات التبول — احتباس البول',
  'Narrow-angle glaucoma — ↑ intraocular pressure': 'الجلوكوما ضيقة الزاوية — ارتفاع ضغط العين',
  'Neuromuscular disorders, esp. myasthenia gravis': 'اضطرابات عصبية عضلية، خاصة الوهن العضلي',
  'Down syndrome — ↑ anticholinergic sensitivity': 'متلازمة داون — زيادة الحساسية المضادة للكولين',
  'Crude plant material and infusions have unpredictable alkaloid concentrations; scopolamine in clinical practice is used only in standardized, medically supervised pharmaceutical forms—never raw henbane tea.':
    'المواد النباتية الخام والمنقوع لها تركيزات قلويدية غير متوقعة؛ والسكوبولامين يُستخدم إكلينيكياً فقط في أشكال دوائية معايرة وتحت إشراف طبي — وليس في شاي البنج الخام إطلاقاً.',
  'Anticholinergic drugs: ↑ dry mouth, blurred vision, retention':
    'أدوية مضادة للكولين: زيادة جفاف الفم وتشوش الرؤية واحتباس البول',
  'Antihistamines: ↑ anticholinergic side effects': 'مضادات الهيستامين: زيادة الأعراض المضادة للكولين',
  'TCAs: ↑ anticholinergic effects': 'مضادات الاكتئاب ثلاثية الحلقات: زيادة التأثيرات المضادة للكولين',
  'Antipsychotics: ↑ toxicity risk': 'مضادات الذهان: زيادة خطر السمية',
  'Sympathomimetics: theoretically ↑ tachycardia': 'المحاكيات الودية: زيادة نظرية في تسرع القلب',

  /* ---- Combination product (ginger component tags) ---- */
  '[Ginger component] Bleeding disorders: may increase bleeding risk': 'اضطرابات النزيف: قد تزيد خطر النزيف',
  '[Ginger component] Gallstones: may stimulate bile secretion': 'حصوات المرارة: قد يحفّز إفراز الصفراء',
  '[Ginger component] Before surgery: may increase bleeding risk': 'قبل الجراحة: قد يزيد خطر النزيف',
  '[Ginger component] Pregnancy & breastfeeding: medicinal doses need medical advice':
    'الحمل والرضاعة: الجرعات العلاجية تحتاج استشارة طبية',
  '[Ginger component] Allergy to ginger: avoid use': 'حساسية من الزنجبيل: يُمنع الاستخدام',
  '[Ginger component] Heartburn, stomach discomfort, mouth/throat irritation':
    'حرقة وانزعاج بالمعدة وتخرّش بالفم والحلق',
  '[Ginger component] Anticoagulants / antiplatelets (warfarin, aspirin, clopidogrel): ↑ bleeding risk':
    'مضادات التجلط/الصفائح (وارفارين، أسبرين، كلوبيدوجريل): زيادة خطر النزيف',
  '[Ginger component] مضادات الالتهاب اللاستيرويدية (ibuprofen, naproxen): additional bleeding risk':
    'مضادات الالتهاب غير الستيرويدية: خطر نزيف إضافي',
  '[Ginger component] Diabetes medicines: ↑ risk of low blood sugar (hypoglycemia)':
    'أدوية السكري: زيادة خطر هبوط السكر',
  'Herbal tea carries strong taste aversion issues and unstandardized alkaloid dosing—unsafe for self-medication.':
    'الشاي العشبي يحمل مشكلة كراهية الطعم وجرعات قلويدية غير معايرة — غير آمن للاستخدام الذاتي.',
};
