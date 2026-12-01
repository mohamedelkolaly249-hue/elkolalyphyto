import { GameContentPack } from '../types/game';

export const DEFAULT_CONTENT_PACK: GameContentPack = {
  round1: [
    {
      id: 'r1-cruise-taste',
      title: 'Scenario 01 — The Tasteless Seasickness Request',
      scenarioTag: 'Sea Travel • Formulation & Safety Screening',
      patientBadge: '22-year-old Healthy Male • 3-Day Ferry Crossing',
      vignette:
        'A healthy 22-year-old student asks for a herbal remedy for mild seasickness nausea during a 3-day ferry trip. He takes no medications, has no bleeding disorder, gallstones, reflux, or allergies, but strongly dislikes the taste of herbal teas and reports nasal sensitivity to strong menthol vapors.',
      keyClues: [
        'Dislikes herbal tea taste',
        'Nasal irritation with strong menthol vapors',
        'No bleeding risk, gallstones, or interacting medications',
      ],
      correctProductId: 'ginger_capsules',
      hint: 'Check the dosage forms carefully: one option requires drinking a bitter infusion containing a dangerous tropane-alkaloid herb, and another uses concentrated aromatic vapors.',
      reasoning:
        'Ginger Capsules (Product 02) deliver standardized Zingiber officinale rhizome without herbal tea taste or menthol vapor irritation, and the patient has no contraindications (no bleeding disorders, gallstones, upcoming surgery, or interacting drugs). Hyoscyamus + Ginger Tea must NEVER be recommended as an unsupervised tea due to potent tropane alkaloids (hyoscyamine, scopolamine) and narrow safety margin.',
      whyNotOthers: {
        hyoscyamus_ginger_tea:
          'Unsafe for unsupervised consumption: Hyoscyamus niger contains potent tropane alkaloids with anticholinergic toxicity risk, and a tea violates his taste aversion.',
        ginger_capsules:
          'Safest choice here: tasteless capsule form, well-aligned with nausea support, and zero ginger contraindications or drug interactions in this healthy patient.',
        peppermint_inhalation:
          'Peppermint oil vapors can trigger mucosal irritation in a patient sensitive to strong menthol aromas.',
      },
      sourceNote: 'Safety First Cards: Ginger & Hyoscyamus profiles',
      hasEducationalContext: true,
      educationalContextNote:
        'Encapsulated solid oral dosage forms mask unpleasant rhizome taste while avoiding unpredictable alkaloid extraction from crude infusions.',
    },
    {
      id: 'r1-warfarin-trap',
      title: 'Scenario 02 — The Anticoagulant Travel Trap',
      scenarioTag: 'Train Travel • Do Not Assume Traditional Remedies Are Safe',
      patientBadge: '54-year-old Male • Post-Stent Antithrombotic Therapy',
      vignette:
        'A 54-year-old man experiences mild nausea on a 4-hour intercity train journey and asks for "something natural with ginger." His medication list reveals daily warfarin and low-dose aspirin. He has no GERD, no hiatal hernia, no gallstones, and no peppermint allergy.',
      keyClues: [
        'Takes warfarin (anticoagulant) + aspirin (antiplatelet)',
        'No GERD or hiatal hernia',
        'Adult traveler requesting nausea relief',
      ],
      correctProductId: 'peppermint_inhalation',
      hint: 'Look closely at his medication profile: two products contain a rhizome that interacts with both warfarin and aspirin.',
      reasoning:
        'Do NOT blindly choose ginger simply because he asked for nausea relief! Both Hyoscyamus + Ginger Tea and Ginger Capsules contain Zingiber officinale, which interacts with anticoagulants/antiplatelets (warfarin, aspirin) to increase bleeding risk. Because he has no GERD, hiatal hernia, or hypersensitivity, Peppermint Oil Inhalation is the safest choice among the three options (with general advice to avoid eye/skin contact).',
      whyNotOthers: {
        hyoscyamus_ginger_tea:
          'Double danger: unsupervised Hyoscyamus tropane alkaloid toxicity PLUS ginger-warfarin/aspirin bleeding risk.',
        ginger_capsules:
          'Contraindicated caution: Ginger interacts with anticoagulants and antiplatelets (warfarin, aspirin), increasing bleeding risk.',
        peppermint_inhalation:
          'Safest selection: Mentha × piperita aromatic inhalation avoids ginger bleeding interactions and has no GERD/hiatal hernia contraindications in this adult.',
      },
      sourceNote: 'Safety First Cards: Ginger Drug–Herbal Interactions & Peppermint Profile',
    },
    {
      id: 'r1-gerd-hernia',
      title: 'Scenario 03 — The Reflux Commuter',
      scenarioTag: 'Road Travel • GI Contraindication Screening',
      patientBadge: '38-year-old Male • Long-Distance Coach Commuter',
      vignette:
        'A 38-year-old man gets queasy during winding bus rides. His medical history includes chronic GERD and a hiatal hernia. He takes no anticoagulants, NSAIDs, or diabetes medicines, has no bleeding disorder or gallstones, and has no surgery scheduled.',
      keyClues: [
        'History of GERD and hiatal hernia',
        'No bleeding disorders, gallstones, or interacting drugs',
        'Needs travel nausea support',
      ],
      correctProductId: 'ginger_capsules',
      hint: 'One herb explicitly lists both GERD patients and hiatal hernia patients under its Contraindications.',
      reasoning:
        'Ginger Capsules (Product 02) represent the safest option among the three products, though the pharmacist should counsel him that ginger can occasionally cause mild heartburn/stomach discomfort (so taking a low dose with a light snack/water is prudent). Peppermint lists GERD and hiatal hernia under Contraindications, and Hyoscyamus tea is strictly unsafe unsupervised.',
      whyNotOthers: {
        hyoscyamus_ginger_tea:
          'Unsafe unsupervised tropane-alkaloid infusion; additionally Hyoscyamus delays gastric emptying.',
        ginger_capsules:
          'Most appropriate product here (no bleeding/gallstone/medication conflicts), while monitoring for mild heartburn.',
        peppermint_inhalation:
          'Peppermint Safety Card explicitly flags GERD and hiatal hernia patients under Contraindications (heartburn/reflux risk).',
      },
      sourceNote: 'Safety First Cards: Peppermint Contraindications & Ginger Side Effects',
    },
    {
      id: 'r1-presurgery-nsaid',
      title: 'Scenario 04 — Pre-Surgery & Dental Pain',
      scenarioTag: 'Bus Travel • Surgical & NSAID Bleeding Screening',
      patientBadge: '29-year-old Non-Pregnant Female • Dental Extraction in 48 Hours',
      vignette:
        'A 29-year-old non-pregnant woman needs relief for bus travel nausea on her way to stay with family ahead of wisdom tooth extraction surgery in 2 days. She is currently taking ibuprofen every 8 hours for tooth pain. She has no GERD, no biliary disorders, and no peppermint allergy.',
      keyClues: [
        'Scheduled dental surgery in 48 hours',
        'Currently taking ibuprofen (NSAID)',
        'No GERD or peppermint hypersensitivity',
      ],
      correctProductId: 'peppermint_inhalation',
      hint: 'Two critical red flags on the Ginger Safety Card appear in her profile: an upcoming procedure and an OTC analgesic.',
      reasoning:
        'Peppermint Oil Inhalation (Product 03) is the safest option. Ginger is explicitly flagged under Contraindications & Precautions BEFORE SURGERY / DENTAL PROCEDURES (may increase bleeding risk) and interacts with NSAIDs (ibuprofen, naproxen) for additional bleeding risk! Hyoscyamus tea is unsafe for unsupervised self-care.',
      whyNotOthers: {
        hyoscyamus_ginger_tea:
          'Hazardous due to unsupervised Hyoscyamus toxicity AND ginger pre-surgery/NSAID bleeding risk.',
        ginger_capsules:
          'Inappropriate: Ginger increases bleeding risk before surgical/dental procedures and has additive bleeding risk with ibuprofen.',
        peppermint_inhalation:
          'Safest choice: avoids surgical/NSAID bleeding risk while respecting her clean GI and allergy profile.',
      },
      sourceNote: 'Safety First Cards: Ginger Before-Surgery & NSAID Interaction Rules',
    },
    {
      id: 'r1-glaucoma-bph',
      title: 'Scenario 05 — The Older Cruiser with Vision & Urinary Symptoms',
      scenarioTag: 'Coastal Ferry • Anticholinergic Red Flags',
      patientBadge: '62-year-old Male • Coastal Ferry Passenger',
      vignette:
        'A 62-year-old man asks for an anti-seasickness remedy before a coastal ferry trip. His medical record notes narrow-angle glaucoma, benign prostatic hypertrophy with urinary hesitancy, and mild GERD. He takes no blood thinners, NSAIDs, or diabetes medicines, and has no gallstones.',
      keyClues: [
        'Narrow-angle glaucoma & prostatic hypertrophy / urinary hesitancy',
        'Older adult age group (62 years) + mild GERD',
        'No bleeding disorders, gallstones, or interacting medications',
      ],
      correctProductId: 'ginger_capsules',
      hint: 'Spot the lethal overlap: one herb raises intraocular pressure, worsens urinary retention, and increases toxicity in older adults — while another triggers GERD.',
      reasoning:
        'Ginger Capsules (Product 02) are the safest herbal choice here (counsel to take gently with food to avoid mild heartburn). Hyoscyamus + Ginger Tea is SEVERELY CONTRAINDICATED due to narrow-angle glaucoma (↑ intraocular pressure), urinary retention/prostatic hypertrophy, and elevated toxicity risk in elderly/older patients! Peppermint is contraindicated in GERD.',
      whyNotOthers: {
        hyoscyamus_ginger_tea:
          'Severely dangerous: Hyoscyamus causes mydriasis/↑ IOP (narrow-angle glaucoma), urinary retention (prostatic hypertrophy), and increased elderly toxicity.',
        ginger_capsules:
          'Safest option: avoids anticholinergic crisis and avoids peppermint reflux worsening; check mild stomach comfort.',
        peppermint_inhalation:
          'Flagged against his GERD history under Peppermint Contraindications.',
      },
      sourceNote: 'Safety First Cards: Hyoscyamus & Peppermint Contraindications',
    },
    {
      id: 'r1-diabetes-hypoglycemia',
      title: 'Scenario 06 — The Insulin-Treated Coach Traveler',
      scenarioTag: 'Long Coach Tour • Endocrine Interaction Screening',
      patientBadge: '27-year-old Male • Type 1 Diabetes on Insulin',
      vignette:
        'A 27-year-old man with Type 1 diabetes managed with mealtime and basal insulin asks for a travel nausea aid for a 6-hour mountain coach trip. He has no GERD, no hiatal hernia, no gallstones, and no allergies. He is worried about any remedy that could destabilize his blood glucose during travel.',
      keyClues: [
        'Uses diabetes medicine (insulin)',
        'No GERD, gallstones, or allergies',
        'Concerned about blood glucose stability during travel',
      ],
      correctProductId: 'peppermint_inhalation',
      hint: 'Which product interacts with diabetes medicines to increase the risk of low blood sugar?',
      reasoning:
        'Peppermint Oil Inhalation (Product 03) is the safest option because it carries no glycemic interaction and the patient has no GERD/hiatal hernia/allergy contraindications. Ginger interacts with diabetes medicines to increase the risk of low blood sugar (hypoglycemia), which can also mimic or mask travel-sickness dizziness and sweating.',
      whyNotOthers: {
        hyoscyamus_ginger_tea:
          'Unsafe unsupervised tropane-alkaloid infusion plus ginger hypoglycemia risk and Hyoscyamus dizziness masking hypoglycemic symptoms.',
        ginger_capsules:
          'Requires caution: Ginger Safety Card warns of ↑ risk of low blood sugar with diabetes medicines.',
        peppermint_inhalation:
          'Safest selection: non-systemic aromatic nausea support without glycemic or anticholinergic hazards.',
      },
      sourceNote: 'Safety First Cards: Ginger Precautions & Diabetes Medication Interaction',
      hasEducationalContext: true,
      educationalContextNote:
        'Hypoglycemia symptoms (dizziness, sweating, nausea) closely overlap with motion sickness, making glycemic stability critical during travel.',
    },
  ],

  round2: [
    {
      id: 'r2-ginger-bleeding',
      format: 'mcq',
      plantFocus: 'ginger',
      topicTag: 'Ginger • Bleeding & Surgery',
      prompt:
        'A patient scheduled for elective surgery next week asks if taking high-dose Ginger Capsules daily for nausea is harmless. What should the pharmacist advise?',
      options: [
        'Safe to continue right up to anesthesia because ginger is a natural rhizome',
        'Ginger may increase bleeding risk before surgery; inform the doctor and may need to stop',
        'Double the dose before surgery to prevent postoperative nausea',
        'Switch to Hyoscyamus + Ginger Tea on the morning of surgery',
      ],
      correctIndex: 1,
      hint: 'Check the Ginger Safety Card under Contraindications and Precautions regarding surgery and dental procedures.',
      explanation:
        'The Ginger Safety Card explicitly warns under Contraindications ("Before surgery: may increase bleeding risk") and Precautions ("Inform your doctor before surgery / dental procedures — may need to stop").',
      safetyTakeaway: 'Always screen herbal supplements prior to surgical or dental procedures.',
      sourceNote: 'Safety First Card — Ginger (Contraindications & Precautions)',
    },
    {
      id: 'r2-ginger-gallstones',
      format: 'danger_select',
      plantFocus: 'ginger',
      topicTag: 'Ginger • Gallstones & Biliary Risk',
      prompt:
        'Select the patient condition that represents a specific CONTRAINDICATION / PRECAUTION for medicinal Ginger due to stimulation of bile secretion:',
      options: [
        'Mild seasonal pollen allergy',
        'Active gallstones (cholelithiasis)',
        'Corrected myopia with eyeglasses',
        'History of mild motion sickness on boats',
      ],
      correctIndex: 1,
      hint: 'Think of the hepatobiliary system — ginger stimulates a specific digestive secretion.',
      explanation:
        'The Ginger Safety Card states: "Gallstones: may stimulate bile secretion" under Contraindications, and advises consulting a professional if a patient has gallstones.',
      safetyTakeaway: 'Gallstones require professional caution with bile-stimulating ginger doses.',
      sourceNote: 'Safety First Card — Ginger (Contraindications & Precautions)',
    },
    {
      id: 'r2-peppermint-children-tf',
      format: 'true_false',
      plantFocus: 'peppermint',
      topicTag: 'Peppermint • Young Children Age Restriction',
      prompt:
        'TRUE OR FALSE: Because Peppermint is a gentle culinary leaf, oral peppermint oil preparations are safe for young children under 8 years old.',
      options: ['TRUE — Safe for all pediatric ages', 'FALSE — Contraindicated / not recommended for young children'],
      correctIndex: 1,
      hint: 'Check both Contraindications and Age Restrictions on the Peppermint Safety Card.',
      explanation:
        'FALSE! The Peppermint Safety Card explicitly states under Contraindications: "Not recommended for young children (esp. oil preparations)" and under Precautions: "Age restrictions: oral oil not for children < 8 years."',
      safetyTakeaway: 'Essential oil preparations of peppermint pose serious hazards in infants and young children.',
      sourceNote: 'Safety First Card — Peppermint (Contraindications & Precautions)',
    },
    {
      id: 'r2-peppermint-gerd',
      format: 'danger_select',
      plantFocus: 'peppermint',
      topicTag: 'Peppermint • GERD & Hiatal Hernia',
      prompt:
        'Which gastrointestinal pairing on the Peppermint Safety Card is a classic CONTRAINDICATION because oral peppermint may worsen acid reflux and heartburn?',
      options: [
        'GERD and hiatal hernia patients',
        'Lactose intolerance and mild constipation',
        'Vitamin B12 deficiency and dental caries',
        'Seasonal allergic rhinitis without asthma',
      ],
      correctIndex: 0,
      hint: 'Both conditions involve stomach acid moving upward past the lower esophageal sphincter.',
      explanation:
        'GERD patients and hiatal hernia patients are explicitly listed under Peppermint Contraindications, with heartburn and worsening of acid reflux listed under Side Effects and Precautions.',
      safetyTakeaway: 'Screen every travel-nausea patient for GERD and hiatal hernia before suggesting peppermint.',
      sourceNote: 'Safety First Card — Peppermint (Contraindications & Side Effects)',
    },
    {
      id: 'r2-hyoscyamus-glaucoma',
      format: 'danger_select',
      plantFocus: 'hyoscyamus',
      topicTag: 'Hyoscyamus • Narrow-Angle Glaucoma',
      prompt:
        'Select the DANGEROUS ophthalmic contraindication to Hyoscyamus niger caused by pupil dilation (mydriasis) and elevated intraocular pressure:',
      options: [
        'Dry eyes treated with saline drops',
        'Narrow-angle glaucoma',
        'Mild astigmatism',
        'Color vision deficiency',
      ],
      correctIndex: 1,
      hint: 'Tropane alkaloids dilate the pupil (mydriasis), blocking aqueous humor drainage in shallow anterior chambers.',
      explanation:
        'Narrow-angle glaucoma is a critical contraindication on the Hyoscyamus Safety Card ("Narrow-angle glaucoma — ↑ intraocular pressure"; side effect: "Blurred vision, dilated pupils (mydriasis)").',
      safetyTakeaway: 'Anticholinergic plants can trigger acute angle-closure crisis in narrow-angle glaucoma.',
      sourceNote: 'Safety First Card — Hyoscyamus (Contraindications & Precautions)',
    },
    {
      id: 'r2-hyoscyamus-toxidrome',
      format: 'adverse_effect',
      plantFocus: 'hyoscyamus',
      topicTag: 'Hyoscyamus • Anticholinergic Toxicity',
      prompt:
        'A student brews an unregulated Hyoscyamus tea and arrives at the clinic with dry mouth, dilated pupils, tachycardia, urinary retention, confusion, and hallucinations. What syndrome do these adverse effects represent?',
      options: [
        'Cholinergic excess from peppermint menthol',
        'Anticholinergic toxicity from tropane alkaloids (hyoscyamine & scopolamine)',
        'Ginger-induced biliary colic',
        'Hypoglycemic shock from Zingiberaceae rhizomes',
      ],
      correctIndex: 1,
      hint: 'Review the key constituents of Solanaceae (Leaves & Seeds) and the listed toxicity signs on the Hyoscyamus card.',
      explanation:
        'Hyoscyamus niger contains hyoscyamine and scopolamine, causing classic anticholinergic side effects (dry mouth & thirst, mydriasis/blurred vision, tachycardia, constipation, urinary retention) progressing to confusion, agitation, and hallucinations in toxicity.',
      safetyTakeaway: 'Never portray Hyoscyamus as a harmless homemade herbal tea.',
      sourceNote: 'Safety First Card — Hyoscyamus (Key Constituents & Side Effects)',
    },
    {
      id: 'r2-hyoscyamus-triad',
      format: 'mcq',
      plantFocus: 'hyoscyamus',
      topicTag: 'Hyoscyamus • Systemic Contraindications',
      prompt:
        'Which cluster of conditions ALL appear on the Hyoscyamus niger Contraindications list?',
      options: [
        'Myasthenia gravis, GI obstruction, urinary retention / prostatic hypertrophy, cardiac arrhythmias',
        'GERD, hiatal hernia, peanut allergy, migraine',
        'Mild seasonal pollen allergy, myopia, dry skin, eczema',
        'Dental caries, low dietary fiber, mild dehydration, seasonal flu',
      ],
      correctIndex: 0,
      hint: 'Think of neuromuscular transmission, GI motility, bladder outlet flow, and cardiac rhythm.',
      explanation:
        'Every single condition in option A—myasthenia gravis, GI obstruction, urinary retention / prostatic hypertrophy, and cardiac arrhythmias & serious cardiovascular disease—is listed under Hyoscyamus Contraindications (alongside pregnancy & breastfeeding, narrow-angle glaucoma, and avoiding children & elderly).',
      safetyTakeaway: 'Anticholinergic blockade worsens neuromuscular weakness, GI atony, urinary outflow obstruction, and arrhythmias.',
      sourceNote: 'Safety First Card — Hyoscyamus (Contraindications & Precautions)',
    },
    {
      id: 'r2-ginger-pregnancy-tf',
      format: 'true_false',
      plantFocus: 'ginger',
      topicTag: 'Ginger • Pregnancy & Breastfeeding',
      prompt:
        'TRUE OR FALSE: Medicinal doses and concentrated supplements of Ginger require no medical advice during pregnancy or breastfeeding.',
      options: ['TRUE — Unlimited medicinal dosing is cleared', 'FALSE — Medicinal doses / supplements need medical advice'],
      correctIndex: 1,
      hint: 'Compare culinary food seasoning vs. medicinal supplement doses on the Ginger Safety Card.',
      explanation:
        'FALSE! The Ginger Safety Card states under Contraindications: "Pregnancy & breastfeeding: medicinal doses need medical advice" and under Precautions: "Pregnancy: supplements only after medical advice; breastfeeding safety not well established."',
      safetyTakeaway: 'Medicinal herbal supplement dosing in pregnancy or lactation always requires medical advice.',
      sourceNote: 'Safety First Card — Ginger (Contraindications & Precautions)',
    },
    {
      id: 'r2-ginger-side-effects',
      format: 'adverse_effect',
      plantFocus: 'ginger',
      topicTag: 'Ginger • Adverse Effects & Allergy',
      prompt:
        'Which group accurately reflects the Side Effects listed on the Ginger Safety First Card?',
      options: [
        'Heartburn & stomach discomfort, diarrhea, mouth & throat irritation, allergic rash/itching/swelling',
        'Dilated pupils, urinary retention, tachycardia, hallucinations',
        'Contact dermatitis from menthol only, without GI discomfort',
        'Delayed gastric emptying and severe myasthenic crisis',
      ],
      correctIndex: 0,
      hint: 'Think of spicy rhizome GI & mucosal effects plus hypersensitivity signs.',
      explanation:
        'The Ginger Safety Card lists four exact side effect categories: heartburn & stomach discomfort, diarrhea, mouth & throat irritation, and allergic reactions (rash, itching, swelling).',
      safetyTakeaway: 'Even well-tolerated ginger supplements can provoke GI irritation or allergic reactions.',
      sourceNote: 'Safety First Card — Ginger (Side Effects)',
    },
    {
      id: 'r2-peppermint-mucosal',
      format: 'adverse_effect',
      plantFocus: 'peppermint',
      topicTag: 'Peppermint • Topical & Mucosal Irritation',
      prompt:
        'A traveler rubs concentrated peppermint oil onto irritated nasal skin and accidentally touches her eyelid, developing redness and burning. Which Peppermint Safety Card items explain this?',
      options: [
        'Skin & mucosal irritation, contact dermatitis, and "Avoid contact with eyes & irritated skin"',
        'Anticholinergic mydriasis from scopolamine absorption',
        'Premature dissolution of enteric-coated capsules by tear fluid',
        'Hypoglycemic reaction mediated by menthone',
      ],
      correctIndex: 0,
      hint: 'Check Peppermint Side Effects and Precautions regarding skin, mucosa, and eyes.',
      explanation:
        'The Peppermint Safety Card lists "Allergic reactions: skin rash, contact dermatitis" and "Skin & mucosal irritation" under Side Effects, and explicitly warns "Avoid contact with eyes & irritated skin" under Precautions.',
      safetyTakeaway: 'Concentrated peppermint oil must never contact eyes or compromised/irritated skin.',
      sourceNote: 'Safety First Card — Peppermint (Side Effects & Precautions)',
    },
    {
      id: 'r2-hyoscyamus-down-syndrome',
      format: 'mcq',
      plantFocus: 'hyoscyamus',
      topicTag: 'Hyoscyamus • Special Vulnerability Populations',
      prompt:
        'Besides children and elderly patients, which specific population is listed under Hyoscyamus Precautions for "↑ anticholinergic sensitivity"?',
      options: [
        'Patients with Down syndrome',
        'Endurance athletes',
        'Patients with mild seasonal rhinitis',
        'Adults with corrected astigmatism',
      ],
      correctIndex: 0,
      hint: 'Look at the bottom-right bullet under Precautions on the Hyoscyamus Safety Card.',
      explanation:
        'The Hyoscyamus Safety Card explicitly highlights "Down syndrome — ↑ anticholinergic sensitivity" alongside cardiac disease, GI disorders, urinary disorders, narrow-angle glaucoma, and neuromuscular disorders (especially myasthenia gravis).',
      safetyTakeaway: 'Pharmacists must recognize heightened anticholinergic vulnerability in children, elderly patients, and individuals with Down syndrome.',
      sourceNote: 'Safety First Card — Hyoscyamus (Precautions)',
    },
    {
      id: 'r2-peppermint-gallstones-preg',
      format: 'mcq',
      plantFocus: 'peppermint',
      topicTag: 'Peppermint • Pregnancy & Biliary Caution',
      prompt:
        'Which statement accurately reflects the Peppermint Safety Card regarding pregnancy, breastfeeding, and gallstones?',
      options: [
        'Medicinal use in pregnancy/breastfeeding is not recommended without professional advice, and use with caution in gallstones / biliary disorders',
        'High-dose peppermint oil cures gallstones and requires no caution in pregnancy',
        'Peppermint has zero biliary precautions and is unrestricted in all medicinal doses during lactation',
        'Peppermint only interacts with warfarin and has no GI or biliary warnings',
      ],
      correctIndex: 0,
      hint: 'Verify both Contraindications (biliary) and Precautions (pregnancy & breastfeeding) on the Peppermint card.',
      explanation:
        'The Peppermint Safety Card states "Use with caution with gallstones / biliary disorders" under Contraindications and "Pregnancy & breastfeeding: medicinal use not recommended without professional advice" under Precautions.',
      safetyTakeaway: 'Both Ginger and Peppermint carry biliary/gallstone and pregnancy/lactation precautions.',
      sourceNote: 'Safety First Card — Peppermint (Contraindications & Precautions)',
    },
  ],

  round3: [
    {
      id: 'r3-ginger-warfarin',
      caseCode: 'DET-01',
      title: 'The Unexplained Bruising Traveler',
      patientVignette:
        'A 61-year-old man preparing for a boat tour reports easy bruising and mild nosebleeds since starting daily concentrated herbal capsules for nausea alongside his chronic heart-valve and vascular regimen.',
      medicationList: ['Warfarin 5 mg daily', 'Clopidogrel 75 mg daily', 'Atorvastatin 20 mg', 'Lisinopril 10 mg'],
      correctProductId: 'ginger_capsules',
      medicationOptions: ['Atorvastatin 20 mg', 'Warfarin & Clopidogrel', 'Lisinopril 10 mg', 'Oral Saline Rinse'],
      correctMedicationIndex: 1,
      evidenceLevel: 'additive_pharmacodynamic',
      consequenceOptions: [
        {
          label: 'Increased bleeding risk (additive anticoagulant/antiplatelet effect)',
          evidenceTypeLabel: 'Clinical Precaution / Additive Bleeding Risk',
        },
        {
          label: 'Premature gastric capsule release due to high gastric pH',
          evidenceTypeLabel: 'Formulation-Specific Interaction',
        },
        {
          label: 'Severe anticholinergic urinary retention and mydriasis',
          evidenceTypeLabel: 'Antimuscarinic Toxicity',
        },
      ],
      correctConsequenceIndex: 0,
      responseOptions: [
        'Stop unsupervised ginger supplements, assess bleeding signs, counsel on warfarin/clopidogrel interaction, and refer to prescriber/anticoagulation clinic',
        'Double the ginger capsule dose to stabilize INR rapidly',
        'Replace Ginger Capsules with homemade Hyoscyamus tea',
      ],
      correctResponseIndex: 0,
      hint: 'Identify the two blood-thinning agents in his medication list and match them to the rhizome known to increase bleeding risk.',
      clinicalExplanation:
        'Ginger (Zingiber officinale) interacts with anticoagulants and antiplatelets (warfarin, aspirin, clopidogrel) to increase bleeding risk. Easy bruising and nosebleeds in a patient on warfarin + clopidogrel require immediate discontinuation of unsupervised ginger supplements and medical/INR evaluation.',
      evidenceDistinctionNote:
        'Listed directly on the Ginger Safety Card as an interaction warning ("↑ bleeding risk") alongside bleeding-disorder and pre-surgery contraindications.',
      sourceNote: 'Safety First Card — Ginger Drug–Herbal Interactions',
    },
    {
      id: 'r3-ginger-nsaids',
      caseCode: 'DET-02',
      title: 'The Joint-Pain Commuter',
      patientVignette:
        'A 49-year-old woman with knee osteoarthritis asks for high-dose Ginger Capsules for daily bus nausea while taking OTC pain relievers almost every day.',
      medicationList: ['Ibuprofen 400 mg TID', 'Naproxen 500 mg (alternate days)', 'Vitamin D3 1000 IU', 'Topical Moisturizing Cream'],
      correctProductId: 'ginger_capsules',
      medicationOptions: ['Vitamin D3 1000 IU', 'Ibuprofen & Naproxen (NSAIDs)', 'Topical Moisturizing Cream', 'Plain Water'],
      correctMedicationIndex: 1,
      evidenceLevel: 'additive_pharmacodynamic',
      consequenceOptions: [
        {
          label: 'Additional bleeding risk (plus potential GI stomach irritation)',
          evidenceTypeLabel: 'Additive Drug–Herbal Risk',
        },
        {
          label: 'Theoretically increased tachycardia via beta-adrenergic agonism',
          evidenceTypeLabel: 'Theoretical Interaction',
        },
        {
          label: 'Decreased calcium-channel blocker clearance of felodipine',
          evidenceTypeLabel: 'Potential CYP/Metabolic Interaction',
        },
      ],
      correctConsequenceIndex: 0,
      responseOptions: [
        'Counsel against combining regular high-dose ginger with frequent NSAIDs (ibuprofen/naproxen) due to additional bleeding risk; consider non-bleeding alternatives after checking GI/GERD history',
        'Encourage taking ibuprofen, naproxen, and high-dose ginger together on an empty stomach',
        'Recommend adding aspirin for extra protection',
      ],
      correctResponseIndex: 0,
      hint: 'Check which analgesic class (ibuprofen, naproxen) appears directly on the Ginger Safety Card.',
      clinicalExplanation:
        'The Ginger Safety Card explicitly lists "NSAIDs (ibuprofen, naproxen): additional bleeding risk." Combining two NSAIDs (already an unsafe duplication!) with concentrated ginger further compounds bleeding and gastric irritation risk.',
      evidenceDistinctionNote:
        'Distinguish additive NSAID bleeding risk (Ginger) from antacid/PPI enteric coating disruption (Peppermint).',
      sourceNote: 'Safety First Card — Ginger Drug–Herbal Interactions',
    },
    {
      id: 'r3-ginger-diabetes',
      caseCode: 'DET-03',
      title: 'The Sweaty Traveler Mystery',
      patientVignette:
        'A 55-year-old patient with Type 2 diabetes starts a concentrated herbal nausea supplement before a long coach tour and begins feeling shaky, weak, and diaphoretic.',
      medicationList: ['Metformin 1000 mg BID', 'Glimepiride 2 mg daily (sulfonylurea)', 'Rosuvastatin 10 mg', 'Artificial Tears'],
      correctProductId: 'ginger_capsules',
      medicationOptions: ['Artificial Tears', 'Diabetes medicines (Metformin & Glimepiride)', 'Rosuvastatin 10 mg', 'Saline Nasal Spray'],
      correctMedicationIndex: 1,
      evidenceLevel: 'potential',
      consequenceOptions: [
        {
          label: 'Increased risk of low blood sugar (hypoglycemia)',
          evidenceTypeLabel: 'Potential / Caution Interaction',
        },
        {
          label: 'Acute narrow-angle glaucoma crisis',
          evidenceTypeLabel: 'Ophthalmic Contraindication',
        },
        {
          label: 'Premature release of enteric-coated menthol in the stomach',
          evidenceTypeLabel: 'Formulation-Specific Interaction',
        },
      ],
      correctConsequenceIndex: 0,
      responseOptions: [
        'Check blood glucose immediately, counsel on ↑ hypoglycemia risk with ginger + diabetes medicines, and involve the physician before regular ginger supplement use',
        'Ignore shakiness and sweating because it is definitely harmless travel fatigue',
        'Give Hyoscyamus tea to mask the sweating',
      ],
      correctResponseIndex: 0,
      hint: 'Sweating and shakiness in a sulfonylurea user point directly to a metabolic interaction on the Ginger Safety Card.',
      clinicalExplanation:
        'The Ginger Safety Card lists "Diabetes medicines: ↑ risk of low blood sugar" and advises consulting a professional if the patient has diabetes. In a patient on glimepiride + metformin, blood glucose monitoring is essential because hypoglycemia symptoms mimic motion sickness.',
      evidenceDistinctionNote:
        'Clinical precaution warning of potential additive blood-glucose lowering; requires glucose checking and medical guidance.',
      sourceNote: 'Safety First Card — Ginger Precautions & Drug–Herbal Interactions',
    },
    {
      id: 'r3-peppermint-ppi',
      caseCode: 'DET-04',
      title: 'The Premature Capsule Flare',
      patientVignette:
        'A 41-year-old patient taking gastric acid-suppressing therapy complains of sudden burning heartburn shortly after swallowing an oral herbal capsule, even though it was labeled "enteric-coated."',
      medicationList: ['Omeprazole 20 mg daily (PPI)', 'Calcium Carbonate Antacid PRN', 'Famotidine 20 mg PRN (H₂ blocker)', 'Levothyroxine 50 mcg'],
      correctProductId: 'peppermint_inhalation',
      medicationOptions: [
        'Levothyroxine 50 mcg',
        'Antacids, PPIs (Omeprazole) & H₂ blockers (Famotidine)',
        'Plain Cellulose Placebo',
        'Topical Sunscreen',
      ],
      correctMedicationIndex: 1,
      evidenceLevel: 'formulation_specific',
      consequenceOptions: [
        {
          label: 'Elevated gastric pH causes premature release from enteric-coated peppermint oil capsules → heartburn/reflux',
          evidenceTypeLabel: 'Formulation-Specific Interaction (Oral Enteric-Coated Capsules)',
        },
        {
          label: 'Potent systemic anticholinergic toxicity with hallucinations',
          evidenceTypeLabel: 'Toxidrome',
        },
        {
          label: 'Increased INR and surgical hemorrhage',
          evidenceTypeLabel: 'Hematologic Bleeding Interaction',
        },
      ],
      correctConsequenceIndex: 0,
      responseOptions: [
        'Distinguish oral enteric-coated capsules from inhalation: stop oral enteric-coated peppermint capsules with antacids/PPIs/H₂ blockers (especially given reflux symptoms) and evaluate GERD before any peppermint use',
        'Tell the patient to crush and chew the enteric-coated peppermint capsule with antacid',
        'Claim that PPIs cause the exact same enteric-coating dissolution with a nasal inhaler',
      ],
      correctResponseIndex: 0,
      hint: 'Enteric coatings are designed to resist stomach acid and dissolve only in higher intestinal pH.',
      clinicalExplanation:
        'The Peppermint Safety Card explicitly states: "Antacids, PPIs & H₂ blockers may cause premature release from enteric-coated capsules." Raising gastric pH dissolves the acid-resistant coating prematurely in the stomach, releasing peppermint oil into the stomach and provoking severe heartburn/reflux. Crucially, this specific capsule-coating mechanism does NOT apply to Peppermint Oil Inhalation.',
      evidenceDistinctionNote:
        'Formulation-specific interaction applying strictly to oral enteric-coated peppermint oil capsules—never conflate oral capsule kinetics with inhalation!',
      sourceNote: 'Safety First Card — Peppermint Drug–Herbal Interactions',
    },
    {
      id: 'r3-peppermint-felodipine',
      caseCode: 'DET-05',
      title: 'The Transplant & Blood Pressure Check',
      patientVignette:
        'A 52-year-old kidney transplant recipient taking an immunosuppressant and a calcium-channel blocker asks whether concentrated peppermint oil supplements could alter drug levels.',
      medicationList: ['Cyclosporine 100 mg BID', 'Felodipine 5 mg daily', 'Prednisone 5 mg daily', 'Folic Acid 1 mg daily'],
      correctProductId: 'peppermint_inhalation',
      medicationOptions: [
        'Folic Acid 1 mg daily',
        'Felodipine & Cyclosporine',
        'Prednisone 5 mg daily',
        'Saline Eye Drops',
      ],
      correctMedicationIndex: 1,
      evidenceLevel: 'potential',
      consequenceOptions: [
        {
          label: 'Potential pharmacokinetic drug–herbal interaction (altered drug exposure/levels requiring medical supervision)',
          evidenceTypeLabel: 'POTENTIAL Interaction (Not Definitively Established as Universal)',
        },
        {
          label: 'Guaranteed immediate fatal anticholinergic cardiac arrest',
          evidenceTypeLabel: 'False / Overstated Claim',
        },
        {
          label: 'Premature dissolution of intravenous cyclosporine',
          evidenceTypeLabel: 'Incorrect Formulation Mechanism',
        },
      ],
      correctConsequenceIndex: 0,
      responseOptions: [
        'Identify it accurately as a POTENTIAL interaction with felodipine & cyclosporine; advise avoiding unsupervised concentrated oral peppermint and consulting the transplant/prescribing team before use',
        'Declare that the interaction is definitively guaranteed to be fatal even from smelling a mint leaf',
        'Tell the transplant patient that herbal products never affect narrow-therapeutic-index drugs',
      ],
      correctResponseIndex: 0,
      hint: 'Check the exact phrasing on the Peppermint Safety Card: is this labeled established or POTENTIAL?',
      clinicalExplanation:
        'The Peppermint Safety Card accurately phrases this as: "Potential interactions with felodipine & cyclosporine." Because cyclosporine is a critical narrow-therapeutic-index immunosuppressant (and felodipine is sensitive to metabolic modulation), a pharmacist must clearly label the interaction as POTENTIAL—not falsely claim it is definitively established, yet still advise specialist review before concentrated peppermint supplementation.',
      evidenceDistinctionNote:
        'CRITICAL DISTINCTION: Clearly labeled as a POTENTIAL interaction—never overclaim potential interactions as definitively established.',
      sourceNote: 'Safety First Card — Peppermint Drug–Herbal Interactions',
      educationalContextNote:
        'Preclinical/limited human data suggest concentrated oral peppermint oil may inhibit CYP3A4 metabolism of felodipine and cyclosporine; transient nasal inhalation involves minimal systemic absorption compared to high oral doses, yet transplant patients warrant maximal caution.',
    },
    {
      id: 'r3-hyoscyamus-stack',
      caseCode: 'DET-06',
      title: 'The Multi-Drug Anticholinergic Storm',
      patientVignette:
        'A 44-year-old patient taking medications for allergies, neuropathic pain, and nasal congestion asks about drinking Hyoscyamus + Ginger Tea for travel dizziness.',
      medicationList: [
        'Amitriptyline 25 mg QHS (TCA)',
        'Diphenhydramine 25 mg PRN (Antihistamine)',
        'Haloperidol 1 mg (Antipsychotic)',
        'Pseudoephedrine 60 mg (Sympathomimetic)',
      ],
      correctProductId: 'hyoscyamus_ginger_tea',
      medicationOptions: [
        'Only Vitamin C',
        'TCAs (Amitriptyline), Antihistamines, Antipsychotics & Sympathomimetics',
        'Insulin only',
        'Antacids only',
      ],
      correctMedicationIndex: 1,
      evidenceLevel: 'theoretical',
      consequenceOptions: [
        {
          label: 'Additive anticholinergic toxicity (dry mouth, blurred vision, retention, delirium) + THEORETICALLY increased tachycardia with sympathomimetics',
          evidenceTypeLabel: 'Additive Toxicity + Theoretical Sympathomimetic Tachycardia',
        },
        {
          label: 'Premature release of enteric-coated amitriptyline tablets',
          evidenceTypeLabel: 'Incorrect Formulation Interaction',
        },
        {
          label: 'Severe hypoglycemia with haloperidol',
          evidenceTypeLabel: 'Unrelated Metabolic Claim',
        },
      ],
      correctConsequenceIndex: 0,
      responseOptions: [
        'Strongly forbid Hyoscyamus + Ginger Tea: explain cumulative anticholinergic toxicity with TCAs/antihistamines/antipsychotics AND the theoretically increased tachycardia risk with sympathomimetics',
        'Allow a weak cup of Hyoscyamus tea since he already tolerates diphenhydramine',
        'Add extra atropine eye drops to balance the blurred vision',
      ],
      correctResponseIndex: 0,
      hint: 'Notice how ALL FOUR drug classes on his profile appear verbatim in the Hyoscyamus Drug–Herbal Interactions box!',
      clinicalExplanation:
        'The Hyoscyamus Safety Card lists: Anticholinergic drugs (↑ dry mouth, blurred vision, retention), Antihistamines (↑ anticholinergic side effects), TCAs (↑ anticholinergic effects), Antipsychotics (↑ toxicity risk), and Sympathomimetics (theoretically ↑ tachycardia). Combining crude Hyoscyamus tea with this regimen risks life-threatening anticholinergic delirium and tachycardia.',
      evidenceDistinctionNote:
        'Notice the exact wording: sympathomimetic tachycardia is flagged as THEORETICAL ("theoretically ↑ tachycardia"), whereas additive anticholinergic burden with antihistamines, TCAs, and antipsychotics is clinically compounded.',
      sourceNote: 'Safety First Card — Hyoscyamus Drug–Herbal Interactions',
    },
  ],

  round4: [
    {
      id: 'case-01-cruise',
      caseNumber: 'CASE 01',
      title: 'THE CRUISE MYSTERY',
      subtitle: 'Motion Sickness • Evaluating Ginger vs. Hyoscyamus Safety',
      scenarioTag: 'CRUISE • 4-DAY TRIP',
      patientProfile: {
        ageSex: '19-year-old healthy male student',
        complaint: 'Nausea, vomiting, and dizziness',
        trigger: 'Every cruise, worst during the first two days of a 4-day trip',
        duration: 'Last 3 years',
      },
      medicalHistory: {
        conditions: 'No known chronic disease',
        allergies: 'None known',
        preference: 'Dislikes the taste of herbal remedies',
      },
      medicationHistory: {
        medications: ['None'],
      },
      patientRequest: {
        proposedProduct: 'Proposed Remedy: Hyoscyamus + Ginger Tea (vs. Ginger Capsules)',
        relatedProductId: 'hyoscyamus_ginger_tea',
        quoteLabel: 'He asks the pharmacist:',
        patientQuote:
          '"Why does my remedy need ginger in it? Is ginger the one that actually prevents the sickness?"',
      },
      decisionChallenge: {
        appropriatenessOptions: [
          'Appropriate as an unsupervised homemade Hyoscyamus + Ginger Tea because he is 19 and healthy',
          'NOT appropriate as Hyoscyamus + Ginger Tea: unsafe unsupervised tropane alkaloid toxicity & taste mismatch; Ginger alone (e.g., Capsules) or standardized medical therapy is safer',
          'Appropriate only if boiled longer to concentrate the Hyoscyamus seeds',
        ],
        correctAppropriatenessIndex: 1,
        contraindicationTags: [
          'Unsupervised Hyoscyamus tea toxicity hazard (narrow therapeutic margin)',
          'Strong herbal tea taste aversion',
          'Narrow-angle glaucoma present in this patient',
          'Bleeding disorder on warfarin',
          'Pregnancy & breastfeeding',
        ],
        correctContraindicationTags: [
          'Unsupervised Hyoscyamus tea toxicity hazard (narrow therapeutic margin)',
          'Strong herbal tea taste aversion',
        ],
        precautionAndAdverseOptions: [
          'Hyoscyamus risks dry mouth, blurred vision (mydriasis), tachycardia, urinary retention, dizziness, confusion/hallucinations in toxicity; Ginger may cause mild heartburn/stomach discomfort',
          'Hyoscyamus causes hypoglycemia and premature enteric-capsule release',
          'Zero adverse effects are possible because he is a healthy 19-year-old',
        ],
        correctPrecautionIndex: 0,
        interactionOptions: [
          'Patient takes no current medications, though Hyoscyamus would interact with anticholinergics/antihistamines (including OTC seasickness antihistamines!) if added',
          'Severe interaction with his daily warfarin and omeprazole',
          'Interaction with cyclosporine and felodipine',
        ],
        correctInteractionIndex: 0,
        recommendationOptions: [
          'Reject unsupervised Hyoscyamus + Ginger Tea; clarify ginger vs. scopolamine roles; offer tasteless standardized Ginger Capsules (since he has no ginger contraindications) or refer for standardized pharmaceutical motion-sickness options (never homemade henbane tea)',
          'Brew two cups of Hyoscyamus + Ginger Tea before boarding the cruise',
          'Recommend applying peppermint oil to an infant instead',
        ],
        correctRecommendationIndex: 0,
        reasoningPillars: [
          {
            id: 'c1-p1',
            text: 'Ginger (Zingiber officinale, gingerols & shogaols) eases nausea/vomiting (GI pathway), whereas scopolamine (a tropane alkaloid in Hyoscyamus) targets vestibular motion sickness—explaining why both were paired historically.',
            isCorrect: true,
          },
          {
            id: 'c1-p2',
            text: 'Even in a healthy 19-year-old, crude Hyoscyamus niger (leaves & seeds: hyoscyamine, scopolamine) has unpredictable alkaloid potency and MUST NEVER be used as an unsupervised tea due to anticholinergic toxicity.',
            isCorrect: true,
          },
          {
            id: 'c1-p3',
            text: 'If OTC motion-sickness antihistamines (e.g., dimenhydrinate/meclizine) were combined with Hyoscyamus, additive anticholinergic toxicity would occur.',
            isCorrect: true,
          },
          {
            id: 'c1-p4',
            text: 'Since he dislikes herbal tea taste and has no bleeding/gallstone contraindications, standardized Ginger Capsules (or physician-prescribed standardized transdermal scopolamine) are appropriate safer alternatives.',
            isCorrect: true,
          },
          {
            id: 'c1-p5',
            text: 'Ginger completely blocks vestibular acetylcholine receptors and is strictly contraindicated in healthy 19-year-old males.',
            isCorrect: false,
          },
        ],
      },
      clinicalReveal: {
        verdictBadge: 'REJECT HYOSCYAMUS TEA • CLARIFY ROLES & OFFER SAFE ALTERNATIVE',
        verdictTone: 'unsafe_reject',
        correctAnswerSummary:
          'Do NOT recommend Hyoscyamus + Ginger Tea. Explain that ginger primarily relieves nausea/vomiting rather than acting as a vestibular antimuscarinic like scopolamine—and critically warn that crude Hyoscyamus niger tea is unsafe for unsupervised use even in healthy young adults. Standardized Ginger Capsules (avoiding his tea taste aversion) or regulated medical motion-sickness therapy are safer choices.',
        sourceDerivedExplanation: [
          'Patient facts preserved: 19-year-old healthy male student; nausea, vomiting, dizziness on every cruise (worst in first 2 days of a 4-day trip, 3-year duration); takes no medication; no chronic disease or allergy; dislikes herbal remedy taste.',
          'Hyoscyamus niger (Solanaceae; leaves & seeds; hyoscyamine & scopolamine) carries serious anticholinergic side effects (dry mouth & thirst, blurred vision/mydriasis, tachycardia, constipation, urinary retention, dizziness/drowsiness, confusion/agitation/hallucinations in toxicity) and interacts with antihistamines and other anticholinergics.',
          'Ginger (Zingiber officinale, Zingiberaceae; rhizome; gingerols & shogaols) has no contraindications in this healthy, medication-free patient (monitor only for mild heartburn/stomach discomfort or mouth/throat irritation).',
        ],
        additionalEducationalContext: [
          'Pharmacology clarification answering his direct question: Motion sickness originates primarily in vestibular cholinergic/histaminergic signaling; scopolamine (used clinically only as standardized pharmaceutical formulations like transdermal patches, NEVER raw plant tea) prevents vestibular motion sickness, whereas ginger provides supportive peripheral/serotonergic antiemetic relief of nausea and vomiting.',
          'Clinical pearl: Many cruisers self-treat with OTC sedating antihistamines—combining them with Hyoscyamus would precipitate additive anticholinergic toxicity.',
        ],
        safetyWarning:
          'SAFETY RULE: Hyoscyamus contains potent tropane alkaloids with a narrow therapeutic margin and variable alkaloid content in leaves/seeds. Never portray or recommend Hyoscyamus + Ginger Tea as a safe homemade tea.',
        keyLearningPoint:
          'Being a healthy young adult with no chronic disease does NOT make crude Hyoscyamus tea safe—and answering the patient’s mechanistic question prevents dangerous self-experimentation.',
      },
      hint: 'Separate the two plants in the tea: which constituent actually targets vestibular motion sickness vs. GI nausea, why does raw plant tea endanger even a healthy 19-year-old, and what does his taste preference rule out?',
    },
    {
      id: 'case-02-flight',
      caseNumber: 'CASE 02',
      title: 'THE FLIGHT MYSTERY',
      subtitle: 'Allergy Assessment • Pollen & Peanut Allergies vs. Ginger',
      scenarioTag: 'FLIGHTS • TAKE-OFF & TURBULENCE',
      patientProfile: {
        ageSex: '31-year-old non-pregnant woman',
        complaint: 'Nausea, dizziness, and cold sweating',
        trigger: 'Every flight, mainly during take-off and turbulence',
        duration: 'Past 2 years',
      },
      medicalHistory: {
        conditions: 'Not pregnant; no chronic bleeding or biliary disease reported',
        allergies: 'Pollen and peanut allergies (NO known allergy to ginger)',
      },
      medicationHistory: {
        medications: ['None'],
      },
      patientRequest: {
        proposedProduct: 'Candidate Remedy: Ginger Capsules (Product 02)',
        relatedProductId: 'ginger_capsules',
        quoteLabel: 'She asks the pharmacist:',
        patientQuote: '"I am allergic to a few things. Will that be a problem?"',
      },
      decisionChallenge: {
        appropriatenessOptions: [
          'Strictly contraindicated—pollen and peanut allergies automatically forbid ginger use',
          'Appropriate WITH allergy counseling & screening: pollen/peanut allergies do NOT automatically contraindicate ginger when no ginger allergy exists, though excipient/cross-contamination & rash vigilance are wise',
          'Substitute Hyoscyamus + Ginger Tea because it has fewer allergens',
        ],
        correctAppropriatenessIndex: 1,
        contraindicationTags: [
          'No known allergy to ginger (explicit ginger allergy is the actual contraindication)',
          'Verify absence of bleeding disorders, gallstones, or upcoming surgery',
          'Peanut allergy automatically proves Zingiberaceae anaphylaxis',
          'Pregnancy contraindication applies because she is 31',
          'GERD & hiatal hernia contraindication for ginger',
        ],
        correctContraindicationTags: [
          'No known allergy to ginger (explicit ginger allergy is the actual contraindication)',
          'Verify absence of bleeding disorders, gallstones, or upcoming surgery',
        ],
        precautionAndAdverseOptions: [
          'Counsel on ginger side effects (heartburn, stomach discomfort, diarrhea, mouth/throat irritation) and stop immediately if allergic symptoms (rash, itching, swelling) appear; check capsule excipients for peanut cross-contamination',
          'Warn about urinary retention and dilated pupils from ginger',
          'Tell her peanut allergy guarantees severe cross-reaction to ginger rhizome',
        ],
        correctPrecautionIndex: 0,
        interactionOptions: [
          'No current medications reported (screen for undisclosed OTC NSAIDs like ibuprofen or aspirin taken for flight headaches)',
          'Severe interaction with omeprazole premature enteric coating dissolution',
          'Theoretically increases tachycardia with antipsychotics',
        ],
        correctInteractionIndex: 0,
        recommendationOptions: [
          'Ginger Capsules may be used cautiously after confirming no bleeding/gallstone/surgery risk and verifying allergen-free (peanut-free) capsule excipients; test tolerability before flight and stop if any rash/swelling occurs',
          'Dispense Hyoscyamus + Ginger Tea instead because solo travelers need sedating anticholinergics',
          'Forbid ginger permanently solely because of pollen allergy',
        ],
        correctRecommendationIndex: 0,
        reasoningPillars: [
          {
            id: 'c2-p1',
            text: 'On the Ginger Safety Card, the allergy contraindication is specifically "Allergy to ginger: avoid use"—which this patient does NOT have.',
            isCorrect: true,
          },
          {
            id: 'c2-p2',
            text: 'Taxonomically, peanuts (Fabaceae) and common pollens belong to different plant families than Zingiberaceae (Ginger), so pollen/peanut allergies do not automatically contraindicate ginger.',
            isCorrect: true,
          },
          {
            id: 'c2-p3',
            text: 'Because she has multiple allergies (atopic history) and peanut allergy, checking commercial capsule labels for inactive excipients/shared-facility allergen warnings and monitoring for rash, itching, or swelling is good clinical practice.',
            isCorrect: true,
          },
          {
            id: 'c2-p4',
            text: 'Confirm she is not taking undisclosed OTC NSAIDs/aspirin (bleeding risk) and confirm no gallstones or bleeding disorders.',
            isCorrect: true,
          },
          {
            id: 'c2-p5',
            text: 'Peanut and ginger are closely related legumes that always share identical major seed storage proteins.',
            isCorrect: false,
          },
        ],
      },
      clinicalReveal: {
        verdictBadge: 'APPROPRIATE WITH PRECAUTIONS • NO AUTOMATIC CROSS-CONTRAINDICATION',
        verdictTone: 'safe_conditional',
        correctAnswerSummary:
          'Pollen and peanut allergies do NOT automatically contraindicate Ginger Capsules when there is no known ginger allergy. Standardized Ginger Capsules can be recommended after routine screening (confirming no bleeding disorder, gallstones, surgery, or undisclosed NSAIDs), checking product labels for allergen-free manufacturing, and counseling her to watch for hypersensitivity signs (rash, itching, swelling).',
        sourceDerivedExplanation: [
          'Patient facts preserved: 31-year-old non-pregnant woman; nausea, dizziness, cold sweating during flights (take-off/turbulence, past 2 years); no medications; pollen and peanut allergies; NO known allergy to ginger.',
          'Ginger Safety Card: Contraindication is "Allergy to ginger: avoid use" and side effects include "Allergic reactions: rash, itching, swelling" plus heartburn/stomach discomfort, diarrhea, and mouth/throat irritation.',
          'She is explicitly NOT pregnant and takes NO medications (no warfarin, aspirin, clopidogrel, NSAIDs, or diabetes medicines).',
        ],
        additionalEducationalContext: [
          'Botanical taxonomy context: Ginger (Zingiberaceae) is botanically distinct from peanuts (Fabaceae/Leguminosae) and typical aeroallergen pollens (Poaceae, Betulaceae, Asteraceae). Cross-reactivity is NOT automatic.',
          'Practical pharmacy safety tip: For severe peanut allergy, inspect excipient lists (avoiding arachis/peanut oil carriers or unverified shared-line herbal blends) and try a test dose at home rather than first taking a new product mid-flight.',
        ],
        safetyWarning:
          'Monitor for any allergic signs (rash, itching, swelling) and screen for hidden OTC aspirin/ibuprofen often used by air travelers.',
        keyLearningPoint:
          'Do not over-contraindicate an evidence-supported herbal option based on unrelated allergies—yet always verify inactive excipients and educate on warning signs.',
      },
      hint: 'Check the exact allergy phrasing on the Ginger Safety Card and consider whether peanuts/pollen belong to the Zingiberaceae family.',
    },
    {
      id: 'case-03-reflux',
      caseNumber: 'CASE 03',
      title: 'THE REFLUX MYSTERY',
      subtitle: 'Route Distinction • Inhalation vs. Oral Enteric-Coated Capsules',
      scenarioTag: 'ROAD TRAVEL • INHALER vs. GERD & PPI',
      patientProfile: {
        ageSex: '37-year-old woman',
        complaint: 'Nausea during road travel',
        trigger: 'Road travel',
        duration: 'Not specified (recurrent travel nausea)',
      },
      medicalHistory: {
        conditions: 'GERD and previously diagnosed hiatal hernia',
        allergies: 'No known allergy to Peppermint',
      },
      medicationHistory: {
        medications: ['Antacid (when symptoms occur)', 'Recently started a Proton Pump Inhibitor (PPI)'],
      },
      patientRequest: {
        proposedProduct: 'Requested Product: Peppermint Oil Inhalation (Product 03)',
        relatedProductId: 'peppermint_inhalation',
        quoteLabel: 'She argues:',
        patientQuote:
          '"The warnings about reflux and antacids should not matter because I intend to inhale the oil and will not swallow an enteric-coated capsule."',
      },
      decisionChallenge: {
        appropriatenessOptions: [
          'She is 100% right on everything—inhaled peppermint has zero precautions in GERD or hiatal hernia',
          'NUANCED CLINICAL DISTINCTION: She is right that the antacid/PPI enteric-capsule premature-release interaction applies to swallowed capsules—NOT inhalation; HOWEVER, GERD/hiatal hernia remain listed contraindications/cautions for peppermint, so caution or an alternative is still warranted',
          'She should swallow the peppermint oil droplets directly to bypass her nose',
        ],
        correctAppropriatenessIndex: 1,
        contraindicationTags: [
          'GERD & hiatal hernia (explicitly listed on Peppermint Safety Card)',
          'Distinguish oral enteric-coated capsule interaction vs. inhalation route',
          'Hyoscyamus anticholinergic toxicity',
          'Pediatric < 8 years restriction applies directly to her',
          'Antacid dissolves plastic inhaler tube',
        ],
        correctContraindicationTags: [
          'GERD & hiatal hernia (explicitly listed on Peppermint Safety Card)',
          'Distinguish oral enteric-coated capsule interaction vs. inhalation route',
        ],
        precautionAndAdverseOptions: [
          'Explain that antacids/PPIs only cause premature release of swallowed enteric-coated capsules (not inhalers), yet volatile menthol/salivary trickle or heavy inhalation may still irritate mucosa or aggravate reflux in GERD/hiatal hernia; ensure no accidental oral ingestion or eye contact',
          'Explain that PPIs deactivate inhaled menthol inside the nasal passages',
          'Tell her to take enteric-coated peppermint capsules together with her antacid instead',
        ],
        correctPrecautionIndex: 0,
        interactionOptions: [
          'Oral enteric-coated capsule–antacid/PPI premature-release warning does NOT directly apply to inhalation; no direct systemic CYP interaction with her antacid/PPI via brief inhalation',
          'Fatal bleeding interaction between inhaled peppermint and PPIs',
          'Premature dissolution of her swallowed PPI by peppermint aroma',
        ],
        correctInteractionIndex: 0,
        recommendationOptions: [
          'Acknowledge her valid point on enteric-coated capsules vs. inhalation, explain why GERD/hiatal hernia still require caution (avoid heavy/oral exposure; verify pregnancy status), and offer safer non-reflux strategies (e.g., acupressure/fresh air or carefully evaluated alternatives if needed)',
          'Recommend switching to Hyoscyamus + Ginger Tea because henbane reduces stomach acid safely',
          'Advise pouring peppermint essential oil into antacid liquid and drinking it',
        ],
        correctRecommendationIndex: 0,
        reasoningPillars: [
          {
            id: 'c3-p1',
            text: 'The Peppermint Safety Card interaction ("Antacids, PPIs & H₂ blockers may cause premature release from enteric-coated capsules") is formulation-specific to swallowed oral enteric-coated capsules and does NOT apply mechanically to an inhaler.',
            isCorrect: true,
          },
          {
            id: 'c3-p2',
            text: 'However, the Safety Card explicitly lists GERD and hiatal hernia under Peppermint Contraindications; oral peppermint worsens reflux, and even volatile menthol inhalation may cause pharyngeal/mucosal irritation or subtle reflux discomfort if overly inhaled or swallowed in saliva.',
            isCorrect: true,
          },
          {
            id: 'c3-p3',
            text: 'The pharmacist must evaluate inhalation separately from oral preparations—neither falsely claiming PPIs dissolve a nasal inhaler, nor dismissing her underlying GERD/hiatal hernia history.',
            isCorrect: true,
          },
          {
            id: 'c3-p4',
            text: 'Non-pharmacologic travel measures (or alternative evaluation after checking pregnancy status and bleeding history, noting ginger can also cause mild heartburn) and strict warning never to ingest inhaler oil orally are safest.',
            isCorrect: true,
          },
          {
            id: 'c3-p5',
            text: 'Omeprazole elevates nasal pH and dissolves the metallic inhaler stick.',
            isCorrect: false,
          },
        ],
      },
      clinicalReveal: {
        verdictBadge: 'NUANCED COUNSELING • SEPARATE INHALATION FROM ORAL CAPSULES',
        verdictTone: 'caution_modified',
        correctAnswerSummary:
          'Validate the half of her argument that is pharmacologically accurate—antacids and PPIs cause premature release from swallowed ENTERIC-COATED CAPSULES, so that specific drug–formulation interaction does not occur with an inhaler—while maintaining clinical caution because GERD and hiatal hernia are listed contraindications and heavy menthol exposure/mucosal irritation or accidental oral exposure can still aggravate symptoms.',
        sourceDerivedExplanation: [
          'Patient facts preserved: 37-year-old woman; nausea during road travel; requests Peppermint Oil Inhaler; history of GERD and previously diagnosed hiatal hernia; medications: antacid PRN + recently started PPI; no known peppermint allergy.',
          'Peppermint Safety Card Contraindications list "GERD patients" and "Hiatal hernia patients"; Precautions specify "Oral peppermint may worsen reflux / heartburn — avoid if GERD" and "Avoid contact with eyes & irritated skin."',
          'Peppermint Safety Card Drug–Herbal Interactions state: "Antacids, PPIs & H₂ blockers may cause premature release from enteric-coated capsules."',
        ],
        additionalEducationalContext: [
          'Route-specific pharmacology: Enteric coatings rely on low gastric pH (<5) to remain intact until reaching the small intestine; PPIs/antacids raise gastric pH and cause early release in the stomach. An aromatic nasal inhaler bypasses gastric capsule dissolution entirely.',
          'Still, concentrated menthol vapor can irritate nasal/airway mucosa and trace swallowed menthol in saliva can relax the lower esophageal sphincter (LES) in sensitive GERD/hiatal hernia patients. Never ingest inhaler oil or apply near eyes.',
        ],
        safetyWarning:
          'Do NOT confuse oral enteric-coated capsule warnings with nasal inhalation—AND do not ignore GERD/hiatal hernia history or possible pregnancy in a 37-year-old patient.',
        keyLearningPoint:
          'Great clinical communication validates accurate patient reasoning ("you are right about enteric-coated capsules") before explaining the remaining route-specific boundaries.',
      },
      hint: 'Split her quote into TWO separate questions: (1) Does the antacid/PPI enteric-coated capsule interaction apply to an inhaler? (2) Does her GERD/hiatal hernia history still matter for safety?',
    },
    {
      id: 'case-04-breastfeeding',
      caseNumber: 'CASE 04',
      title: 'THE BREASTFEEDING MYSTERY',
      subtitle: 'Maternal Lactation vs. Pediatric Essential Oil Exposure',
      scenarioTag: 'TRAVEL • BREASTFEEDING & 11-MONTH-OLD INFANT',
      patientProfile: {
        ageSex: '30-year-old breastfeeding woman',
        complaint: 'Nausea during travel',
        trigger: 'Travel',
        duration: 'Not specified',
      },
      medicalHistory: {
        conditions: 'Currently breastfeeding an 11-month-old infant',
        allergies: 'None known',
      },
      medicationHistory: {
        medications: ['None listed'],
        additionalPlan:
          'Also plans to apply a small amount of Peppermint oil near the face of her 11-month-old child for its aroma',
      },
      patientRequest: {
        proposedProduct: 'Requested Product: Peppermint Oil Inhalation + Facial Oil Near 11-Month-Old',
        relatedProductId: 'peppermint_inhalation',
        quoteLabel: 'She asks the pharmacist:',
        patientQuote:
          '"Is it safe for me while breastfeeding? And can I use it near my baby if it\'s only for the smell?"',
      },
      decisionChallenge: {
        appropriatenessOptions: [
          'Both uses are completely safe because peppermint oil is natural and applied only for smell',
          'CRITICAL SPLIT DECISION: Applying peppermint oil near an 11-month-old infant\'s face is STRICTLY UNSAFE / CONTRAINDICATED; maternal medicinal peppermint during breastfeeding is NOT recommended without professional advice (if brief personal inhalation is cleared, keep strictly away from the baby)',
          'She should give the 11-month-old oral peppermint oil drops instead of facial application',
        ],
        correctAppropriatenessIndex: 1,
        contraindicationTags: [
          'Not recommended for young children (esp. oil preparations)',
          'Breastfeeding: medicinal use not recommended without professional advice',
          'Avoid contact with eyes & irritated skin / mucosal irritation',
          'GERD & hiatal hernia confirmed in mother',
          'Warfarin bleeding interaction',
        ],
        correctContraindicationTags: [
          'Not recommended for young children (esp. oil preparations)',
          'Breastfeeding: medicinal use not recommended without professional advice',
          'Avoid contact with eyes & irritated skin / mucosal irritation',
        ],
        precautionAndAdverseOptions: [
          'Refute "natural = harmless": concentrated menthol near an infant\'s face/nose risks skin/mucosal/eye irritation and severe infant respiratory reactions (reflex apnea/laryngospasm); maternal use lacks robust lactation safety establishment and needs medical guidance',
          'Natural essential oils cannot cause adverse effects when inhaled by babies under 1 year',
          'Only oral peppermint causes irritation; skin/facial oil on an infant has zero risk',
        ],
        correctPrecautionIndex: 0,
        interactionOptions: [
          'No maternal medications reported, though pediatric physiological vulnerability makes direct infant exposure an acute toxicological hazard',
          'Interaction between breastmilk and enteric-coated PPI capsules',
          'Interaction with felodipine in the infant',
        ],
        correctInteractionIndex: 0,
        recommendationOptions: [
          'Firmly advise AGAINST applying peppermint oil near or on her 11-month-old child; counsel that medicinal peppermint during breastfeeding is not recommended without medical advice; prioritize non-pharmacological travel strategies (acupressure bands, ventilation, forward seating) and thorough handwashing',
          'Apply a diluted peppermint oil dab right under the baby’s nostrils so both feel refreshed',
          'Recommend Hyoscyamus + Ginger Tea for both mother and infant',
        ],
        correctRecommendationIndex: 0,
        reasoningPillars: [
          {
            id: 'c4-p1',
            text: 'Distinguish maternal use from infant exposure: applying peppermint oil near an 11-month-old’s face is strictly dangerous—Peppermint Safety Card warns "Not recommended for young children (esp. oil preparations)", "oral oil not for children < 8 years", and "Avoid contact with eyes & irritated skin."',
            isCorrect: true,
          },
          {
            id: 'c4-p2',
            text: 'Educational toxicology context: concentrated menthol applied near an infant’s nose or face can trigger life-threatening reflex apnea, laryngospasm, bronchospasm, and severe mucosal/ocular burns.',
            isCorrect: true,
          },
          {
            id: 'c4-p3',
            text: 'For the breastfeeding mother herself: the Safety Card states "Pregnancy & breastfeeding: medicinal use not recommended without professional advice"; even occasional personal aromatherapy must be cleared professionally and kept strictly away from the baby (wash hands, no enclosed-car vapor exposure).',
            isCorrect: true,
          },
          {
            id: 'c4-p4',
            text: '"Natural" does NOT mean harmless: natural plants contain pharmacologically active compounds (menthol, menthone; or lethal tropane alkaloids in Hyoscyamus) capable of dose- and age-dependent toxicity.',
            isCorrect: true,
          },
          {
            id: 'c4-p5',
            text: 'Essential oils applied near an infant’s face are completely non-absorbed and therefore biologically inert.',
            isCorrect: false,
          },
        ],
      },
      clinicalReveal: {
        verdictBadge: 'FORBID INFANT EXPOSURE • CAUTION IN BREASTFEEDING',
        verdictTone: 'unsafe_reject',
        correctAnswerSummary:
          'Strictly separate the two questions: (1) NEVER apply peppermint oil near the face of an 11-month-old infant—young children and oil preparations are explicitly contraindicated and risk severe mucosal irritation and respiratory emergencies. (2) For the breastfeeding mother, medicinal peppermint use is not recommended without professional advice; non-pharmacological measures (acupressure, fresh air) are safest, and any brief personal inhalation must remain completely away from the infant.',
        sourceDerivedExplanation: [
          'Patient facts preserved: 30-year-old breastfeeding woman; nausea during travel; requests Peppermint Oil Inhaler; also plans to apply a small amount of Peppermint oil near the face of her 11-month-old child for aroma; no known allergy.',
          'Peppermint Safety Card Contraindications & Precautions: "Not recommended for young children (esp. oil preparations)", "Age restrictions: oral oil not for children < 8 years", "Avoid contact with eyes & irritated skin", "Skin & mucosal irritation", "Allergic reactions: skin rash, contact dermatitis", and "Pregnancy & breastfeeding: medicinal use not recommended without professional advice."',
        ],
        additionalEducationalContext: [
          'Pediatric toxicology context: Menthol stimulates trigeminal cold receptors in the infant nasal airway, which in infants and toddlers can precipitate reflex apnea, glottic/laryngeal spasm, acute respiratory distress, and chemical eye/skin burns.',
          'Debunking the "Natural = Safe" fallacy: Natural origin never guarantees safety—efficacy requires biological activity, and biological activity always carries potential adverse effects depending on dose, route, and patient age.',
        ],
        safetyWarning:
          'PEDIATRIC RED ALERT: Never apply peppermint oil or mentholated oils on or near the face, nostrils, or chest of infants and young children!',
        keyLearningPoint:
          'Natural ≠ Harmless. A pharmacist must firmly protect vulnerable populations (especially infants) while respectfully educating mothers on route- and age-specific safety.',
      },
      hint: 'Evaluate TWO separate patients here—the 30-year-old breastfeeding mother AND the 11-month-old infant—plus debunk the myth that "natural" equals zero adverse effects.',
    },
  ],

  finalBoss: {
    id: 'boss-triple-risk',
    title: 'FINAL BOSS — THE POLYPHARMACY LABYRINTH',
    subtitle: 'Grand Finale Clinical Synthesis • All 3 Products Under Pressure',
    patientSummary:
      '68-year-old male preparing for a long international cruise and flight trip, requesting an herbal anti-nausea product before departure.',
    conditions: [
      'Narrow-angle glaucoma',
      'Benign prostatic hypertrophy (urinary hesitancy)',
      'Atrial fibrillation (cardiac arrhythmia)',
      'GERD with hiatal hernia',
      'Type 2 diabetes',
    ],
    medications: [
      'Warfarin (anticoagulant)',
      'Omeprazole (PPI)',
      'Metformin (diabetes medicine)',
      'Ibuprofen PRN (NSAID for knee pain)',
      'Pseudoephedrine (sympathomimetic carried for flight ear pressure)',
    ],
    patientPrompt:
      '"My neighbor gave me dried Hyoscyamus + Ginger Tea, or I also brought Ginger Capsules and Peppermint Oil Capsules/Inhaler. Which one should I take for my trip?"',
    productHazards: [
      {
        productId: 'hyoscyamus_ginger_tea',
        productName: 'Product 01: Hyoscyamus + Ginger Tea',
        hazardOptions: [
          'Safe if steeped gently for 2 minutes',
          'EXTREME DANGER: Narrow-angle glaucoma, urinary retention/BPH, cardiac arrhythmias, elderly toxicity, AND theoretical tachycardia with pseudoephedrine (+ bleeding risk from ginger)',
          'Only mildly irritating to the throat',
        ],
        correctHazardIndex: 1,
        explanation:
          'Hyoscyamus is catastrophically contraindicated across FOUR patient factors (narrow-angle glaucoma ↑ IOP, urinary retention/BPH, cardiac arrhythmias, elderly ↑ toxicity) plus theoretical tachycardia with pseudoephedrine (sympathomimetic), on top of unsupervised tea toxicity and ginger-warfarin bleeding!',
      },
      {
        productId: 'ginger_capsules',
        productName: 'Product 02: Ginger Capsules',
        hazardOptions: [
          'Safe first-line supplement with zero drug interactions',
          'HIGH RISK: Warfarin + Ibuprofen additive bleeding risk, Metformin ↑ hypoglycemia risk, plus potential heartburn worsening his GERD',
          'Only causes dilated pupils and dry mouth',
        ],
        correctHazardIndex: 1,
        explanation:
          'Ginger interacts with his Warfarin (↑ bleeding risk), Ibuprofen NSAID (additional bleeding risk), and Metformin (↑ risk of low blood sugar), while potentially aggravating GERD with heartburn.',
      },
      {
        productId: 'peppermint_inhalation',
        productName: 'Product 03: Peppermint Oil (Capsules / Inhalation)',
        hazardOptions: [
          'Oral capsules work extra smoothly when taken with Omeprazole',
          'CONTRAINDICATED / CAUTION: GERD & hiatal hernia are explicit contraindications; Omeprazole (PPI) causes premature gastric release from enteric-coated oral capsules, and even inhalation requires GERD caution',
          'Increases intraocular pressure via muscarinic blockade',
        ],
        correctHazardIndex: 1,
        explanation:
          'GERD and hiatal hernia are explicit contraindications on the Peppermint Safety Card, and his Omeprazole (PPI) causes premature release from oral enteric-coated peppermint capsules. Even aromatic inhalation warrants reflux caution rather than casual endorsement.',
      },
    ],
    finalDecisionOptions: [
      'HOLD ALL THREE HERBAL REMEDIES — Explain every product’s specific risks, recommend non-pharmacologic travel measures (acupressure wristbands, hydration, cool air, horizon gaze), and refer to his physician/cardiologist/ophthalmologist for an individually cleared antiemetic',
      'Recommend low-dose Hyoscyamus + Ginger Tea since scopolamine works best for cruises',
      'Recommend Ginger Capsules with extra ibuprofen for travel comfort',
      'Recommend swallowing enteric-coated Peppermint Oil Capsules together with Omeprazole',
    ],
    correctFinalDecisionIndex: 0,
    defensePillars: [
      {
        id: 'boss-p1',
        text: 'Hyoscyamus + Ginger Tea violates glaucoma, BPH/urinary retention, atrial fibrillation, elderly age, pseudoephedrine interaction, AND unsupervised tea toxicity.',
        isCorrect: true,
      },
      {
        id: 'boss-p2',
        text: 'Ginger Capsules violate his warfarin + ibuprofen bleeding profile and metformin hypoglycemia precautions.',
        isCorrect: true,
      },
      {
        id: 'boss-p3',
        text: 'Peppermint conflicts with GERD/hiatal hernia, and Omeprazole compromises oral enteric-coated capsules.',
        isCorrect: true,
      },
      {
        id: 'boss-p4',
        text: 'Being a good pharmacist means knowing when NOT to recommend an herbal product—prioritizing non-pharmacologic care and physician referral.',
        isCorrect: true,
      },
      {
        id: 'boss-p5',
        text: 'Natural plant teas are safe to test once aboard the cruise ship without medical clearance.',
        isCorrect: false,
      },
    ],
    masterExplanation:
      'This Grand Finale exemplifies the core philosophy of clinical pharmacognosy: ALL THREE herbal products pose unacceptable risks across this patient’s complex medical and medication profile. Recommending "none of the above" plus safe non-pharmacologic measures and targeted physician referral saves the patient from hemorrhage, hypoglycemia, severe reflux, or an acute anticholinergic/glaucoma/arrhythmic crisis.',
    sourceNote:
      'All contraindications, side effects, precautions, and interactions come directly from the Ginger, Peppermint, and Hyoscyamus Safety First Cards.',
    educationalContextNote:
      'Original Grand Finale Synthesis Case created for the competition by combining multiple clinical rules from the three Safety First Cards.',
    hint: 'Check every single one of his 5 conditions and 5 medications against the 3 Safety First Cards—can ANY oral or unsupervised herbal product pass safely?',
  },
};
