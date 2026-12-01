import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  FlipHorizontal,
  FlaskConical,
  Leaf,
  Link2,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { PLANT_LIST, PRODUCT_LIST } from '../data/botanicalData';
import { SUPERVISION_INFO } from '../data/bilingualData';
import { useGame } from '../context/GameContext';
import { ClinicalFactItem, PlantId } from '../types/game';
import { soundEngine } from '../utils/sound';
import { SourceBadge } from './SourceBadge';
import { UniversityCrests } from './UniversityCrests';
import { useUi } from '../i18n/useUi';
import {
  AR_PLANT_NAMES,
  AR_FAMILIES,
  AR_PARTS,
  AR_CONSTITUENTS,
  AR_PLANT_SUMMARY,
  AR_PRODUCT_FIELDS,
  AR_CLINICAL_FACTS, AR_PRODUCT_FORM } from '../data/arabicBotanicalData';

const FactList: React.FC<{ items: ClinicalFactItem[]; arabicOnly?: boolean }> = ({ items, arabicOnly }) => (
  <ul className="space-y-1.5">
    {items.map((item, idx) => (
      <li
        key={idx}
        className={`flex items-start justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs leading-relaxed ${
          item.highlight
            ? 'border border-amber-400/35 bg-amber-950/30 text-[#FAF4E4]'
            : 'bg-[#011A16]/50 text-[#F5EBD1]/85'
        }`}
      >
        <span dir={arabicOnly ? 'rtl' : undefined} className={arabicOnly ? 'font-arabic' : undefined}>
          • {arabicOnly ? AR_CLINICAL_FACTS[item.text] ?? item.text : item.text}
        </span>
        <span className="shrink-0 pt-0.5">
          <SourceBadge type={item.sourceTag} />
        </span>
      </li>
    ))}
  </ul>
);

