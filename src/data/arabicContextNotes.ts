/**
 * Arabic translations of the English "Educational Context" notes attached to
 * the Rounds 1–4 + Boss question bank (questionsData → educationalContextNote).
 * Keyed by the exact English string so the English data file stays untouched.
 */
export const AR_EDU_CONTEXT: Record<string, string> = {
  'Encapsulated solid oral dosage forms mask unpleasant rhizome taste while avoiding unpredictable alkaloid extraction from crude infusions.':
    'أشكال الجرعة الفموية الصلبة المغلفة تُخفي طعم الريزوم الكريه وتتجنب الاستخلاص غير المتوقع للقلويدات من المنقوعات الخام.',
  'Hypoglycemia symptoms (dizziness, sweating, nausea) closely overlap with motion sickness, making glycemic stability critical during travel.':
    'أعراض نقص سكر الدم (دوار، تعرّق، غثيان) تتشابه بشدة مع دوار الحركة، لذا يكون استقرار سكر الدم حاسماً أثناء السفر.',
  'Preclinical/limited human data suggest concentrated oral peppermint oil may inhibit CYP3A4 metabolism of felodipine and cyclosporine; transient nasal inhalation involves minimal systemic absorption compared to high oral doses, yet transplant patients warrant maximal caution.':
    'بيانات ما قبل السريرية والمحدودة على البشر تشير إلى أن زيت النعناع الفموي المركّز قد يثبط أيض الفيلوديبين والسيكلوسبورين عبر CYP3A4؛ والاستنشاق الأنفي العابر ينتج عنه امتصاص جهازي ضئيل مقارنة بالجرعات الفموية العالية، ومع ذلك يحتاج مرضى الزراعة أقصى درجات الحذر.',
  'Original Grand Finale Synthesis Case created for the competition by combining multiple clinical rules from the three Safety First Cards.':
    'حالة تجميع ختامية أصلية صُممت للمسابقة بدمج عدة قواعد إكلينيكية من كروت السلامة الثلاثة.',
};

/** Convenience helper: Arabic note when available, else the English original. */
export const arabicContextOr = (text?: string): string | undefined =>
  text ? AR_EDU_CONTEXT[text] ?? text : text;
