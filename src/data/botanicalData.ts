import { HerbalProduct, PlantId, PlantProfile, ProductId } from '../types/game';

export const PLANTS_DATA: Record<PlantId, PlantProfile> = {
  ginger: {
    id: 'ginger',
    commonName: 'GINGER',
    scientificName: 'Zingiber officinale',
    family: 'Zingiberaceae',
    partUsed: 'Rhizome',
    keyConstituents: ['Gingerols', 'Shogaols'],
    productFormUsed: 'Product 02: Ginger Capsules (also paired in Product 01: Hyoscyamus + Ginger Tea)',
    productId: 'ginger_capsules',
    botanicalImage: 'assets/plants/ginger-plate.jpg',
    safetyLevel: 'caution_moderate',
    safetySummary:
      'Widely studied for travel and motion-related nausea, but requires screening for bleeding risk, gallstones, upcoming surgery, and drug interactions.',
    contraindications: [
      { text: 'Bleeding disorders: may increase bleeding risk', sourceTag: 'source', highlight: true },
      { text: 'Gallstones: may stimulate bile secretion', sourceTag: 'source' },
      { text: 'Before surgery: may increase bleeding risk', sourceTag: 'source', highlight: true },
      { text: 'Pregnancy & breastfeeding: medicinal doses need medical advice', sourceTag: 'source' },
      { text: 'Allergy to ginger: avoid use', sourceTag: 'source' },
    ],
    sideEffects: [
      { text: 'Heartburn & stomach discomfort', sourceTag: 'source' },
      { text: 'Diarrhea', sourceTag: 'source' },
      { text: 'Mouth & throat irritation', sourceTag: 'source' },
      { text: 'Allergic reactions: rash, itching, swelling', sourceTag: 'source' },
    ],
    precautions: [
      { text: 'Consult a professional if you have gallstones, bleeding disorder, or diabetes', sourceTag: 'source' },
      {
        text: 'Pregnancy: supplements only after medical advice; breastfeeding safety not well established',
        sourceTag: 'source',
      },
      { text: 'Inform your doctor before surgery / dental procedures — may need to stop', sourceTag: 'source' },
      {
        text: 'Botanical allergies to unrelated families (e.g., peanuts/Fabaceae or pollen) do not automatically contraindicate ginger unless ginger allergy is present.',
        sourceTag: 'educational',
      },
    ],
    interactions: [
      {
        text: 'Anticoagulants / antiplatelets (warfarin, aspirin, clopidogrel): ↑ bleeding risk',
        sourceTag: 'source',
        highlight: true,
      },
      { text: 'NSAIDs (ibuprofen, naproxen): additional bleeding risk', sourceTag: 'source', highlight: true },
      { text: 'Diabetes medicines: ↑ risk of low blood sugar (hypoglycemia)', sourceTag: 'source' },
    ],
  },
  peppermint: {
    id: 'peppermint',
    commonName: 'PEPPERMINT',
    scientificName: 'Mentha × piperita',
    family: 'Lamiaceae',
    partUsed: 'Leaves',
    keyConstituents: ['Menthol', 'Menthone'],
    productFormUsed: 'Product 03: Peppermint Oil Inhalation (distinguished from oral enteric-coated capsules)',
    productId: 'peppermint_inhalation',
    botanicalImage: 'assets/plants/peppermint-plate.jpg',
    safetyLevel: 'caution_route_specific',
    safetySummary:
      'Route of administration is critical: inhalation avoids gastric enteric-coated capsule dissolution warnings, yet reflux sensitivity and strict pediatric essential-oil hazards remain major clinical boundaries.',
    contraindications: [
      { text: 'Hypersensitivity to peppermint or menthol', sourceTag: 'source' },
      { text: 'GERD patients', sourceTag: 'source', highlight: true },
      { text: 'Hiatal hernia patients', sourceTag: 'source', highlight: true },
      { text: 'Use with caution with gallstones / biliary disorders', sourceTag: 'source' },
      { text: 'Not recommended for young children (esp. oil preparations)', sourceTag: 'source', highlight: true },
    ],
    sideEffects: [
      { text: 'Heartburn & worsening of acid reflux', sourceTag: 'source' },
      { text: 'Nausea, vomiting & dry mouth', sourceTag: 'source' },
      { text: 'Allergic reactions: skin rash, contact dermatitis', sourceTag: 'source' },
      { text: 'Skin & mucosal irritation', sourceTag: 'source' },
      {
        text: 'In infants/young children, concentrated menthol near the face/nose risks reflex apnea, laryngospasm, and respiratory distress.',
        sourceTag: 'educational',
        highlight: true,
      },
    ],
    precautions: [
      { text: 'Oral peppermint may worsen reflux / heartburn — avoid if GERD', sourceTag: 'source' },
      {
        text: 'Pregnancy & breastfeeding: medicinal use not recommended without professional advice',
        sourceTag: 'source',
      },
      { text: 'Avoid contact with eyes & irritated skin', sourceTag: 'source' },
      { text: 'Age restrictions: oral oil not for children < 8 years', sourceTag: 'source' },
      {
        text: 'Inhalation route does not involve swallowing an enteric-coated capsule, so oral capsule gastric-pH interactions do not directly apply to inhalation; however, mucosal irritation and reflux caution still warrant clinical assessment.',
        sourceTag: 'educational',
      },
    ],
    interactions: [
      { text: 'Potential interactions with felodipine & cyclosporine', sourceTag: 'source', highlight: true },
      {
        text: 'Antacids, PPIs & H₂ blockers may cause premature release from enteric-coated capsules',
        sourceTag: 'source',
        highlight: true,
      },
    ],
  },
  hyoscyamus: {
    id: 'hyoscyamus',
    commonName: 'HYOSCYAMUS',
    altName: 'Henbane',
    scientificName: 'Hyoscyamus niger',
    family: 'Solanaceae',
    partUsed: 'Leaves & Seeds',
    keyConstituents: ['Hyoscyamine', 'Scopolamine'],
    productFormUsed: 'Product 01: Hyoscyamus + Ginger Tea (CRITICAL TOXICITY WARNING)',
    productId: 'hyoscyamus_ginger_tea',
    botanicalImage: 'assets/plants/hyoscyamus-plate.jpg',
    safetyLevel: 'high_toxicity_hazard',
    safetySummary:
      'Contains potent tropane alkaloids with a narrow therapeutic margin. NEVER safe as an unsupervised homemade herbal tea or self-care beverage.',
    contraindications: [
      { text: 'Pregnancy & breastfeeding', sourceTag: 'source' },
      { text: 'Narrow-angle glaucoma', sourceTag: 'source', highlight: true },
      { text: 'Urinary retention / prostatic hypertrophy', sourceTag: 'source', highlight: true },
      { text: 'GI obstruction', sourceTag: 'source' },
      { text: 'Myasthenia gravis', sourceTag: 'source' },
      { text: 'Cardiac arrhythmias & serious cardiovascular disease', sourceTag: 'source', highlight: true },
      { text: 'Avoid in children & elderly — ↑ toxicity risk', sourceTag: 'source', highlight: true },
    ],
    sideEffects: [
      { text: 'Anticholinergic: dry mouth & thirst', sourceTag: 'source' },
      { text: 'Blurred vision, dilated pupils (mydriasis)', sourceTag: 'source' },
      { text: 'Tachycardia', sourceTag: 'source' },
      { text: 'Constipation', sourceTag: 'source' },
      { text: 'Urinary retention', sourceTag: 'source' },
      { text: 'Dizziness & drowsiness', sourceTag: 'source' },
      { text: 'Confusion, agitation, hallucinations in toxicity', sourceTag: 'source', highlight: true },
    ],
    precautions: [
      { text: 'Cardiac disease — tachycardia / arrhythmias risk', sourceTag: 'source' },
      { text: 'GI disorders — delayed gastric emptying', sourceTag: 'source' },
      { text: 'Urinary disorders — retention', sourceTag: 'source' },
      { text: 'Narrow-angle glaucoma — ↑ intraocular pressure', sourceTag: 'source' },
      { text: 'Neuromuscular disorders, esp. myasthenia gravis', sourceTag: 'source' },
      { text: 'Down syndrome — ↑ anticholinergic sensitivity', sourceTag: 'source' },
      {
        text: 'Crude plant material and infusions have unpredictable alkaloid concentrations; scopolamine in clinical practice is used only in standardized, medically supervised pharmaceutical forms—never raw henbane tea.',
        sourceTag: 'educational',
        highlight: true,
      },
    ],
    interactions: [
      { text: 'Anticholinergic drugs: ↑ dry mouth, blurred vision, retention', sourceTag: 'source', highlight: true },
      { text: 'Antihistamines: ↑ anticholinergic side effects', sourceTag: 'source' },
      { text: 'TCAs: ↑ anticholinergic effects', sourceTag: 'source' },
      { text: 'Antipsychotics: ↑ toxicity risk', sourceTag: 'source', highlight: true },
      { text: 'Sympathomimetics: theoretically ↑ tachycardia', sourceTag: 'source' },
    ],
  },
};