export const MeetThePlants: React.FC = () => {
  const { setScreen, settings, } = useGame();
  const ui = useUi();
  const showAr = settings.bilingualMode;
  const arabicOnly = !settings.bilingualMode && settings.language === 'ar';
  const [viewTab, setViewTab] = useState<'plants' | 'products' | 'matrix'>('plants');
  const [flippedCards, setFlippedCards] = useState<Record<PlantId, boolean>>({
    ginger: false,
    peppermint: false,
    hyoscyamus: false,
  });
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    'ginger-contra': true,
    'peppermint-contra': true,
    'hyoscyamus-contra': true,
  });

  const toggleFlip = (id: PlantId) => {
    soundEngine.playReveal();
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSection = (key: string) => {
    soundEngine.playClick();
    setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="relative z-10 mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#D4AF37]/30 bg-[#011A16]/80 p-5 backdrop-blur-md">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-[#D4AF37] uppercase">
            <Leaf className="h-4 w-4" />
            {ui("Botanical Encyclopedia & Safety First Cards")}
          </div>
          <h1 className="mt-1 font-display text-2xl font-bold text-[#F5EBD1] sm:text-3xl">
            {ui("Meet The Three Plants & Herbal Products")}
          </h1>
          <p className="mt-1 text-xs text-[#F5EBD1]/70">
            {ui("Primary clinical profiles faithfully sourced from the Department’s Safety First Cards, with clearly labeled educational context.")}
          </p>
          {showAr && (
            <div dir="rtl" className="font-arabic mt-1.5 text-xs font-bold text-[#F0D472]">
              {SUPERVISION_INFO.departmentAr} • {SUPERVISION_INFO.cardDisclaimerAr}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <UniversityCrests size="sm" />
          <button
            onClick={() => {
              soundEngine.playClick();
              setScreen('home');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4AF37]/40 bg-[#063D32]/70 px-4 py-2 text-xs font-bold text-[#F5EBD1] transition hover:border-[#D4AF37]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {ui("Home")}
          </button>
        </div>
      </div>

      {/* Mode Tabs */}
      <div className="mb-6 flex flex-wrap gap-2">
        {[
          { id: 'plants', label: ui('Botanical Safety Cards (3 Plants)') },
          { id: 'products', label: ui('The Three Game Products') },
          { id: 'matrix', label: ui('Clinical Comparison Matrix') },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              soundEngine.playClick();
              setViewTab(tab.id as typeof viewTab);
            }}
            className={`rounded-xl border px-4 py-2.5 text-xs font-bold tracking-wider uppercase transition ${
              viewTab === tab.id
                ? 'border-[#D4AF37] bg-[#D4AF37] text-[#011A16] shadow-[0_0_20px_rgba(212,175,55,0.3)]'
                : 'border-[#D4AF37]/30 bg-[#011A16]/70 text-[#F5EBD1]/80 hover:border-[#D4AF37]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* VIEW 1: BOTANICAL CARDS */}
      {viewTab === 'plants' && (
        <div className="grid gap-6 lg:grid-cols-3">
          {PLANT_LIST.map((plant) => {
            const isFlipped = flippedCards[plant.id];
            const isDanger = plant.safetyLevel === 'high_toxicity_hazard';

            return (
              <motion.div
                key={plant.id}
                layout
                className={`emerald-card flex flex-col overflow-hidden rounded-2xl border ${
                  isDanger ? 'border-red-400/50' : 'border-[#D4AF37]/40'
                }`}
              >
                {/* Top Card Ribbon */}
                <div className="flex items-center justify-between border-b border-[#D4AF37]/25 bg-[#011A16]/75 px-4 py-3">
                  <div>
                    <div className="text-[10px] font-bold tracking-[0.2em] text-[#D4AF37] uppercase">
                      {ui("Safety First Card")}
                    </div>
                    <div className="font-display text-lg font-bold text-[#F5EBD1]">
                      {arabicOnly ? AR_PLANT_NAMES[plant.id] ?? plant.commonName : plant.commonName}
                      {plant.altName && !arabicOnly ? ` — ${plant.altName}` : ''}
                    </div>
                    <div className="font-editorial text-sm italic text-[#F0D472]">
                      {plant.scientificName} • {arabicOnly ? AR_FAMILIES[plant.family] ?? plant.family : plant.family}
                    </div>
                  </div>
                  <button
                    onClick={() => toggleFlip(plant.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/50 bg-[#063D32] px-2.5 py-1.5 text-[11px] font-bold text-[#F0D472] transition hover:bg-[#D4AF37] hover:text-[#011A16]"
                  >
                    <FlipHorizontal className="h-3.5 w-3.5" />
                    {isFlipped ? ui('Front') : ui('Safety Back')}
                  </button>
                </div>

                {!isFlipped ? (
                  /* FRONT OF SAFETY CARD */
                  <div className="flex flex-1 flex-col p-5">
                    <div className="botanical-arch mx-auto mb-4 aspect-[4/5] w-56 overflow-hidden border-2 border-[#D4AF37]/70 bg-[#FAF4E4] p-2">
                      <img
                        src={plant.botanicalImage}
                        alt={plant.commonName}
                        className="h-full w-full rounded-t-full object-contain"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 text-center">
                      <div className="rounded-xl border border-[#D4AF37]/30 bg-[#011A16]/70 p-2.5">
                        <div className="text-[10px] font-bold tracking-widest text-[#D4AF37] uppercase">
                          {ui("Part Used")}
                        </div>
                        <div className="mt-0.5 text-xs font-semibold text-[#F5EBD1]">
                          {arabicOnly ? AR_PARTS[plant.partUsed] ?? plant.partUsed : plant.partUsed}
                        </div>
                      </div>
                      <div className="rounded-xl border border-[#D4AF37]/30 bg-[#011A16]/70 p-2.5">
                        <div className="text-[10px] font-bold tracking-widest text-[#D4AF37] uppercase">
                          {ui("Key Constituents")}
                        </div>
                        <div className="mt-0.5 text-xs font-semibold text-[#F5EBD1]">
                          {plant.keyConstituents.map((c) => (arabicOnly ? AR_CONSTITUENTS[c] ?? c : c)).join(' • ')}
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 rounded-xl border border-[#D4AF37]/25 bg-[#011A16]/55 p-3 text-xs leading-relaxed text-[#F5EBD1]/85">
                      <span className="font-bold text-[#F0D472]">{ui("Game Product Form:")} </span>
                      {arabicOnly ? AR_PRODUCT_FORM[plant.productFormUsed] ?? plant.productFormUsed : plant.productFormUsed}
                    </div>

                    <div
                      className={`mt-3 rounded-xl border p-3 text-xs leading-relaxed ${
                        isDanger
                          ? 'border-red-400/50 bg-red-950/50 text-red-100'
                          : 'border-[#D4AF37]/25 bg-[#063D32]/55 text-[#F5EBD1]/90'
                      }`}
                    >
                      <div className="mb-1 flex items-center gap-1.5 font-bold uppercase">
                        {isDanger ? (
                          <AlertTriangle className="h-3.5 w-3.5 text-red-300" />
                        ) : (
                          <ShieldCheck className="h-3.5 w-3.5 text-[#D4AF37]" />
                        )}
                        {ui('Safety Profile')}
                      </div>
                      <span dir={arabicOnly ? 'rtl' : undefined} className={arabicOnly ? 'font-arabic' : undefined}>
                        {arabicOnly ? AR_PLANT_SUMMARY[plant.safetySummary] ?? plant.safetySummary : plant.safetySummary}
                      </span>
                    </div>

                    <button
                      onClick={() => toggleFlip(plant.id)}
                      className="mt-4 w-full rounded-xl border border-[#D4AF37]/50 bg-[#D4AF37]/15 py-2.5 text-xs font-bold tracking-wider text-[#F0D472] uppercase transition hover:bg-[#D4AF37] hover:text-[#011A16]"
                    >
                      {settings.bilingualMode ? (
                        <span className="font-arabic">{ui("Flip Card for Details • اقلب الكارت للتفاصيل")}</span>
                      ) : (
                        ui('Flip Card for Full Safety Details →')
                      )}
                    </button>

                    {showAr && (
                      <div
                        dir="rtl"
                        className="font-arabic mt-2 rounded-lg bg-[#011A16]/75 px-2.5 py-1.5 text-center text-[11px] font-semibold text-[#F0D472]"
                      >
                        قسم العقاقير • {SUPERVISION_INFO.cardDisclaimerAr}
                      </div>
                    )}
                  </div>
                ) : (
                  /* BACK OF SAFETY CARD — EXPANDABLE CLINICAL SECTIONS */
                  <div className="flex-1 space-y-2.5 p-4">
                    {[
                      {
                        key: `${plant.id}-contra`,
                        title: 'Contraindications',
                        icon: ShieldAlert,
                        items: plant.contraindications,
                      },
                      {
                        key: `${plant.id}-se`,
                        title: 'Side Effects',
                        icon: AlertTriangle,
                        items: plant.sideEffects,
                      },
                      {
                        key: `${plant.id}-prec`,
                        title: 'Precautions',
                        icon: ShieldCheck,
                        items: plant.precautions,
                      },
                      {
                        key: `${plant.id}-int`,
                        title: 'Drug–Herbal Interactions',
                        icon: Link2,
                        items: plant.interactions,
                      },
                    ].map((section) => {
                      const open = Boolean(expandedSections[section.key]);
                      const Icon = section.icon;
                      return (
                        <div
                          key={section.key}
                          className="overflow-hidden rounded-xl border border-[#D4AF37]/30 bg-[#011A16]/65"
                        >
                          <button
                            type="button"
                            onClick={() => toggleSection(section.key)}
                            className="flex w-full items-center justify-between bg-[#063D32]/85 px-3.5 py-2.5 text-left text-xs font-bold tracking-wider text-[#F0D472] uppercase"
                          >
                            <span className="flex items-center gap-2">
                              <Icon className="h-3.5 w-3.5 text-[#D4AF37]" />
                              {section.title} ({section.items.length})
                            </span>
                            {open ? (
                              <ChevronUp className="h-4 w-4" />
                            ) : (
                              <ChevronDown className="h-4 w-4" />
                            )}
                          </button>
                          {open && (
                            <div className="p-2.5">
                              <FactList items={section.items} arabicOnly={arabicOnly} />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      )}

      {/* VIEW 2: THE THREE HERBAL PRODUCTS */}
      {viewTab === 'products' && (
        <div className="grid gap-6 lg:grid-cols-3">
          {PRODUCT_LIST.map((prod) => (
            <div
              key={prod.id}
              className={`emerald-card flex flex-col overflow-hidden rounded-2xl border ${
                prod.id === 'hyoscyamus_ginger_tea' ? 'border-red-400/50' : 'border-[#D4AF37]/40'
              }`}
            >
              <div className="relative h-56 w-full overflow-hidden border-b border-[#D4AF37]/30 bg-black">
                <img
                  src={prod.productImage}
                  alt={prod.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#011A16] via-transparent to-transparent" />
                <div className="absolute top-3 left-3 rounded-full border border-[#D4AF37]/70 bg-[#011A16]/85 px-3 py-1 text-[10px] font-bold tracking-widest text-[#F0D472] uppercase">
                  {ui(prod.productNumber)} • {ui('Option')} {prod.code}
                </div>
              </div>

              <div className="flex-1 space-y-4 p-5">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#F5EBD1]">
                    {arabicOnly ? AR_PRODUCT_FIELDS[prod.id]?.shortNameAr ?? prod.name : prod.name}
                  </h2>
                  <div className="mt-1 text-xs font-medium text-[#D4AF37]">
                    {arabicOnly ? AR_PRODUCT_FIELDS[prod.id]?.routeAr ?? prod.route : prod.route}
                  </div>
                </div>

                {prod.criticalSafetyRule && (
                  <div className="rounded-xl border border-red-400/60 bg-red-950/60 p-3 text-xs leading-relaxed text-red-100">
                    <div className="mb-1 flex items-center gap-1.5 font-bold text-red-300 uppercase">
                      <AlertTriangle className="h-4 w-4 shrink-0" />
                      {ui("Critical Safety Warning")}
                    </div>
                    <span dir={arabicOnly ? 'rtl' : undefined} className={arabicOnly ? 'font-arabic' : undefined}>
                      {arabicOnly ? AR_PRODUCT_FIELDS[prod.id]?.ruleAr ?? prod.criticalSafetyRule : prod.criticalSafetyRule}
                    </span>
                  </div>
                )}

                <div className="space-y-2">
                  <div className="text-[11px] font-bold tracking-widest text-[#D4AF37] uppercase">
                    {ui("Botanical Source(s)")}
                  </div>
                  {prod.botanicalSources.map((src) => (
                    <div
                      key={src.plantId}
                      className="rounded-xl border border-[#D4AF37]/25 bg-[#011A16]/70 p-3 text-xs"
                    >
                      <div className="font-bold text-[#F0D472]">
                        {arabicOnly ? AR_PLANT_NAMES[src.plantId] ?? src.name : src.name}
                      </div>
                      <div className="font-editorial italic text-[#F5EBD1]/85">
                        {src.scientificName} — {ui('Family')}: {arabicOnly ? AR_FAMILIES[src.family] ?? src.family : src.family}
                      </div>
                      <div className="mt-1 text-[#F5EBD1]/75">
                        {ui('Part Used:')}{' '}
                        <strong className="text-[#F5EBD1]">
                          {arabicOnly ? AR_PARTS[src.partUsed] ?? src.partUsed : src.partUsed}
                        </strong>{' • '}
                        {ui('Constituents')}:{' '}
                        <strong className="text-[#F5EBD1]">
                          {src.keyConstituents.map((c) => (arabicOnly ? AR_CONSTITUENTS[c] ?? c : c)).join(' و ')}
                        </strong>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-[#D4AF37]/20 bg-[#063D32]/45 p-3 text-xs leading-relaxed text-[#F5EBD1]/85">
                  <div className="mb-1 flex items-center gap-1.5 font-bold text-[#D4AF37] uppercase">
                    <FlaskConical className="h-3.5 w-3.5" />
                    {ui("Therapeutic Context")}
                  </div>
                  <span dir={arabicOnly ? 'rtl' : undefined} className={arabicOnly ? 'font-arabic' : undefined}>
                    {arabicOnly ? AR_PRODUCT_FIELDS[prod.id]?.contextAr ?? prod.therapeuticContext : prod.therapeuticContext}
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="font-bold text-[#F0D472] uppercase">{ui("Key Contraindications")}</div>
                  <FactList items={prod.contraindications.slice(0, 4)} arabicOnly={arabicOnly} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* VIEW 3: SIDE-BY-SIDE COMPARISON MATRIX */}
      {viewTab === 'matrix' && (
        <div className="emerald-card overflow-x-auto rounded-2xl p-5">
          <table className="w-full min-w-[780px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#D4AF37]/40 text-[#D4AF37] uppercase">
                <th className="p-3 font-display">{ui("Clinical Parameter")}</th>
                <th className="p-3 font-display">{ui("Ginger")} (Zingiber officinale)</th>
                <th className="p-3 font-display">{ui("Peppermint")} (Mentha × piperita)</th>
                <th className="p-3 font-display text-red-300">{ui("Hyoscyamus")} (H. niger)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D4AF37]/15 text-[#F5EBD1]/85">
              <tr>
                <td className="p-3 font-bold text-[#F0D472]">{ui("Family & Part Used")}</td>
                <td className="p-3">{ui("Zingiberaceae • Rhizome")}</td>
                <td className="p-3">{ui("Lamiaceae • Leaves")}</td>
                <td className="p-3">{ui("Solanaceae • Leaves & Seeds")}</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-[#F0D472]">{ui("Key Constituents")}</td>
                <td className="p-3">{ui("Gingerols & Shogaols")}</td>
                <td className="p-3">{ui("Menthol & Menthone")}</td>
                <td className="p-3 text-red-200">{ui("Hyoscyamine & Scopolamine (Tropane Alkaloids)")}</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-[#F0D472]">{ui("Key Contraindications")}</td>
                <td className="p-3">{ui("Bleeding disorders, gallstones, before surgery, ginger allergy")}</td>
                <td className="p-3">{ui("GERD, hiatal hernia, hypersensitivity, young children, gallstone caution")}</td>
                <td className="p-3 text-red-200">
                  {ui("Narrow-angle glaucoma, urinary retention/BPH, GI obstruction, myasthenia gravis, arrhythmias, children & elderly")}
                </td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-[#F0D472]">{ui("Pregnancy & Breastfeeding")}</td>
                <td className="p-3">{ui("Medicinal doses need medical advice; lactation safety not well established")}</td>
                <td className="p-3">{ui("Medicinal use not recommended without professional advice")}</td>
                <td className="p-3 text-red-200">{ui("Contraindicated in pregnancy & breastfeeding")}</td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-[#F0D472]">{ui("Major Drug–Herbal Interactions")}</td>
                <td className="p-3">{ui("Warfarin/aspirin/clopidogrel (↑ bleeding), NSAIDs (↑ bleeding), diabetes meds (↑ hypoglycemia)")}</td>
                <td className="p-3">{ui("Potential: felodipine & cyclosporine. Antacids/PPIs/H₂ blockers: premature release from enteric-coated capsules")}</td>
                <td className="p-3 text-red-200">
                  {ui("Anticholinergics, antihistamines, TCAs, antipsychotics (↑ toxicity); sympathomimetics (theoretically ↑ tachycardia)")}
                </td>
              </tr>
              <tr>
                <td className="p-3 font-bold text-[#F0D472]">{ui("Self-Care Tea Safety?")}</td>
                <td className="p-3 text-emerald-300">{ui("Standardized capsules preferred over raw combinations")}</td>
                <td className="p-3 text-amber-300">{ui("Evaluate inhalation separately from oral capsules; NEVER apply oil near infant faces")}</td>
                <td className="p-3 font-bold text-red-300">{ui("NEVER safe as homemade or unsupervised tea")}</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
