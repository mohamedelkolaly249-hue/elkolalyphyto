/**
 * Arabic translations of the Round 01 "why not the other products" verdict
 * lines, keyed by the exact English string.
 */
export const AR_WHY_NOT: Record<string, string> = {
  'Unsafe for unsupervised consumption: Hyoscyamus niger contains potent tropane alkaloids with anticholinergic toxicity risk, and a tea violates his taste aversion.':
    'غير آمن للاستخدام بدون إشراف: نبات الهيوسياموس يحتوي قلويدات تروبان قوية بخطر سمية مضادات الكولين، كما أن الشاي يخالف نفوره من الطعم.',
  'Double danger: unsupervised Hyoscyamus tropane alkaloid toxicity PLUS ginger-warfarin/aspirin bleeding risk.':
    'خطر مزدوج: سمية قلويدات التروبان في الهيوسياموس بدون إشراف + خطر النزيف من تداخل الزنجبيل مع الوارفارين/الأسبرين.',
  'Unsafe unsupervised tropane-alkaloid infusion; additionally Hyoscyamus delays gastric emptying.':
    'منقوع قلويدات تروبان غير آمن بدون إشراف؛ كما أن الهيوسياموس يؤخر إخلاء المعدة.',
  'Hazardous due to unsupervised Hyoscyamus toxicity AND ginger pre-surgery/NSAID bleeding risk.':
    'خطير بسبب سمية الهيوسياموس بدون إشراف + خطر نزيف الزنجبيل قبل الجراحة ومع مضادات الالتهاب.',
  'Severely dangerous: Hyoscyamus causes mydriasis/↑ IOP (narrow-angle glaucoma), urinary retention (prostatic hypertrophy), and increased elderly toxicity.':
    'خطير جداً: الهيوسياموس يسبب توسع الحدقة وارتفاع ضغط العين (الجلوكوما ضيقة الزاوية) واحتباس البول (تضخم البروستاتا) وزيادة السمية في المسنين.',
  'Unsafe unsupervised tropane-alkaloid infusion plus ginger hypoglycemia risk and Hyoscyamus dizziness masking hypoglycemic symptoms.':
    'منقوع قلويدات تروبان غير آمن بدون إشراف، إضافة إلى خطر نقص سكر الدم مع الزنجبيل، وإخفاء دوار الهيوسياموس لأعراض نقص السكر.',
  'Safest choice here: tasteless capsule form, well-aligned with nausea support, and zero ginger contraindications or drug interactions in this healthy patient.':
    'الخيار الأكثر أماناً هنا: شكل كبسولة بلا طعم، متوافق مع دعم الغثيان، ولا موانع أو تداخلات للزنجبيل في هذا المريض السليم.',
  'Contraindicated caution: Ginger interacts with anticoagulants and antiplatelets (warfarin, aspirin), increasing bleeding risk.':
    'يتطلب حذراً: الزنجبيل يتداخل مع مضادات التجلط ومضادات الصفائح (الوارفارين، الأسبرين) ويزيد خطر النزيف.',
  'Most appropriate product here (no bleeding/gallstone/medication conflicts), while monitoring for mild heartburn.':
    'المنتج الأنسب هنا (لا تعارض نزيف أو حصوات مرارة أو أدوية) مع مراقبة حرقة معدة خفيفة.',
  'Inappropriate: Ginger increases bleeding risk before surgical/dental procedures and has additive bleeding risk with ibuprofen.':
    'غير مناسب: الزنجبيل يزيد خطر النزيف قبل الجراحة أو إجراءات الأسنان، ويضاعف النزيف مع الإيبوبروفين.',
  'Safest option: avoids anticholinergic crisis and avoids peppermint reflux worsening; check mild stomach comfort.':
    'الأكثر أماناً: يتجنب أزمة مضادات الكولين وتفاقم الارتجاع بالنعناع؛ مع مراقبة راحة المعدة.',
  'Requires caution: Ginger Safety Card warns of ↑ risk of low blood sugar with diabetes medicines.':
    'يتطلب حذراً: كارت سلامة الزنجبيل يحذر من زيادة خطر انخفاض سكر الدم مع أدوية السكري.',
  'Peppermint oil vapors can trigger mucosal irritation in a patient sensitive to strong menthol aromas.':
    'أبخرة زيت النعناع قد تهيّج الأغشية المخاطية في مريض حساس لروائح المنثول القوية.',
  'Safest selection: Mentha × piperita aromatic inhalation avoids ginger bleeding interactions and has no GERD/hiatal hernia contraindications in this adult.':
    'الاختيار الأكثر أماناً: استنشاق النعناع العطري يتجنب تداخلات نزيف الزنجبيل ولا موانع للارتجاع أو فتق الحجاب الحاجز في هذا البالغ.',
  'Peppermint Safety Card explicitly flags GERD and hiatal hernia patients under Contraindications (heartburn/reflux risk).':
    'كارت سلامة النعناع يذكر صراحة مرضى الارتجاع وفتق الحجاب الحاجز تحت الموانع (خطر الحرقة والارتجاع).',
  'Safest choice: avoids surgical/NSAID bleeding risk while respecting her clean GI and allergy profile.':
    'الاختيار الأكثر أماناً: يتجنب خطر النزيف الجراحي ومع مضادات الالتهاب مع سلامة ملفها الهضمي والحساسية.',
  'Flagged against his GERD history under Peppermint Contraindications.':
    'ممنوع عليه بسبب تاريخ الارتجاع ضمن موانع النعناع.',
  'Safest selection: non-systemic aromatic nausea support without glycemic or anticholinergic hazards.':
    'الاختيار الأكثر أماناً: دعم عطري غير جهازي للغثيان بلا مخاطر سكرية أو مضادات كولين.',
};

/** Arabic verdict when available, else the English original. */
export const arabicWhyNotOr = (text?: string): string => (text ? AR_WHY_NOT[text] ?? text : '');