export const PRODUCTS_DATA: Record<ProductId, HerbalProduct> = {
  hyoscyamus_ginger_tea: {
    id: 'hyoscyamus_ginger_tea',
    code: 'A',
    productNumber: 'PRODUCT 01',
    name: 'HYOSCYAMUS + GINGER TEA',
    shortName: 'Hyoscyamus + Ginger Tea',
    route: 'Oral Herbal Infusion (High-Risk Crude Preparation)',
    botanicalSources: [
      {
        plantId: 'hyoscyamus',
        name: 'Hyoscyamus (Henbane)',
        scientificName: 'Hyoscyamus niger',
        family: 'Solanaceae',
        partUsed: 'Leaves & Seeds',
        keyConstituents: ['Hyoscyamine', 'Scopolamine'],
      },
      {
        plantId: 'ginger',
        name: 'Ginger',
        scientificName: 'Zingiber officinale',
        family: 'Zingiberaceae',
        partUsed: 'Rhizome',
        keyConstituents: ['Gingerols', 'Shogaols'],
      },
    ],
    productImage: 'assets/products/hyoscyamus-ginger-tea.png',
    botanicalImage: 'assets/plants/hyoscyamus-plate.jpg',
    therapeuticContext:
      'Proposed combination pairing tropane-alkaloid antimuscarinic activity (scopolamine/hyoscyamine targeting vestibular motion pathways) with ginger rhizome (peripheral GI antiemetic support). Must be critically rejected for unsupervised tea consumption.',
    criticalSafetyRule:
      'CRITICAL SAFETY RULE: Hyoscyamus niger contains potent tropane alkaloids (hyoscyamine and scopolamine) with variable concentration in crude teas. It must NEVER be recommended as a harmless homemade tea or for unsupervised consumption due to severe anticholinergic toxicity risks.',
    contraindications: [
      ...PLANTS_DATA.hyoscyamus.contraindications,
      ...PLANTS_DATA.ginger.contraindications.map((item) => ({
        ...item,
        text: `[Ginger component] ${item.text}`,
      })),
    ],
    sideEffects: [
      ...PLANTS_DATA.hyoscyamus.sideEffects,
      { text: '[Ginger component] Heartburn, stomach discomfort, mouth/throat irritation', sourceTag: 'source' },
    ],
    precautions: [
      ...PLANTS_DATA.hyoscyamus.precautions,
      {
        text: 'Herbal tea carries strong taste aversion issues and unstandardized alkaloid dosing—unsafe for self-medication.',
        sourceTag: 'educational',
        highlight: true,
      },
    ],
    interactions: [
      ...PLANTS_DATA.hyoscyamus.interactions,
      ...PLANTS_DATA.ginger.interactions.map((item) => ({
        ...item,
        text: `[Ginger component] ${item.text}`,
      })),
    ],
  },
  ginger_capsules: {
    id: 'ginger_capsules',
    code: 'B',
    productNumber: 'PRODUCT 02',
    name: 'GINGER CAPSULES',
    shortName: 'Ginger Capsules',
    route: 'Oral Standardized Solid Dosage Form',
    botanicalSources: [
      {
        plantId: 'ginger',
        name: 'Ginger',
        scientificName: 'Zingiber officinale',
        family: 'Zingiberaceae',
        partUsed: 'Rhizome',
        keyConstituents: ['Gingerols', 'Shogaols'],
      },
    ],
    productImage: 'assets/products/ginger-capsules.png',
    botanicalImage: 'assets/plants/ginger-plate.jpg',
    therapeuticContext:
      'Standardized oral capsules containing dried ginger rhizome powder or extract. Used in nausea and travel/motion discomfort, avoiding herbal tea taste while still requiring screening for bleeding risks, gallstones, surgery, and drug interactions.',
    contraindications: PLANTS_DATA.ginger.contraindications,
    sideEffects: PLANTS_DATA.ginger.sideEffects,
    precautions: PLANTS_DATA.ginger.precautions,
    interactions: PLANTS_DATA.ginger.interactions,
  },
  peppermint_inhalation: {
    id: 'peppermint_inhalation',
    code: 'C',
    productNumber: 'PRODUCT 03',
    name: 'PEPPERMINT OIL INHALATION',
    shortName: 'Peppermint Oil Inhalation',
    route: 'Aromatic / Nasal Inhalation (Distinct from Enteric-Coated Oral Capsules)',
    botanicalSources: [
      {
        plantId: 'peppermint',
        name: 'Peppermint',
        scientificName: 'Mentha × piperita',
        family: 'Lamiaceae',
        partUsed: 'Leaves',
        keyConstituents: ['Menthol', 'Menthone'],
      },
    ],
    productImage: 'assets/products/peppermint-inhaler.png',
    botanicalImage: 'assets/plants/peppermint-plate.jpg',
    therapeuticContext:
      'Aromatic volatile oil inhaler containing Mentha × piperita essential oil vapors. Evaluated separately from oral enteric-coated capsules for nausea during travel, with strict precautions against pediatric facial exposure, GERD/hiatal hernia, and mucosal/eye irritation.',
    contraindications: PLANTS_DATA.peppermint.contraindications,
    sideEffects: PLANTS_DATA.peppermint.sideEffects,
    precautions: PLANTS_DATA.peppermint.precautions,
    interactions: [
      ...PLANTS_DATA.peppermint.interactions,
      {
        text: 'Route distinction: Antacid/PPI/H₂-blocker premature-release interaction applies specifically to swallowed enteric-coated oral capsules, not nasal inhalation.',
        sourceTag: 'educational',
        highlight: true,
      },
    ],
  },
};

export const PRODUCT_LIST: HerbalProduct[] = [
  PRODUCTS_DATA.hyoscyamus_ginger_tea,
  PRODUCTS_DATA.ginger_capsules,
  PRODUCTS_DATA.peppermint_inhalation,
];

export const PLANT_LIST: PlantProfile[] = [
  PLANTS_DATA.ginger,
  PLANTS_DATA.peppermint,
  PLANTS_DATA.hyoscyamus,
];
