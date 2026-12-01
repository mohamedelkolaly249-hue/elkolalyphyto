/**
 * Arabic translations of the "Safety First Cards" source-note labels that are
 * attached to every scenario / detective file / boss case.
 */
export const AR_SOURCE_NOTES: Record<string, string> = {
  'Safety First Cards: Ginger & Hyoscyamus profiles':
    'كروت السلامة: ملفّا الزنجبيل والهيوسياموس',
  'Safety First Cards: Ginger Drug–Herbal Interactions & Peppermint Profile':
    'كروت السلامة: تداخلات الزنجبيل الدوائية-العشبية وملف النعناع',
  'Safety First Cards: Peppermint Contraindications & Ginger Side Effects':
    'كروت السلامة: موانع النعناع وأعراض الزنجبيل الجانبية',
  'Safety First Cards: Ginger Before-Surgery & NSAID Interaction Rules':
    'كروت السلامة: قواعد الزنجبيل قبل الجراحة وتداخل مضادات الالتهاب',
  'Safety First Cards: Hyoscyamus & Peppermint Contraindications':
    'كروت السلامة: موانع الهيوسياموس والنعناع',
  'Safety First Cards: Ginger Precautions & Diabetes Medication Interaction':
    'كروت السلامة: احتياطات الزنجبيل والتداخل مع أدوية السكري',
  'Safety First Card — Ginger (Contraindications & Precautions)':
    'كارت السلامة — الزنجبيل (الموانع والاحتياطات)',
  'Safety First Card — Peppermint (Contraindications & Precautions)':
    'كارت السلامة — النعناع (الموانع والاحتياطات)',
  'Safety First Card — Peppermint (Contraindications & Side Effects)':
    'كارت السلامة — النعناع (الموانع والأعراض الجانبية)',
  'Safety First Card — Hyoscyamus (Contraindications & Precautions)':
    'كارت السلامة — الهيوسياموس (الموانع والاحتياطات)',
  'Safety First Card — Hyoscyamus (Key Constituents & Side Effects)':
    'كارت السلامة — الهيوسياموس (المكونات الأساسية والأعراض الجانبية)',
  'Safety First Card — Ginger (Side Effects)':
    'كارت السلامة — الزنجبيل (الأعراض الجانبية)',
  'Safety First Card — Peppermint (Side Effects & Precautions)':
    'كارت السلامة — النعناع (الأعراض الجانبية والاحتياطات)',
  'Safety First Card — Hyoscyamus (Precautions)':
    'كارت السلامة — الهيوسياموس (الاحتياطات)',
  'Safety First Card — Ginger Drug–Herbal Interactions':
    'كارت السلامة — تداخلات الزنجبيل الدوائية-العشبية',
  'Safety First Card — Ginger Precautions & Drug–Herbal Interactions':
    'كارت السلامة — احتياطات الزنجبيل وتداخلاته الدوائية-العشبية',
  'Safety First Card — Peppermint Drug–Herbal Interactions':
    'كارت السلامة — تداخلات النعناع الدوائية-العشبية',
  'Safety First Card — Hyoscyamus Drug–Herbal Interactions':
    'كارت السلامة — تداخلات الهيوسياموس الدوائية-العشبية',
  'All contraindications, side effects, precautions, and interactions come directly from the Ginger, Peppermint, and Hyoscyamus Safety First Cards.':
    'كل الموانع والأعراض الجانبية والاحتياطات والتداخلات مستخرجة مباشرة من كروت السلامة للزنجبيل والنعناع والهيوسياموس.',
};

/** Arabic source note when available, else the English original. */
export const arabicSourceNoteOr = (text?: string): string | undefined =>
  text ? AR_SOURCE_NOTES[text] ?? text : text;
