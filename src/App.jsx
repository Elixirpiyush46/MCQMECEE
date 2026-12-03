import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  auth,
  db,
  signInWithGoogle,
  signOutUser,
  onAuthStateChanged,
  isAdminUser
} from './firebase';
import { 
  BookOpen, Brain, PlusCircle, BarChart3, CheckCircle, XCircle, 
  Sparkles, ChevronRight, Clock, ShieldAlert, BookMarked, Search, 
  FilePlus, RefreshCw, Trash2, Download, Upload, AlertCircle, Award, Zap, Play, RotateCcw, Moon, Sun, Key, Flame, EyeOff, Bookmark
} from 'lucide-react';
import { PYQ_SETS } from './pastQuestionsData';
import questionBankData from './questionbank.json';
import FlagQuestionModal from './FlagQuestionModal';
import AdminFlaggedTab from './AdminFlaggedTab';
import PastYearQuestionsTab from './PastYearQuestionsTab';
import {
  addDoc,
  arrayRemove,
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc
} from 'firebase/firestore';
// --- SUBJECT DEFINITIONS WITH MECEE PG WEIGHTAGE ---
const SUBJECT_CATEGORIES = {
  BASIC_SCIENCES: "Basic Medical Sciences",
  CLINICAL: "Clinical Subjects",
  CPD: "CPD & Health Management"
};

const SUBJECTS = [
  // Basic Sciences (75 Marks)
  { id: 'anatomy', name: 'Anatomy', category: SUBJECT_CATEGORIES.BASIC_SCIENCES, weight: 12, icon: '🦴' },
  { id: 'physiology', name: 'Physiology', category: SUBJECT_CATEGORIES.BASIC_SCIENCES, weight: 12, icon: '⚡' },
  { id: 'pathology', name: 'Pathology', category: SUBJECT_CATEGORIES.BASIC_SCIENCES, weight: 10, icon: '🔬' },
  { id: 'pharmacology', name: 'Pharmacology', category: SUBJECT_CATEGORIES.BASIC_SCIENCES, weight: 10, icon: '💊' },
  { id: 'biochemistry', name: 'Biochemistry', category: SUBJECT_CATEGORIES.BASIC_SCIENCES, weight: 8, icon: '🧪' },
  { id: 'microbiology', name: 'Microbiology', category: SUBJECT_CATEGORIES.BASIC_SCIENCES, weight: 8, icon: '🧫' },
  { id: 'community_med', name: 'Community Medicine & Research', category: SUBJECT_CATEGORIES.BASIC_SCIENCES, weight: 10, icon: '📊' },
  { id: 'forensic', name: 'Forensic Medicine', category: SUBJECT_CATEGORIES.BASIC_SCIENCES, weight: 5, icon: '⚖️' },
  
  // Clinical Subjects (115 Marks)
  { id: 'medicine', name: 'Internal Medicine & Allied', category: SUBJECT_CATEGORIES.CLINICAL, weight: 18, icon: '🩺' },
  { id: 'surgery', name: 'General Surgery & Allied', category: SUBJECT_CATEGORIES.CLINICAL, weight: 17, icon: '🔪' },
  { id: 'obgyn', name: 'Obstetrics & Gynecology', category: SUBJECT_CATEGORIES.CLINICAL, weight: 12, icon: '🤱' },
  { id: 'pediatrics', name: 'Pediatrics', category: SUBJECT_CATEGORIES.CLINICAL, weight: 12, icon: '👶' },
  { id: 'orthopedics', name: 'Orthopedics', category: SUBJECT_CATEGORIES.CLINICAL, weight: 10, icon: '🦾' },
  { id: 'ent', name: 'ENT', category: SUBJECT_CATEGORIES.CLINICAL, weight: 10, icon: '👂' },
  { id: 'ophthalmology', name: 'Ophthalmology', category: SUBJECT_CATEGORIES.CLINICAL, weight: 7, icon: '👁️' },
  { id: 'anesthesia', name: 'Anesthesiology', category: SUBJECT_CATEGORIES.CLINICAL, weight: 7, icon: '💉' },
  { id: 'psychiatry', name: 'Psychiatry', category: SUBJECT_CATEGORIES.CLINICAL, weight: 7, icon: '🧠' },
  { id: 'radiology', name: 'Radiology', category: SUBJECT_CATEGORIES.CLINICAL, weight: 7, icon: '🩻' },
  { id: 'dermatology', name: 'Dermatology', category: SUBJECT_CATEGORIES.CLINICAL, weight: 7, icon: '🧴' },
  // CPD & Health Management (10 Marks)
  { id: 'cpd', name: 'Medical Ethics, Patient Safety & BCLS', category: SUBJECT_CATEGORIES.CPD, weight: 10, icon: '🏥' }
];

// --- INITIAL HIGH-YIELD QUESTION BANK ---
// Permanent seed bank: public/questionBank.json is fetched at startup and merged in (silently skipped if missing).
const mergeSeed = (base, seed, deletedIds = [], withStem = false) => {
  const ids = new Set(base.map(x => x.id));
  const stems = new Set(withStem ? base.map(x => String(x.stem).trim().toLowerCase()) : []);
  const extra = (Array.isArray(seed) ? seed : []).filter(x =>
    x && !ids.has(x.id) && !deletedIds.includes(x.id) && !(withStem && stems.has(String(x.stem).trim().toLowerCase())));
  return [...base, ...extra];
};

const INITIAL_QUESTIONS = [
  {
    id: 'q-1',
    subject: 'Internal Medicine & Allied',
    stem: 'A 58-year-old male with a history of chronic alcoholism presents with confusion, ataxia, and ophthalmoplegia. Which of the following must be administered BEFORE giving intravenous dextrose to prevent irreversible neurological damage?',
    options: ['Pyridoxine (Vitamin B6)', 'Thiamine (Vitamin B1)', 'Cyanocobalamin (Vitamin B12)', 'Folic Acid'],
    correctIndex: 1,
    explanation: 'Wernicke encephalopathy presents with the classic triad of confusion, ataxia, and ophthalmoplegia due to Thiamine (Vitamin B1) deficiency. Administering glucose before thiamine rapidly depletes remaining thiamine stores needed for pyruvate dehydrogenase, precipitating acute fatal Wernicke-Korsakoff syndrome.',
    distractors: {
      0: 'Pyridoxine (B6) deficiency causes peripheral neuropathy and sideroblastic anemia, typically associated with Isoniazid therapy.',
      2: 'Vitamin B12 deficiency leads to subacute combined degeneration of the spinal cord and megaloblastic anemia over months/years.',
      3: 'Folic acid deficiency causes megaloblastic anemia without neurological symptoms.'
    }
  },
  {
    id: 'q-2',
    subject: 'Pediatrics',
    stem: 'A 3-year-old boy is brought to the emergency department in Kathmandu with high-grade fever, muffled "hot-potato" voice, drooling, and sitting in a tripod position. Auscultation reveals inspiratory stridor. What is the most appropriate immediate next step in management?',
    options: ['Throat examination using a tongue depressor', 'Immediate lateral neck X-ray in the radiology suite', 'Securing the airway in the operating room', 'Nebulized racemic epinephrine and oral dexamethasone'],
    correctIndex: 2,
    explanation: 'The clinical presentation is classic for Acute Epiglottitis (commonly caused by H. influenzae type b in unvaccinated children). Securing the airway in a controlled setting (OR) with anesthesia and ENT backup is the absolute priority.',
    distractors: {
      0: 'Visualizing the pharynx with a tongue depressor can trigger fatal laryngospasm and complete airway obstruction.',
      1: 'Never send an unstable child with suspected epiglottitis away from direct resuscitation supervision for imaging.',
      3: 'Nebulized epinephrine and dexamethasone are first-line for Viral Croup (Laryngotracheobronchitis), not bacterial epiglottitis.'
    }
  },
  {
    id: 'q-3',
    subject: 'Obstetrics & Gynecology',
    stem: 'A 28-year-old primigravida at 36 weeks of gestation presents with BP 160/110 mmHg, severe headache, and epigastric pain. While receiving intravenous Magnesium Sulfate, her deep tendon reflexes disappear and respiratory rate drops to 8 breaths/min. What is the specific antidote?',
    options: ['Naloxone', 'Calcium Gluconate', 'Flumazenil', 'Protamine Sulfate'],
    correctIndex: 1,
    explanation: 'Loss of patellar reflexes (occurring at Mg levels 8–10 mEq/L) followed by respiratory depression (12–15 mEq/L) are hallmark signs of Magnesium Sulfate toxicity. The immediate antidote is 10 mL of 10% Calcium Gluconate given slowly IV.',
    distractors: {
      0: 'Naloxone is a competitive opioid receptor antagonist used for opioid overdose.',
      2: 'Flumazenil is a GABA-A receptor antagonist used for benzodiazepine toxicity.',
      3: 'Protamine sulfate reverses unfractionated heparin anticoagulation.'
    }
  },
  {
    id: 'q-4',
    subject: 'General Surgery & Allied',
    stem: 'A 45-year-old female presents with right upper quadrant pain, fever with chills, and jaundice. On examination, she is hypotensive (BP 80/50 mmHg) and lethargic. What is this pentad of clinical findings known as?',
    options: ['Charcot triad', 'Reynolds pentad', 'Murphy sign', 'Courvoisier law'],
    correctIndex: 1,
    explanation: 'Acute suppurative (ascending) cholangitis classically presents with Charcot triad (fever, RUQ pain, jaundice). When septic shock (hypotension) and altered mental status are added, it is termed Reynolds pentad, requiring urgent biliary decompression.',
    distractors: {
      0: 'Charcot triad includes only fever, RUQ pain, and jaundice without shock or CNS depression.',
      2: 'Murphy sign is inspiratory arrest during deep palpation of the RUQ, indicative of acute cholecystitis.',
      3: 'Courvoisier law states that a palpable, non-tender gallbladder in a jaundiced patient is unlikely to be due to gallstones (suggests periampullary malignancy).'
    }
  },
  {
    id: 'q-5',
    subject: 'Pathology',
    stem: 'A biopsy of an enlarged, painless cervical lymph node from a 24-year-old male reveals large binucleated cells with prominent eosinophilic nucleoli surrounded by a clear halo ("owl-eye" appearance). These cells typically stain positive for which immunohistochemical markers?',
    options: ['CD15 and CD30', 'CD20 and BCL-2', 'CD3 and CD5', 'S-100 and HMB-45'],
    correctIndex: 0,
    explanation: 'Reed-Sternberg cells ("owl-eye" cells) are pathognomonic for Classical Hodgkin Lymphoma. They characteristically express CD15 and CD30 and are negative for CD45 and CD20.',
    distractors: {
      1: 'CD20 and BCL-2 positivity is characteristic of Follicular Lymphoma (associated with t(14;18)).',
      2: 'CD3 is a pan-T-cell marker; CD5 co-expression with CD20 is typical of CLL/SLL and Mantle Cell Lymphoma.',
      3: 'S-100 and HMB-45 are diagnostic markers for Malignant Melanoma.'
    }
  },
  {
    id: 'q-6',
    subject: 'Pharmacology',
    stem: 'A patient started on multidrug therapy for pulmonary tuberculosis develops numbness and tingling in a "stocking-glove" distribution in both feet. Which drug is responsible, and what is the mechanism?',
    options: ['Rifampicin – hepatic enzyme induction', 'Isoniazid – competitive inhibition of pyridoxine phosphokinase', 'Ethambutol – chelation of zinc in the optic nerve', 'Pyrazinamide – inhibition of renal uric acid excretion'],
    correctIndex: 1,
    explanation: 'Isoniazid (INH) structurally resembles pyridoxine (Vitamin B6) and inhibits pyridoxine phosphokinase, leading to depletion of active pyridoxal-5-phosphate (PLP) and causing peripheral neuropathy.',
    distractors: {
      0: 'Rifampicin causes orange-red discoloration of body secretions and potent CYP450 induction.',
      2: 'Ethambutol causes dose-dependent retrobulbar optic neuritis (loss of red-green color discrimination).',
      3: 'Pyrazinamide causes hyperuricemia, gouty arthritis, and hepatotoxicity.'
    }
  },
  {
    id: 'q-7',
    subject: 'Medical Ethics, Patient Safety & BCLS',
    stem: 'According to standard Adult Basic Cardiac Life Support (BCLS) guidelines, what is the recommended chest compression depth and rate for an unresponsive adult in cardiac arrest?',
    options: ['At least 2 inches (5 cm) at a rate of 100–120/min', '1.5 inches (4 cm) at a rate of 80–100/min', 'At least 3 inches (7.5 cm) at a rate of 120–140/min', '1 inch (2.5 cm) at a rate of 60–80/min'],
    correctIndex: 0,
    explanation: 'High-quality adult CPR requires chest compressions at a rate of 100 to 120 per minute to a depth of at least 2 inches (5 cm) but not exceeding 2.4 inches (6 cm), allowing complete chest recoil.',
    distractors: {
      1: 'Insufficient depth and rate fail to generate adequate coronary perfusion pressure.',
      2: 'Compressions deeper than 2.4 inches (6 cm) significantly increase the risk of rib fractures and internal organ trauma.',
      3: 'This depth and rate are completely inadequate for adult resuscitation.'
    }
  },
  {
    id: 'q-8',
    subject: 'Anatomy',
    stem: 'A patient sustains a fracture of the surgical neck of the humerus. Which nerve and artery are most likely to be injured together?',
    options: ['Radial nerve and profunda brachii artery', 'Axillary nerve and posterior circumflex humeral artery', 'Median nerve and brachial artery', 'Ulnar nerve and superior ulnar collateral artery'],
    correctIndex: 1,
    explanation: 'The axillary nerve and posterior circumflex humeral artery wind around the surgical neck of the humerus through the quadrangular space. Injury causes deltoid paralysis and loss of sensation over the regimental badge area.',
    distractors: {
      0: 'The radial nerve and profunda brachii artery run in the spiral (radial) groove at the mid-shaft of the humerus.',
      2: 'The median nerve and brachial artery are vulnerable in supracondylar fractures of the humerus.',
      3: 'The ulnar nerve is injured in fractures of the medial epicondyle of the humerus.'
    }
  },
  {
    id: 'q-9',
    subject: 'Community Medicine & Research',
    stem: 'A diagnostic screening test for a rare disease has a sensitivity of 95% and a specificity of 90%. If the prevalence of the disease in the population increases from 1% to 10%, how will the Positive Predictive Value (PPV) change?',
    options: ['PPV will decrease significantly', 'PPV will increase significantly', 'PPV will remain unchanged', 'Sensitivity will decrease'],
    correctIndex: 1,
    explanation: 'Positive Predictive Value (PPV) is directly proportional to disease prevalence. As prevalence increases, the proportion of true positives among all positive test results rises substantially. Sensitivity and specificity are intrinsic properties of the test and do not change with prevalence.',
    distractors: {
      0: 'Negative Predictive Value (NPV) decreases as prevalence increases, whereas PPV increases.',
      2: 'Only sensitivity and specificity remain constant across different population prevalences.',
      3: 'Sensitivity is an intrinsic characteristic of the diagnostic test independent of disease prevalence.'
    }
  },
  {
    id: 'q-10',
    subject: 'Orthopedics',
    stem: 'A 10-year-old child falls on an outstretched hand and presents with a painful, swollen elbow. Radiograph shows a displaced supracondylar fracture of the humerus. Absence of the radial pulse with a pale, cold hand indicates injury to which vessel?',
    options: ['Radial artery', 'Brachial artery', 'Subclavian artery', 'Ulnar artery'],
    correctIndex: 1,
    explanation: 'In extension-type supracondylar fractures of the humerus, the proximal humeral fragment displaces anteriorly, directly compressing or lacerating the brachial artery and median nerve (anterior interosseous branch).',
    distractors: {
      0: 'The radial artery arises distally at the cubital fossa.',
      2: 'The subclavian artery is located beneath the clavicle and is injured in clavicular/first rib trauma.',
      3: 'The ulnar artery bifurcates distal to the elbow joint.'
    }
  }
];

// --- INITIAL HIGH-YIELD ONE-LINERS & BUZZWORDS ---
const INITIAL_HIGH_YIELD = [
  {
    id: 'hy-1',
    subject: 'Pediatrics',
    topic: 'Neonatology & Respiratory',
    title: 'Viral Croup vs. Acute Epiglottitis',
    buzzwords: 'Steeple sign (Croup) vs. Thumbprint sign (Epiglottitis)',
    goldStandard: 'Clinical diagnosis; X-ray only if airway is completely stable',
    treatmentOfChoice: 'Croup: Dexamethasone + Nebulized Epinephrine | Epiglottitis: Secure airway in OR + IV Ceftriaxone',
    pearl: 'Barking seal-like cough = Parainfluenza virus type 1 (Croup). Drooling + Tripod posture + Muffled voice = H. influenzae type b (Epiglottitis).'
  },
  {
    id: 'hy-2',
    subject: 'Internal Medicine & Allied',
    topic: 'Cardiology',
    title: 'Infective Endocarditis Pearls',
    buzzwords: 'Janeway lesions (painless palms/soles), Osler nodes (painful finger pads), Roth spots (retinal hemorrhages)',
    goldStandard: 'Transesophageal Echocardiography (TEE) + 3 sets of blood cultures',
    treatmentOfChoice: 'Native valve empirical: Vancomycin + Ceftriaxone',
    pearl: 'Most common overall & acute IE cause: Staph aureus. Subacute IE: Strep viridans. IV drug abusers: Staph aureus (Tricuspid valve). Colon cancer association: Strep gallolyticus (bovis).'
  },
  {
    id: 'hy-3',
    subject: 'Obstetrics & Gynecology',
    topic: 'High-Risk Pregnancy',
    title: 'Preeclampsia & Eclampsia Management',
    buzzwords: 'BP ≥140/90 after 20 weeks + Proteinuria/End-organ damage; HELLP syndrome',
    goldStandard: '24-hour urine protein ≥300 mg or Protein/Creatinine ratio ≥0.3',
    treatmentOfChoice: 'Definitive: Delivery | Seizure prophylaxis: Pritchard regimen (MgSO4)',
    pearl: 'First sign of MgSO4 toxicity is loss of patellar deep tendon reflex. Antidote is 10 mL of 10% Calcium Gluconate IV.'
  },
  {
    id: 'hy-4',
    subject: 'General Surgery & Allied',
    topic: 'Hepatobiliary Surgery',
    title: 'Charcot Triad & Reynolds Pentad',
    buzzwords: 'Fever + RUQ Pain + Jaundice + Hypotension + Altered Sensorium',
    goldStandard: 'MRCP (diagnostic) / ERCP (diagnostic + therapeutic)',
    treatmentOfChoice: 'IV fluids + Broad-spectrum antibiotics + Urgent biliary drainage (ERCP)',
    pearl: 'Ascending cholangitis is caused by biliary obstruction (most commonly choledocholithiasis) leading to stasis and Gram-negative bacterial infection (E. coli).'
  },
  {
    id: 'hy-5',
    subject: 'Pathology',
    topic: 'Hematopathology',
    title: 'Key Translocations in Leukemias & Lymphomas',
    buzzwords: 'Auer rods (AML M3), Smudge cells (CLL), Owl-eye cells (Hodgkin)',
    goldStandard: 'Bone marrow biopsy with flow cytometry & cytogenetics',
    treatmentOfChoice: 'APL (M3): All-trans retinoic acid (ATRA) + Arsenic trioxide | CML: Imatinib',
    pearl: 't(9;22) = CML (BCR-ABL); t(15;17) = AML M3 (PML-RARA); t(8;14) = Burkitt Lymphoma (c-MYC); t(14;18) = Follicular Lymphoma (BCL-2).'
  },
  {
    id: 'hy-6',
    subject: 'Pharmacology',
    topic: 'Antidotes & Toxicology',
    title: 'Must-Know MECEE-PG Specific Antidotes',
    buzzwords: 'Pinpoint pupils + Bradypnea = Opioids; Garlic breath = Organophosphates',
    goldStandard: 'Clinical toxidrome recognition + Serum drug levels',
    treatmentOfChoice: 'Paracetamol: N-acetylcysteine | Organophosphate: Atropine + Pralidoxime',
    pearl: 'Beta-blocker overdose: Glucagon. Iron overdose: Deferoxamine. Digoxin toxicity: Digibind (Fab fragments). Methanol/Ethylene glycol: Fomepizole.'
  }
];

const SYS_PROMPT = "You are a senior medical professor preparing high-yield content for the Nepal Medical Education Commission (MECEE-PG) postgraduate entrance exam. Be accurate and exam-focused.";

const resolveSubject = (v) => {
  if (!v) return null;
  const t = String(v).toLowerCase().trim();
  const hit = SUBJECTS.find(x => x.name.toLowerCase() === t || x.id === t || x.name.toLowerCase().includes(t) || t.includes(x.name.toLowerCase().split(' ')[0]));
  return hit ? hit.name : null;
};

// Flexible bulk-import parser: accepts [..] or {questions:[..]}; answer as index (0-3) or letter (A-D) or option text
function parseQuestions(data, defaultSubject) {
  const arr = Array.isArray(data) ? data : (data?.questions || data?.mcqs || []);
  const keepIds = !Array.isArray(data) && data?.format === 'mecee-backup-v1';
  let skipped = 0;
  const out = [];
  arr.forEach((q, i) => {
    const stem = q.stem || q.question || q.q;
    let opts = q.options || q.choices;
    if (opts && !Array.isArray(opts) && typeof opts === 'object') opts = ['A', 'B', 'C', 'D'].map(k => opts[k] ?? opts[k.toLowerCase()]);
    if (!stem || !Array.isArray(opts) || opts.length !== 4 || opts.some(o => !String(o ?? '').trim())) { skipped++; return; }
    let ci = q.correctIndex ?? q.answerIndex ?? q.correct ?? q.answer;
    if (typeof ci === 'string') {
      const t = ci.trim();
      const L = 'ABCD'.indexOf(t.toUpperCase());
      ci = t.length === 1 && L >= 0 ? L : opts.findIndex(o => String(o).trim() === t);
    }
    if (!Number.isInteger(ci) || ci < 0 || ci > 3) { skipped++; return; }
    let d = q.distractors || q.whyWrong || {};
    if (Array.isArray(d)) d = Object.fromEntries(d.map((t, k) => [k, t]));
    out.push({
      id: keepIds && q.id ? String(q.id) : `imp-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`,
      subject: resolveSubject(q.subject) || defaultSubject,
      stem: String(stem).trim(),
      options: opts.map(o => String(o).trim()),
      correctIndex: ci,
      explanation: q.explanation || q.rationale || '',
      distractors: d
    });
  });
  return { out, skipped };
}

const Q_SCHEMA_PROPS = {
  stem: { type: "STRING" },
  options: { type: "ARRAY", items: { type: "STRING" } },
  correctIndex: { type: "INTEGER" },
  explanation: { type: "STRING" },
  distractor0: { type: "STRING" }, distractor1: { type: "STRING" },
  distractor2: { type: "STRING" }, distractor3: { type: "STRING" }
};
const Q_REQUIRED = ["stem", "options", "correctIndex", "explanation", "distractor0", "distractor1", "distractor2", "distractor3"];

const THEME_CSS = String.raw`
.mx-root{isolation:isolate;background:transparent!important}
.mx-root::before{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(60rem 40rem at 10% -10%,rgba(99,102,241,.18),transparent),radial-gradient(50rem 40rem at 100% 10%,rgba(236,72,153,.10),transparent),#f8fafc}
.mx-dark::before{background:radial-gradient(60rem 40rem at 10% -10%,rgba(99,102,241,.38),transparent),radial-gradient(50rem 40rem at 100% 10%,rgba(236,72,153,.22),transparent),radial-gradient(40rem 30rem at 50% 110%,rgba(6,182,212,.18),transparent),#070816}
@keyframes mxFade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.animate-fadeIn,.mx-root main>div{animation:mxFade .35s ease both}
.no-scrollbar{scrollbar-width:none}.no-scrollbar::-webkit-scrollbar{display:none}
.mx-root header{backdrop-filter:blur(14px);background:rgba(15,23,42,.85)!important}
.mx-root .bg-indigo-600{background-image:linear-gradient(135deg,#6366f1,#a855f7)}
.mx-root .bg-indigo-600:hover{filter:brightness(1.1)}
.mx-root nav .bg-indigo-600{box-shadow:0 0 18px rgba(139,92,246,.55)}
.mx-root .bg-white{backdrop-filter:blur(10px)}
.mx-root .rounded-2xl{transition:transform .2s,box-shadow .2s}
.mx-root .grid>.rounded-2xl:hover{transform:translateY(-3px);box-shadow:0 14px 34px -12px rgba(99,102,241,.45)}
.mx-root button:active{transform:scale(.98)}
.mx-blur{filter:blur(6px);user-select:none;transition:filter .25s}
.mx-dark .bg-white{background:rgba(255,255,255,.055)!important}
.mx-dark .bg-slate-50,.mx-dark .bg-slate-50\/60,.mx-dark .bg-slate-50\/70{background:rgba(255,255,255,.04)!important}
.mx-dark .bg-slate-100,.mx-dark .bg-slate-800{background:rgba(255,255,255,.09)!important}
.mx-dark button.bg-slate-900,.mx-dark div.bg-slate-900{background:rgba(255,255,255,.12)!important}
.mx-dark .border-slate-100,.mx-dark .border-slate-200,.mx-dark .border-slate-300,.mx-dark .border-slate-200\/80{border-color:rgba(255,255,255,.12)!important}
.mx-dark .text-slate-900,.mx-dark .text-slate-800{color:#f1f5f9!important}
.mx-dark .text-slate-700,.mx-dark .text-slate-600{color:#cbd5e1!important}
.mx-dark .text-slate-500{color:#94a3b8!important}
.mx-dark .bg-indigo-50,.mx-dark .bg-indigo-100,.mx-dark .bg-indigo-50\/50,.mx-dark .bg-indigo-50\/40{background:rgba(99,102,241,.18)!important}
.mx-dark .text-indigo-950,.mx-dark .text-indigo-800,.mx-dark .text-indigo-700{color:#c7d2fe!important}
.mx-dark .text-indigo-600{color:#a5b4fc!important}
.mx-dark .border-indigo-200,.mx-dark .border-indigo-300{border-color:rgba(129,140,248,.4)!important}
.mx-dark .bg-emerald-50,.mx-dark .bg-emerald-100,.mx-dark .bg-emerald-50\/70{background:rgba(16,185,129,.16)!important}
.mx-dark .text-emerald-950,.mx-dark .text-emerald-900,.mx-dark .text-emerald-800,.mx-dark .text-emerald-700{color:#6ee7b7!important}
.mx-dark .border-emerald-200,.mx-dark .border-emerald-400,.mx-dark .border-emerald-500,.mx-dark .border-emerald-200\/80{border-color:rgba(52,211,153,.45)!important}
.mx-dark .bg-rose-50,.mx-dark .bg-rose-100{background:rgba(244,63,94,.16)!important}
.mx-dark .text-rose-950,.mx-dark .text-rose-800,.mx-dark .text-rose-700{color:#fda4af!important}
.mx-dark .border-rose-200,.mx-dark .border-rose-400,.mx-dark .border-rose-500{border-color:rgba(251,113,133,.45)!important}
.mx-dark .bg-amber-50,.mx-dark .bg-amber-50\/70{background:rgba(245,158,11,.15)!important}
.mx-dark .text-amber-950,.mx-dark .text-amber-900{color:#fcd34d!important}
.mx-dark .border-amber-200,.mx-dark .border-amber-200\/80{border-color:rgba(251,191,36,.4)!important}
.mx-dark select,.mx-dark textarea,.mx-dark input:not([type=radio]):not([type=file]){background:rgba(255,255,255,.06)!important;color:#f1f5f9!important;border-color:rgba(255,255,255,.14)!important}
.mx-dark option{background:#0f172a;color:#f1f5f9}
.mx-dark ::placeholder{color:#64748b}
`;

class AppErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { err: null }; }
  static getDerivedStateFromError(err) { return { err }; }
  render() {
    if (this.state.err) return <pre style={{ padding: 16, whiteSpace: 'pre-wrap', color: '#b91c1c', background: '#fff' }}>{'App crashed:\n' + String(this.state.err?.stack || this.state.err)}</pre>;
    return this.props.children;
  }
}
const pickRandomQuestion = (pool, currentId = null) => {
  if (!pool || pool.length === 0) return null;
  if (pool.length === 1) return pool[0];

  const candidates = currentId ? pool.filter((q) => q.id !== currentId) : pool;
  const source = candidates.length > 0 ? candidates : pool;
  return source[Math.floor(Math.random() * source.length)];
};

export default function App() {
  return <AppErrorBoundary><AppInner /></AppErrorBoundary>;
}

const rawList = Array.isArray(questionBankData)
  ? questionBankData
  : Array.isArray(questionBankData?.questions)
  ? questionBankData.questions
  : [];

const DEFAULT_QUESTIONS = rawList.map((q, idx) => ({
  id: q.id || `bank-${idx + 1}`,
  subject: q.subject || 'Internal Medicine & Allied',
  stem: q.stem || q.question || '',
  options: Array.isArray(q.options) ? q.options : [],
  correctIndex: typeof q.correctIndex === 'number' ? q.correctIndex : 0,
  explanation: q.explanation || '',
  distractors: q.distractors || {}
}));

const CORE_QUESTION_IDS = new Set(DEFAULT_QUESTIONS.map((q) => String(q.id)));

function QBankBuilderTab({
  SUBJECTS,
  questions,
  qBankBanner,
  newQSubject,
  setNewQSubject,
  newQStem,
  setNewQStem,
  newQOpts,
  setNewQOpts,
  newQCorrect,
  setNewQCorrect,
  newQExplanation,
  setNewQExplanation,
  newQDistractors,
  setNewQDistractors,
  handleAddCustomQuestion,
  startEditQuestion,
  handleDeleteQuestion,
  manageableQuestions = [],
  isAdmin = false,
  canEditOrDeleteQuestion,
  showCustomQuestionsList = false,
  setShowCustomQuestionsList,
  children
}) {
  const letters = ['A', 'B', 'C', 'D'];
  const customOrImported = questions.filter(
    (q) => String(q.id).startsWith('custom-') || String(q.id).startsWith('imp-')
  );
  const visibleManageableQuestions = (manageableQuestions || []).filter(
    (q) => String(q.id).startsWith('custom-') || String(q.id).startsWith('imp-')
  );

  return (
    <div className="space-y-6">
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Manual Entry Form */}
        <form onSubmit={handleAddCustomQuestion} className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-slate-900">Add Custom MCQ to Q-Bank</h2>
            <span className="text-xs font-semibold text-slate-500">Total Stored: {questions.length}</span>
          </div>

          {qBankBanner && (
            <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs sm:text-sm font-semibold">
              {qBankBanner}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Subject</label>
            <select
              value={newQSubject}
              onChange={(e) => setNewQSubject(e.target.value)}
              className="w-full border border-slate-300 rounded-xl px-3 py-2.5 text-sm font-semibold bg-slate-50"
            >
              {SUBJECTS.map((s) => (
                <option key={s.id} value={s.name}>{s.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Clinical Stem / Question *</label>
            <textarea
              required
              rows={3}
              value={newQStem}
              onChange={(e) => setNewQStem(e.target.value)}
              placeholder="Enter clinical vignette or direct question..."
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <label className="block text-xs font-bold uppercase text-slate-600">Options & Correct Answer Selection *</label>
              <span className={`text-xs font-bold ${newQCorrect === '' ? 'text-amber-700' : 'text-emerald-700'}`}>
                {newQCorrect === '' ? 'No answer selected yet' : `Correct: Option ${letters[newQCorrect]}`}
              </span>
            </div>

            {letters.map((letter, idx) => (
              <div key={idx} className="p-3 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="correctOptionRadio"
                    checked={newQCorrect === idx}
                    onChange={() => setNewQCorrect(idx)}
                    className="w-4 h-4 text-indigo-600"
                  />
                  <span className="font-bold text-xs text-slate-700">
                    Option {letter} {newQCorrect === idx && '(Correct Answer)'}
                  </span>
                </div>
                <input
                  type="text"
                  required
                  value={newQOpts[idx]}
                  onChange={(e) => {
                    const copy = [...newQOpts];
                    copy[idx] = e.target.value;
                    setNewQOpts(copy);
                  }}
                  placeholder={`Enter text for Option ${letter}`}
                  className="w-full border border-slate-300 rounded-lg px-3 py-1.5 text-sm bg-white"
                />
                {newQCorrect !== idx && (
                  <input
                    type="text"
                    value={newQDistractors[idx]}
                    onChange={(e) => {
                      const copy = [...newQDistractors];
                      copy[idx] = e.target.value;
                      setNewQDistractors(copy);
                    }}
                    placeholder={`Optional: Why is Option ${letter} incorrect?`}
                    className="w-full border border-slate-200 rounded-lg px-3 py-1.5 text-xs bg-white text-slate-600"
                  />
                )}
              </div>
            ))}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Detailed Explanation</label>
            <textarea
              rows={2}
              value={newQExplanation}
              onChange={(e) => setNewQExplanation(e.target.value)}
              placeholder="Explain the core medical concept behind the right answer..."
              className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-sm"
          >
            Add Question to Q-Bank
          </button>
        </form>

        {/* Right Column: JSON Import / Export */}
        {children}
      </div>

      {/* Manage Custom & Uploaded Questions */}
      {/* Admin Question List: Collapsed by default until title is clicked */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4 text-left">
        <button
          type="button"
          onClick={() => setShowCustomQuestionsList((prev) => !prev)}
          className="w-full flex items-center justify-between gap-2 text-left group"
        >
          <div>
            <h3 className="text-base font-extrabold text-slate-900 group-hover:text-indigo-600 transition">
              Custom & Uploaded Questions ({visibleManageableQuestions.length})
            </h3>
            <p className="text-xs text-slate-500">
              {isAdmin
                ? (showCustomQuestionsList ? 'Click title to collapse list.' : 'Click title to view questions, open the Edit window, or Delete.')
                : (showCustomQuestionsList ? 'Click title to collapse your uploaded questions.' : 'Click title to view, edit, or delete only questions you uploaded.')}
            </p>
          </div>
          <span className="text-xs font-bold px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 shrink-0">
            {showCustomQuestionsList ? 'Hide' : 'Show'}
          </span>
        </button>

        {showCustomQuestionsList && (
          visibleManageableQuestions.length === 0 ? (
            <p className="text-xs text-slate-500 py-2">
              No manageable custom or imported questions yet.
            </p>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto pr-1 pt-2 border-t border-slate-100">
              {visibleManageableQuestions.map((q) => {
                const letters = ['A', 'B', 'C', 'D'];
                return (
                  <div
                    key={q.id}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2 text-left"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">
                          {q.subject}
                        </span>
                        <p className="text-sm font-bold text-slate-900">{q.stem}</p>
                      </div>
                      {canEditOrDeleteQuestion?.(q) && (
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => startEditQuestion(q)}
                            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteQuestion(q.id)}
                            className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white border border-rose-200 text-rose-600 hover:bg-rose-50"
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="grid sm:grid-cols-2 gap-1.5 text-xs">
                      {(q.options || []).map((opt, idx) => {
                        const isRight = q.correctIndex === idx;
                        return (
                          <div
                            key={idx}
                            className={`px-2.5 py-1.5 rounded-lg border ${
                              isRight
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-bold'
                                : 'bg-white border-slate-200 text-slate-700'
                            }`}
                          >
                            {letters[idx]}. {opt} {isRight ? '✓ (Correct)' : ''}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )
        )}
      </div>
    </div>
  );
}

function AppInner() {
  // Navigation & Global State
  const [authUser, setAuthUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState('');
  const currentUserId = authUser?.uid || '';
  const currentUserName = authUser?.displayName || 'Peer Contributor';
  const isAdmin = Boolean(authUser && isAdminUser(authUser));
  const [coreOnlyMode, setCoreOnlyMode] = useState(false);
const [flagTargetQuestion, setFlagTargetQuestion] = useState(null);
const [flaggedQuestionIds, setFlaggedQuestionIds] = useState([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setAuthUser(currentUser || null);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleGoogleSignIn = async () => {
    setAuthError('');
    try {
      await signInWithGoogle();
    } catch (err) {
      setAuthError(err?.message || 'Google sign-in failed. Please try again.');
    }
  };

  const handleSignOut = async () => {
    setAuthError('');
    try {
      await signOutUser();
    } catch (err) {
      setAuthError(err?.message || 'Sign-out failed.');
    }
  };

  const [activeTab, setActiveTab] = useState('practice'); // practice, exam, ai_gen, qbank, high_yield, analytics
  const [cloudQuestions, setCloudQuestions] = useState([]);
  const [localQuestions, setLocalQuestions] = useState(() => {
    try {
      const saved = localStorage.getItem('mecee_questions_v3');
      const parsed = saved ? JSON.parse(saved) : null;
      if (Array.isArray(parsed) && parsed.length >= DEFAULT_QUESTIONS.length) {
        return parsed;
      }
      return DEFAULT_QUESTIONS;
    } catch {
      return DEFAULT_QUESTIONS;
    }
  });

  useEffect(() => {
    if (DEFAULT_QUESTIONS.length > 0) {
      setLocalQuestions((prev) => {
        if (!Array.isArray(prev) || prev.length < DEFAULT_QUESTIONS.length) {
          const prevById = new Map((prev || []).map((q) => [String(q.id), q]));
          const merged = DEFAULT_QUESTIONS.map((q) => ({
            ...q,
            ...(prevById.get(String(q.id)) || {})
          }));
          const defaultIds = new Set(DEFAULT_QUESTIONS.map((q) => String(q.id)));
          const extras = (prev || []).filter((q) => !defaultIds.has(String(q.id)));
          return [...merged, ...extras];
        }
        return prev;
      });
    }
  }, []);

  useEffect(() => {
    const qRef = query(collection(db, 'questions'), orderBy('createdAt', 'desc'));
    const unsub = onSnapshot(
      qRef,
      (snapshot) => {
        const list = snapshot.docs.map((d) => {
          const data = d.data() || {};
          return {
            id: d.id,
            subject: data.subject || 'Internal Medicine & Allied',
            stem: data.stem || '',
            options: Array.isArray(data.options) ? data.options : [],
            correctIndex: typeof data.correctIndex === 'number' ? data.correctIndex : 0,
            explanation: data.explanation || '',
            distractors: data.distractors || {},
            createdBy: data.createdBy || '',
            createdByName: data.createdByName || 'Peer Contributor',
            isCloud: true
          };
        });
        setCloudQuestions(list);
      },
      (err) => {
        console.error('Firestore questions listener failed:', err);
      }
    );
    return () => unsub();
  }, []);

  const questions = useMemo(() => {
    const cloudIds = new Set(cloudQuestions.map((q) => String(q.id)));
    const cloudStems = new Set(
      cloudQuestions.map((q) => String(q.stem || '').trim().toLowerCase()).filter(Boolean)
    );
    const localOnly = localQuestions.filter((q) => {
      const stemKey = String(q.stem || '').trim().toLowerCase();
      return !cloudIds.has(String(q.id)) && (!stemKey || !cloudStems.has(stemKey));
    });
    return [...cloudQuestions, ...localOnly];
  }, [cloudQuestions, localQuestions]);

  const isUserUploaded = (q) => {
    const id = String(q?.id || '');
    if (CORE_QUESTION_IDS.has(id)) return false;
    return (
      Boolean(q?.isCloud) ||
      id.startsWith('custom-') ||
      id.startsWith('imp-') ||
      (q?.createdBy && q.createdBy !== 'admin')
    );
  };

  const studyQuestions = coreOnlyMode
    ? questions.filter((q) => !isUserUploaded(q))
    : questions;

  const pyqPoolWithYear = useMemo(() => {
    return (PYQ_SETS || []).flatMap((setObj) =>
      (setObj.questions || []).map((q) => ({
        ...q,
        isPyqInNormalPool: true,
        pyqYearLabel: q.pyqLabel || setObj.label || 'PYQ'
      }))
    );
  }, []);

  const [user, setUser] = useState(null);
  const userScope = user?.uid || authUser?.uid || 'guest';
  const scopedKey = (base) => `${base}_${userScope}`;
  const loadScopedLS = (base, fallback) => {
    try {
      const scoped = localStorage.getItem(scopedKey(base));
      if (scoped !== null) return JSON.parse(scoped);
      if (userScope === 'guest') {
        const legacy = localStorage.getItem(base);
        if (legacy !== null) return JSON.parse(legacy);
      }
      return fallback;
    } catch {
      return fallback;
    }
  };

  const [sharedNotes, setSharedNotes] = useState([]);
  const [sharedForm, setSharedForm] = useState({
    subject: SUBJECTS[0]?.name || 'Anatomy',
    topic: '',
    title: '',
    buzzwords: '',
    goldStandard: '',
    treatmentOfChoice: '',
    pearl: '',
  });
  const [sharedUploading, setSharedUploading] = useState(false);
  const [commentDrafts, setCommentDrafts] = useState({});
  const [openComments, setOpenComments] = useState({});
  const [openLikes, setOpenLikes] = useState({});
  const [expandedHyIds, setExpandedHyIds] = useState({});
  const toggleHyCard = (id) =>
    setExpandedHyIds((prev) => ({ ...prev, [id]: !prev[id] }));

  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (currentUser) => setUser(currentUser));
    return () => unsubAuth();
  }, []);

  useEffect(() => {
    const q = query(collection(db, 'shared_notes'), orderBy('createdAt', 'desc'));
    const unsubNotes = onSnapshot(q, (snapshot) => {
      const liveList = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      setSharedNotes(liveList);
    });
    return () => unsubNotes();
  }, []);
const handleGoogleLogin = () => handleGoogleSignIn();
  const handleLogout = () => handleSignOut();
  const publishSharedNote = async (noteData) => {
    if (!user) return alert('Please sign in with Google first.');
    await addDoc(collection(db, 'shared_notes'), {
      subject: noteData.subject,
      topic: noteData.topic || 'General',
      title: noteData.title,
      buzzwords: noteData.buzzwords || '',
      goldStandard: noteData.goldStandard || '',
      treatmentOfChoice: noteData.treatmentOfChoice || '',
      pearl: noteData.pearl,
      likedBy: [],
      comments: [],
      authorId: user.uid,
      authorName: user.displayName || 'Peer Contributor',
      createdAt: serverTimestamp()
    });
  };

  const removeSharedNote = async (noteId) => {
    await deleteDoc(doc(db, 'shared_notes', noteId));
  };

  const toggleLikeNote = async (note) => {
    if (!user) return alert('Please sign in with Google to like.');
    try {
      const noteRef = doc(db, 'shared_notes', note.id);
      const currentLikes = Array.isArray(note.likedBy) ? note.likedBy : [];
      const existingLike = currentLikes.find((item) =>
        typeof item === 'string' ? item === user.uid : item?.uid === user.uid
      );

      if (existingLike) {
        await updateDoc(noteRef, {
          likedBy: arrayRemove(existingLike)
        });
      } else {
        await updateDoc(noteRef, {
          likedBy: arrayUnion({
            uid: user.uid,
            name: user.displayName || 'Peer Contributor'
          })
        });
      }
    } catch (err) {
      console.error('Like failed:', err);
      alert('Like failed: ' + (err.message || err));
    }
  };

  const addCommentToNote = async (noteId, text) => {
    if (!user) return alert('Please sign in with Google to comment.');
    const clean = text.trim();
    if (!clean) return;
    const noteRef = doc(db, 'shared_notes', noteId);
    await updateDoc(noteRef, {
      comments: arrayUnion({
        id: `${Date.now()}_${user.uid}`,
        authorId: user.uid,
        authorName: user.displayName || 'Peer Contributor',
        text: clean
      })
    });
  };

  const [highYieldNotes, setHighYieldNotes] = useState(() => {
    try {
      const saved = localStorage.getItem('mecee_hy_notes_v2');
      return saved ? JSON.parse(saved) : INITIAL_HIGH_YIELD;
    } catch {
      return INITIAL_HIGH_YIELD;
    }
  });

  const emptyStats = { attempted: 0, correct: 0, wrong: 0, bySubject: {} };
  const [stats, setStats] = useState(() => loadScopedLS('mecee_stats_v2', emptyStats));

  // --- MISSED QUESTIONS, BOOKMARKS, SPACED REPETITION ---
  const [missed, setMissed] = useState(() => loadScopedLS('mecee_missed_v1', {}));   // { qId: {count,last} }
  const [bookmarks, setBookmarks] = useState(() => loadScopedLS('mecee_bm_v1', [])); // [qId]
  const [hySrs, setHySrs] = useState(() => loadScopedLS('mecee_hysrs_v1', {}));      // { noteId: {box,due} }
  const [practiceMode, setPracticeMode] = useState('all'); // all | missed | bookmarked
  const [hyReview, setHyReview] = useState(false);
  const [hyShow, setHyShow] = useState(false);
  const submitRef = useRef(null);

  useEffect(() => {
    setStats(loadScopedLS('mecee_stats_v2', emptyStats));
    setMissed(loadScopedLS('mecee_missed_v1', {}));
    setBookmarks(loadScopedLS('mecee_bm_v1', []));
    setHySrs(loadScopedLS('mecee_hysrs_v1', {}));
    setPracticeMode('all');
    setHyReview(false);
    setHyShow(false);
  }, [userScope]);
  // Save local core/seed questions to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('mecee_questions_v3', JSON.stringify(localQuestions));
    } catch (e) {
      console.error(e);
    }
  }, [localQuestions]);

  useEffect(() => {
    try {
      localStorage.setItem('mecee_hy_notes_v2', JSON.stringify(highYieldNotes));
    } catch (e) {
      console.error(e);
    }
  }, [highYieldNotes]);

  useEffect(() => {
    try {
      localStorage.setItem(scopedKey('mecee_stats_v2'), JSON.stringify(stats));
    } catch (e) {
      console.error(e);
    }
  }, [stats, userScope]);

  // --- THEME, API KEY, STREAK ---
  const [dark, setDark] = useState(() => { try { return localStorage.getItem('mecee_dark') !== '0'; } catch { return true; } });
  const [geminiKey, setGeminiKey] = useState(() => { try { return localStorage.getItem('mecee_gkey') || ''; } catch { return ''; } });
  const [showKey, setShowKey] = useState(false);
  const [streak, setStreak] = useState(0);
  useEffect(() => {
    try { localStorage.setItem('mecee_dark', dark ? '1' : '0'); localStorage.setItem('mecee_gkey', geminiKey); } catch (e) { console.error(e); }
  }, [dark, geminiKey]);

  const callGeminiJson = async (prompt, schema) => {
    const key = geminiKey.trim();
    if (!key) throw new Error('NOKEY');
    let lastErr;
    for (let a = 0; a < 3; a++) {
      try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${key}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            systemInstruction: { parts: [{ text: SYS_PROMPT }] },
            generationConfig: { responseMimeType: 'application/json', responseSchema: schema }
          })
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const d = await res.json();
        return JSON.parse(d.candidates[0].content.parts[0].text);
      } catch (e) {
        lastErr = e;
        await new Promise(r => setTimeout(r, 1000 * 2 ** a));
      }
    }
    throw lastErr;
  };

  useEffect(() => {
    try {
      localStorage.setItem(scopedKey('mecee_missed_v1'), JSON.stringify(missed));
      localStorage.setItem(scopedKey('mecee_bm_v1'), JSON.stringify(bookmarks));
      localStorage.setItem(scopedKey('mecee_hysrs_v1'), JSON.stringify(hySrs));
    } catch (e) { console.error(e); }
  }, [missed, bookmarks, hySrs, userScope]);
  useEffect(() => { try { navigator.storage?.persist?.(); } catch (e) { console.error(e); } }, []);

  const toggleBookmark = (id) => setBookmarks(b => (b.includes(id) ? b.filter(x => x !== id) : [...b, id]));
  const rateHy = (id, grade) => { // 0 Again, 1 Hard, 2 Good, 3 Easy  (Leitner boxes: 0,1,3,7,14,30 days)
    setHySrs(sr => {
      const box = sr[id]?.box ?? 0;
      const nb = grade === 0 ? 0 : grade === 1 ? Math.max(1, box) : Math.min(5, box + (grade === 3 ? 2 : 1));
      const days = grade === 0 ? 0 : Math.max(grade === 1 ? 1 : 0, [0, 1, 3, 7, 14, 30][nb]);
      return { ...sr, [id]: { box: nb, due: Date.now() + days * 86400000 } };
    });
    setHyShow(false);
  };

 // --- PRACTICE MODE STATE ---
  const [practiceSubject, setPracticeSubject] = useState('All');
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null); // Remains null until user taps an option
  const [practiceHistory, setPracticeHistory] = useState([]); // Array of question IDs in current session
  const [practiceHistoryIdx, setPracticeHistoryIdx] = useState(-1);
  const [practiceSessionAnswers, setPracticeSessionAnswers] = useState({}); // { [qId]: chosenOptionIdx }

  const filteredPracticeQuestions = useMemo(() => {
    let pool = practiceSubject === 'All' ? studyQuestions : studyQuestions.filter(q => q.subject === practiceSubject);
    if (practiceMode === 'missed') pool = pool.filter(q => missed[q.id]);
    if (practiceMode === 'bookmarked') pool = pool.filter(q => bookmarks.includes(q.id));
    return pool;
  }, [studyQuestions, practiceSubject, practiceMode, missed, bookmarks]);

  const activeQuestion = filteredPracticeQuestions[currentQIndex] || filteredPracticeQuestions[0];
  const hasInitializedRandomRef = useRef(false);

  const startPracticeHistoryWithPool = (pool) => {
    if (!pool || pool.length === 0) {
      setPracticeHistory([]);
      setPracticeHistoryIdx(-1);
      setCurrentQIndex(0);
      setSelectedOption(null);
      setPracticeSessionAnswers({});
      return;
    }
    const randomIdx = Math.floor(Math.random() * pool.length);
    const firstQ = pool[randomIdx];
    setCurrentQIndex(randomIdx);
    setSelectedOption(null);
    setPracticeSessionAnswers({});
    setPracticeHistory([String(firstQ.id)]);
    setPracticeHistoryIdx(0);
  };

  useEffect(() => {
    if (!hasInitializedRandomRef.current && filteredPracticeQuestions.length > 0) {
      startPracticeHistoryWithPool(filteredPracticeQuestions);
      hasInitializedRandomRef.current = true;
    }
  }, [filteredPracticeQuestions]);

  // Reset session history when switching between All / Missed / Bookmarked
  const prevPracticeModeRef = useRef(practiceMode);
  useEffect(() => {
    if (prevPracticeModeRef.current !== practiceMode) {
      prevPracticeModeRef.current = practiceMode;
      if (hasInitializedRandomRef.current) {
        startPracticeHistoryWithPool(filteredPracticeQuestions);
      }
    }
  }, [practiceMode, filteredPracticeQuestions]);

  const handlePracticeSubjectChange = (subj) => {
    setPracticeSubject(subj);
    let nextPool = subj === 'All' ? studyQuestions : studyQuestions.filter(q => q.subject === subj);
    if (practiceMode === 'missed') nextPool = nextPool.filter(q => missed[q.id]);
    if (practiceMode === 'bookmarked') nextPool = nextPool.filter(q => bookmarks.includes(q.id));
    startPracticeHistoryWithPool(nextPool);
  };

  const handleSelectPracticeOption = (idx) => {
    if (selectedOption !== null || !activeQuestion) return; // Prevent re-answering
    if (practiceSessionAnswers[activeQuestion.id] !== undefined) {
      setSelectedOption(practiceSessionAnswers[activeQuestion.id]);
      return;
    }

    setSelectedOption(idx);
    setPracticeSessionAnswers(prev => ({ ...prev, [activeQuestion.id]: idx }));

    const isCorrect = idx === activeQuestion.correctIndex;
    setStreak(st => (isCorrect ? st + 1 : 0));
    if (!isCorrect) setMissed(m => ({ ...m, [activeQuestion.id]: { count: (m[activeQuestion.id]?.count || 0) + 1, last: Date.now() } }));
    setStats(prev => {
      const subj = activeQuestion.subject;
      const prevSubj = prev.bySubject[subj] || { attempted: 0, correct: 0 };
      return {
        attempted: prev.attempted + 1,
        correct: prev.correct + (isCorrect ? 1 : 0),
        wrong: prev.wrong + (isCorrect ? 0 : 1),
        bySubject: {
          ...prev.bySubject,
          [subj]: {
            attempted: prevSubj.attempted + 1,
            correct: prevSubj.correct + (isCorrect ? 1 : 0)
          }
        }
      };
    });
  };

  const handleBackPracticeQuestion = () => {
    if (practiceHistoryIdx <= 0) return;
    const prevIdx = practiceHistoryIdx - 1;
    const targetId = practiceHistory[prevIdx];
    const foundPoolIdx = filteredPracticeQuestions.findIndex(q => String(q.id) === String(targetId));

    if (foundPoolIdx !== -1) {
      const targetQ = filteredPracticeQuestions[foundPoolIdx];
      setPracticeHistoryIdx(prevIdx);
      setCurrentQIndex(foundPoolIdx);
      setSelectedOption(practiceSessionAnswers[targetQ.id] ?? null);
    } else {
      // If a question was removed from filtered pool (e.g. unbookmarked), drop it from history and step back cleanly
      const trimmed = practiceHistory.filter((_, i) => i !== prevIdx);
      const nextStepIdx = Math.min(prevIdx, trimmed.length - 1);
      setPracticeHistory(trimmed);
      setPracticeHistoryIdx(nextStepIdx);
      if (nextStepIdx >= 0) {
        const fallbackIdx = filteredPracticeQuestions.findIndex(q => String(q.id) === String(trimmed[nextStepIdx]));
        const safeIdx = fallbackIdx !== -1 ? fallbackIdx : 0;
        const safeQ = filteredPracticeQuestions[safeIdx];
        setCurrentQIndex(safeIdx);
        setSelectedOption(safeQ ? (practiceSessionAnswers[safeQ.id] ?? null) : null);
      }
    }
  };

  const handleNextPracticeQuestion = () => {
    const mastered = practiceMode === 'missed' && activeQuestion && selectedOption === activeQuestion.correctIndex;

    if (mastered) {
      const masteredId = String(activeQuestion.id);
      setMissed(m => { const c = { ...m }; delete c[activeQuestion.id]; return c; });
      const remainingPool = filteredPracticeQuestions.filter(q => String(q.id) !== masteredId);
      const filteredHistory = practiceHistory.filter(id => String(id) !== masteredId);
      const clampedHistIdx = Math.min(practiceHistoryIdx, Math.max(0, filteredHistory.length - 1));

      if (remainingPool.length === 0) {
        setPracticeHistory([]);
        setPracticeHistoryIdx(-1);
        setCurrentQIndex(0);
        setSelectedOption(null);
        return;
      }

      if (clampedHistIdx < filteredHistory.length - 1) {
        const nextHistIdx = clampedHistIdx + 1;
        const nextId = filteredHistory[nextHistIdx];
        const poolIdx = remainingPool.findIndex(q => String(q.id) === String(nextId));
        if (poolIdx !== -1) {
          setPracticeHistory(filteredHistory);
          setPracticeHistoryIdx(nextHistIdx);
          setCurrentQIndex(poolIdx);
          setSelectedOption(practiceSessionAnswers[remainingPool[poolIdx].id] ?? null);
          return;
        }
      }

      const nextIdx = Math.floor(Math.random() * remainingPool.length);
      const nextQ = remainingPool[nextIdx];
      const nextHistory = [...filteredHistory, String(nextQ.id)];
      setPracticeHistory(nextHistory);
      setPracticeHistoryIdx(nextHistory.length - 1);
      setCurrentQIndex(nextIdx);
      setSelectedOption(practiceSessionAnswers[nextQ.id] ?? null);
      return;
    }

    // If user stepped Back earlier in this session, step forward along already-visited questions first
    if (practiceHistoryIdx >= 0 && practiceHistoryIdx < practiceHistory.length - 1) {
      const nextHistIdx = practiceHistoryIdx + 1;
      const targetId = practiceHistory[nextHistIdx];
      const poolIdx = filteredPracticeQuestions.findIndex(q => String(q.id) === String(targetId));
      if (poolIdx !== -1) {
        const targetQ = filteredPracticeQuestions[poolIdx];
        setPracticeHistoryIdx(nextHistIdx);
        setCurrentQIndex(poolIdx);
        setSelectedOption(practiceSessionAnswers[targetQ.id] ?? null);
        return;
      }
    }

    if (filteredPracticeQuestions.length <= 1) {
      const onlyQ = filteredPracticeQuestions[0];
      setCurrentQIndex(0);
      setSelectedOption(onlyQ ? (practiceSessionAnswers[onlyQ.id] ?? null) : null);
      if (onlyQ) {
        const nextHistory = practiceHistory.length > 0 ? practiceHistory : [String(onlyQ.id)];
        setPracticeHistory(nextHistory);
        setPracticeHistoryIdx(nextHistory.length - 1);
      }
      return;
    }

    let randomIdx = Math.floor(Math.random() * filteredPracticeQuestions.length);
    if (randomIdx === currentQIndex) {
      randomIdx = (randomIdx + 1) % filteredPracticeQuestions.length;
    }
    const nextQ = filteredPracticeQuestions[randomIdx];
    const nextHistory = [...practiceHistory, String(nextQ.id)];
    setPracticeHistory(nextHistory);
    setPracticeHistoryIdx(nextHistory.length - 1);
    setCurrentQIndex(randomIdx);
    setSelectedOption(practiceSessionAnswers[nextQ.id] ?? null);
  };
 // Keyboard shortcuts in Practice: A-D / 1-4 to answer, Enter / → for next
  useEffect(() => {
    if (activeTab !== 'practice') return;
    const h = (e) => {
      if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      const k = e.key.length === 1 && 'abcd1234'.includes(e.key.toLowerCase()) ? 'abcd1234'.indexOf(e.key.toLowerCase()) % 4 : -1;
      if (k >= 0) handleSelectPracticeOption(k);
      else if (e.key === 'ArrowLeft' && practiceHistoryIdx > 0) handleBackPracticeQuestion();
      else if ((e.key === 'Enter' || e.key === 'ArrowRight') && selectedOption !== null) handleNextPracticeQuestion();
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  });

  // --- TIMED EXAM MODE STATE ---
  const [examConfigCount, setExamConfigCount] = useState(10);
  const [examSubject, setExamSubject] = useState('All');
  const [examNeg, setExamNeg] = useState(0.25);
  const [examSecPerQ, setExamSecPerQ] = useState(54);
  const [examStatus, setExamStatus] = useState('idle'); // idle, running, submitted
  const [examQuestions, setExamQuestions] = useState([]);
  const [examAnswers, setExamAnswers] = useState({}); // { qIndex: optionIndex }
  const [examCurrentIdx, setExamCurrentIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0); // seconds

  // Keyboard shortcuts in Timed Exam: A-D / 1-4 to select option, ArrowLeft / ArrowRight for nav
  useEffect(() => {
    if (activeTab !== 'exam' || examStatus !== 'running') return;
    const currentQ = examQuestions[examCurrentIdx];
    if (!currentQ) return;

    const h = (e) => {
      if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      const k =
        e.key.length === 1 && 'abcd1234'.includes(e.key.toLowerCase())
          ? 'abcd1234'.indexOf(e.key.toLowerCase()) % 4
          : -1;

      if (k >= 0 && k < (currentQ.options?.length || 0)) {
        setExamAnswers((prev) => ({ ...prev, [examCurrentIdx]: k }));
      } else if (e.key === 'ArrowLeft') {
        setExamCurrentIdx((prev) => Math.max(0, prev - 1));
      } else if (e.key === 'ArrowRight') {
        setExamCurrentIdx((prev) => Math.min(examQuestions.length - 1, prev + 1));
      }
    };

    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [activeTab, examStatus, examQuestions, examCurrentIdx]);

  const startTimedExam = () => {
    if (examSubject !== 'All') {
      const pool = studyQuestions.filter((q) => q.subject === examSubject);
      if (!pool.length) return;
      const shuffled = [...pool].sort(() => Math.random() - 0.5);
      const count = Math.min(examConfigCount, shuffled.length);
      const selected = shuffled.slice(0, count);
      setExamQuestions(selected);
      setExamAnswers({});
      setExamCurrentIdx(0);
      setTimeLeft(Math.round(count * examSecPerQ));
      setExamStatus('running');
      return;
    }

    if (!studyQuestions.length) return;
    const totalCount = Math.min(examConfigCount, studyQuestions.length);
    const totalWeight = SUBJECTS.reduce((sum, s) => sum + (Number(s.weight) || 0), 0) || 200;

    // Shuffle each subject pool independently
    const poolsBySubject = new Map();
    SUBJECTS.forEach((s) => {
      const subPool = studyQuestions
        .filter((q) => q.subject === s.name)
        .sort(() => Math.random() - 0.5);
      poolsBySubject.set(s.name, subPool);
    });

    // Allocate counts strictly proportional to MECEE weights (exact for 200 & 100 Qs)
    const allocations = SUBJECTS.map((s) => {
      const weight = Number(s.weight) || 0;
      const exact = (weight / totalWeight) * totalCount;
      const base = Math.floor(exact);
      return { name: s.name, base, rem: exact - base };
    });

    let assigned = allocations.reduce((sum, a) => sum + a.base, 0);
    allocations.sort((a, b) => b.rem - a.rem);
    for (let i = 0; i < allocations.length && assigned < totalCount; i++) {
      allocations[i].base += 1;
      assigned += 1;
    }

    const picked = [];
    const pickedIds = new Set();

    allocations.forEach(({ name, base }) => {
      const subPool = poolsBySubject.get(name) || [];
      const take = subPool.slice(0, base);
      take.forEach((q) => {
        picked.push(q);
        pickedIds.add(String(q.id));
      });
    });

    // Backfill from remaining questions if any single subject had fewer items than its quota
    if (picked.length < totalCount) {
      const leftovers = studyQuestions
        .filter((q) => !pickedIds.has(String(q.id)))
        .sort(() => Math.random() - 0.5);
      for (const q of leftovers) {
        if (picked.length >= totalCount) break;
        picked.push(q);
        pickedIds.add(String(q.id));
      }
    }

    const finalExamSet = picked.sort(() => Math.random() - 0.5);
    setExamQuestions(finalExamSet);
    setExamAnswers({});
    setExamCurrentIdx(0);
    setTimeLeft(Math.round(finalExamSet.length * examSecPerQ));
    setExamStatus('running');
  };

  const submitTimedExam = () => {
    setExamStatus('submitted');
    setMissed(m => {
      const c = { ...m };
      examQuestions.forEach((q, idx) => {
        const a = examAnswers[idx];
        if (a !== undefined && a !== q.correctIndex) c[q.id] = { count: (c[q.id]?.count || 0) + 1, last: Date.now() };
      });
      return c;
    });
    // Update overall stats from exam
    let addCorrect = 0;
    let addWrong = 0;
    const updatedBySubj = { ...stats.bySubject };

    examQuestions.forEach((q, idx) => {
      const ans = examAnswers[idx];
      if (ans !== undefined) {
        const isCorrect = ans === q.correctIndex;
        if (isCorrect) addCorrect++;
        else addWrong++;

        const s = updatedBySubj[q.subject] || { attempted: 0, correct: 0 };
        updatedBySubj[q.subject] = {
          attempted: s.attempted + 1,
          correct: s.correct + (isCorrect ? 1 : 0)
        };
      }
    });

    if (addCorrect + addWrong > 0) {
      setStats(prev => ({
        attempted: prev.attempted + addCorrect + addWrong,
        correct: prev.correct + addCorrect,
        wrong: prev.wrong + addWrong,
        bySubject: updatedBySubj
      }));
    }
  };

  submitRef.current = submitTimedExam;
  useEffect(() => {
    if (examStatus !== 'running') return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          submitRef.current();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [examStatus]);

  const formatTime = (secs) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    if (h > 0) {
      return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const examScoreSummary = useMemo(() => {
    if (examStatus !== 'submitted') return null;
    let correct = 0;
    let wrong = 0;
    let unattempted = 0;
    examQuestions.forEach((q, idx) => {
      const ans = examAnswers[idx];
      if (ans === undefined) unattempted++;
      else if (ans === q.correctIndex) correct++;
      else wrong++;
    });
    // MECEE-PG Scoring: +1.0 for correct, -0.25 for incorrect
    const netScore = correct * 1.0 - wrong * examNeg;
    const maxScore = examQuestions.length * 1.0;
    return { correct, wrong, unattempted, netScore, maxScore };
  }, [examStatus, examQuestions, examAnswers, examNeg]);

  // --- AI QUESTION GENERATOR STATE ---
  const [aiSubject, setAiSubject] = useState(SUBJECTS[8].name); // Internal Medicine
  const [aiTopic, setAiTopic] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [aiGeneratedQuestion, setAiGeneratedQuestion] = useState(null);
  const [aiSelectedOption, setAiSelectedOption] = useState(null);
  const [aiSavedNotice, setAiSavedNotice] = useState(false);

  const generateAiQuestion = async () => {
    setAiLoading(true);
    setAiError('');
    setAiGeneratedQuestion(null);
    setAiSelectedOption(null);
    setAiSavedNotice(false);

    const promptText = `Generate 1 high-yield, clinical-vignette style Multiple Choice Question (MCQ) tailored for the Nepal MECEE-PG (MD/MS) medical entrance examination.
Subject: ${aiSubject}
${aiTopic.trim() ? `Specific Topic Focus: ${aiTopic.trim()}` : ''}
Requirements:
- 4 realistic, single-best-answer options.
- Detailed explanation of why the correct option is right.
- Specific distractor analysis explaining why each of the other 3 incorrect options is wrong.`;

    const payload = {
      contents: [{ parts: [{ text: promptText }] }],
      systemInstruction: {
        parts: [{ text: "You are a senior medical professor preparing high-yield clinical vignette MCQs for the Nepal Medical Education Commission (MECEE-PG) postgraduate entrance exam." }]
      },
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            stem: { type: "STRING" },
            options: {
              type: "ARRAY",
              items: { type: "STRING" }
            },
            correctIndex: { type: "INTEGER" },
            explanation: { type: "STRING" },
            distractor0: { type: "STRING" },
            distractor1: { type: "STRING" },
            distractor2: { type: "STRING" },
            distractor3: { type: "STRING" }
          },
          required: ["stem", "options", "correctIndex", "explanation", "distractor0", "distractor1", "distractor2", "distractor3"]
        }
      }
    };

    const apiKey = geminiKey.trim();
    if (!apiKey) {
      setAiError('Add your free Gemini API key using the key button in the header first.');
      setAiLoading(false);
      return;
    }
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

    let attempt = 0;
    const maxRetries = 4;
    let success = false;

    while (attempt <= maxRetries && !success) {
      try {
        const res = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const rawJson = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!rawJson) throw new Error("Empty model response");

        const parsed = JSON.parse(rawJson);
        const formattedQ = {
          createdByName: currentUserName || 'AI Generator',
          createdBy: currentUserId || '',
          subject: aiSubject,
          stem: parsed.stem,
          options: parsed.options.slice(0, 4),
          correctIndex: Math.min(Math.max(0, parsed.correctIndex), 3),
          explanation: parsed.explanation,
          distractors: {
            0: parsed.distractor0,
            1: parsed.distractor1,
            2: parsed.distractor2,
            3: parsed.distractor3
          }
        };
        setAiGeneratedQuestion(formattedQ);
        success = true;
      } catch (err) {
        attempt++;
        if (attempt > maxRetries) {
          setAiError('Unable to reach the AI Question Generator right now. Please check your connection and try again.');
        } else {
          await new Promise(r => setTimeout(r, Math.pow(2, attempt - 1) * 1000));
        }
      }
    }
    setAiLoading(false);
  };

  const saveAiQuestionToBank = async () => {
    if (!aiGeneratedQuestion || aiSavedNotice) return;
    const uid = user?.uid || currentUserId;
    const authorName = user?.displayName || currentUserName;
    if (!uid) return alert('Please sign in with Google to save to the shared Q-Bank.');
    try {
      await addDoc(collection(db, 'questions'), {
        subject: aiGeneratedQuestion.subject,
        stem: aiGeneratedQuestion.stem,
        options: aiGeneratedQuestion.options,
        correctIndex: aiGeneratedQuestion.correctIndex,
        explanation: aiGeneratedQuestion.explanation,
        distractors: aiGeneratedQuestion.distractors || {},
        createdBy: uid,
        createdByName: authorName,
        createdAt: serverTimestamp()
      });
      setAiSavedNotice(true);
    } catch (err) {
      console.error('Failed to save AI question:', err);
      alert('Failed to save to cloud: ' + (err?.message || err));
    }
  };

// --- CUSTOM Q-BANK BUILDER STATE ---
  const [newQSubject, setNewQSubject] = useState(SUBJECTS[8].name);
  const [newQStem, setNewQStem] = useState('');
  const [newQOpts, setNewQOpts] = useState(['', '', '', '']);
  const [newQCorrect, setNewQCorrect] = useState('');
  const [newQExplanation, setNewQExplanation] = useState('');
  const [newQDistractors, setNewQDistractors] = useState(['', '', '', '']);
  const [qBankBanner, setQBankBanner] = useState('');
  const [editingQId, setEditingQId] = useState(null);
  const [editQDraft, setEditQDraft] = useState(null);
  const [showCustomQuestionsList, setShowCustomQuestionsList] = useState(false);

  const handleAddCustomQuestion = async (e) => {
    e.preventDefault();
    if (!newQStem.trim() || newQOpts.some(o => !o.trim())) {
      setQBankBanner('Please fill in the question stem and all 4 options.');
      return;
    }
    if (newQCorrect === '' || newQCorrect === null || newQCorrect === undefined) {
      setQBankBanner('Please explicitly select which option (A, B, C, or D) is correct.');
      return;
    }
    const uid = user?.uid || currentUserId;
    const authorName = user?.displayName || currentUserName;
    if (!uid) {
      setQBankBanner('Please sign in with Google to add questions to the shared Q-Bank.');
      return;
    }

    try {
      await addDoc(collection(db, 'questions'), {
        createdByName: authorName,
        createdBy: uid,
        subject: newQSubject,
        stem: newQStem.trim(),
        options: newQOpts.map(o => o.trim()),
        correctIndex: Number(newQCorrect),
        explanation: newQExplanation.trim() || 'High-yield concept added to custom Q-Bank.',
        distractors: {
          0: newQDistractors[0].trim() || 'Incorrect option.',
          1: newQDistractors[1].trim() || 'Incorrect option.',
          2: newQDistractors[2].trim() || 'Incorrect option.',
          3: newQDistractors[3].trim() || 'Incorrect option.'
        },
        createdAt: serverTimestamp()
      });
      setNewQStem('');
      setNewQOpts(['', '', '', '']);
      setNewQCorrect('');
      setNewQExplanation('');
      setNewQDistractors(['', '', '', '']);
      setQBankBanner('Question published to the shared Q-Bank!');
      setTimeout(() => setQBankBanner(''), 4000);
    } catch (err) {
      console.error('Failed to add custom question:', err);
      setQBankBanner('Could not save question to cloud: ' + (err?.message || err));
    }
  };

  const canEditOrDeleteQuestion = (q) => {
    if (!q) return false;
    if (isAdmin) return true;
    const activeUid = user?.uid || currentUserId;
    return Boolean(activeUid && q.createdBy && q.createdBy !== 'admin' && q.createdBy === activeUid);
  };

  const manageableQuestions = isAdmin
    ? questions.filter(isUserUploaded)
    : questions.filter((q) => canEditOrDeleteQuestion(q));

  const startEditQuestion = (q) => {
    if (!canEditOrDeleteQuestion(q)) {
      setQBankBanner('You can edit only questions that you uploaded.');
      return;
    }
    setEditingQId(q.id);
    setEditQDraft({
      subject: q.subject,
      stem: q.stem,
      options: Array.isArray(q.options) ? [...q.options] : ['', '', '', ''],
      correctIndex: typeof q.correctIndex === 'number' ? q.correctIndex : '',
      explanation: q.explanation || '',
      distractors: {
        0: q.distractors?.[0] || '',
        1: q.distractors?.[1] || '',
        2: q.distractors?.[2] || '',
        3: q.distractors?.[3] || ''
      },
      isCloud: Boolean(q.isCloud)
    });
  };

  const handleSaveEditedQuestion = async (e) => {
    e.preventDefault();
    if (!editQDraft || !editingQId) return;
    const targetQ = questions.find((q) => q.id === editingQId);
    if (!canEditOrDeleteQuestion(targetQ)) {
      setQBankBanner('You are not authorized to edit this question.');
      return;
    }
    if (!editQDraft.stem.trim() || editQDraft.options.some((o) => !String(o ?? '').trim())) {
      setQBankBanner('Please fill in the question stem and all 4 options before saving.');
      return;
    }
    if (editQDraft.correctIndex === '' || editQDraft.correctIndex === null || editQDraft.correctIndex === undefined) {
      setQBankBanner('Please select the correct option (A, B, C, or D).');
      return;
    }

    const updatedFields = {
      subject: editQDraft.subject,
      stem: editQDraft.stem.trim(),
      options: editQDraft.options.map((o) => String(o).trim()),
      correctIndex: Number(editQDraft.correctIndex),
      explanation: editQDraft.explanation.trim(),
      distractors: {
        0: (editQDraft.distractors?.[0] || '').trim() || 'Incorrect option.',
        1: (editQDraft.distractors?.[1] || '').trim() || 'Incorrect option.',
        2: (editQDraft.distractors?.[2] || '').trim() || 'Incorrect option.',
        3: (editQDraft.distractors?.[3] || '').trim() || 'Incorrect option.'
      }
    };

    try {
      if (targetQ?.isCloud) {
        await updateDoc(doc(db, 'questions', editingQId), updatedFields);
      } else {
        setLocalQuestions((prev) =>
          prev.map((q) => (q.id === editingQId ? { ...q, ...updatedFields } : q))
        );
      }
      setEditingQId(null);
      setEditQDraft(null);
      setQBankBanner('Updated question saved.');
      setTimeout(() => setQBankBanner(''), 4000);
    } catch (err) {
      console.error('Failed to update question:', err);
      setQBankBanner('Could not update question: ' + (err?.message || err));
    }
  };

  const handleDeleteQuestion = async (qId) => {
    const targetQ = questions.find((q) => q.id === qId);
    if (!canEditOrDeleteQuestion(targetQ)) {
      setQBankBanner('You can delete only questions that you uploaded.');
      return;
    }
    try {
      if (targetQ?.isCloud) {
        await deleteDoc(doc(db, 'questions', qId));
      } else {
        setLocalQuestions((prev) => prev.filter((q) => q.id !== qId));
      }
      if (editingQId === qId) {
        setEditingQId(null);
        setEditQDraft(null);
      }
      setQBankBanner('Question removed.');
      setTimeout(() => setQBankBanner(''), 4000);
    } catch (err) {
      console.error('Failed to delete question:', err);
      setQBankBanner('Could not delete question: ' + (err?.message || err));
    }
  };

  const handleExportBackup = () => {
    if (!isAdmin) {
      flashBanner('Only admins can export the permanent backup.');
      return;
    }
    const blob = new Blob([JSON.stringify({ format: 'mecee-backup-v1', exportedAt: new Date().toISOString(), questions, highYield: highYieldNotes }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'questionBank.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const handleExportJson = () => {
    if (!isAdmin) {
      flashBanner('Only admins can export the question bank.');
      return;
    }
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(questions, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute("href", dataStr);
    dlAnchor.setAttribute("download", `mecee-pg-qbank-${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(dlAnchor);
    dlAnchor.click();
    dlAnchor.remove();
  };

  // --- AI BATCH GENERATOR (auto-saves to shared Q-Bank) ---
  const [aiBatchN, setAiBatchN] = useState(5);
  const [aiBatchLoading, setAiBatchLoading] = useState(false);
  const [aiBatchNote, setAiBatchNote] = useState('');
  const generateAiBatch = async () => {
    setAiBatchLoading(true);
    setAiBatchNote('');
    const uid = user?.uid || currentUserId;
    const authorName = user?.displayName || currentUserName;
    if (!uid) {
      setAiBatchNote('Sign in with Google first to save AI questions to the shared Q-Bank.');
      setAiBatchLoading(false);
      return;
    }
    try {
      const res = await callGeminiJson(
        `Generate ${aiBatchN} DISTINCT clinical-vignette style MCQs for Nepal MECEE-PG.\nSubject: ${aiSubject}\n${aiTopic.trim() ? `Topic focus: ${aiTopic.trim()}\n` : ''}Each: 4 options, one best answer, detailed explanation, and a reason why each other option is wrong (distractor0..3; for the correct index write "Correct").`,
        { type: 'OBJECT', properties: { items: { type: 'ARRAY', items: { type: 'OBJECT', properties: Q_SCHEMA_PROPS, required: Q_REQUIRED } } }, required: ['items'] }
      );
      const validItems = (res.items || []).filter(p => p.stem && Array.isArray(p.options) && p.options.length >= 4);
      for (const p of validItems) {
        await addDoc(collection(db, 'questions'), {
          createdByName: authorName,
          createdBy: uid,
          subject: aiSubject,
          stem: p.stem,
          options: p.options.slice(0, 4),
          correctIndex: Math.min(Math.max(0, p.correctIndex), 3),
          explanation: p.explanation,
          distractors: { 0: p.distractor0, 1: p.distractor1, 2: p.distractor2, 3: p.distractor3 },
          createdAt: serverTimestamp()
        });
      }
      setAiBatchNote(`Published ${validItems.length} AI questions to ${aiSubject}.`);
    } catch (e) {
      setAiBatchNote(e.message === 'NOKEY' ? 'Add your Gemini API key (key button in header) first.' : 'AI request failed. Check your key / connection and retry.');
    }
    setAiBatchLoading(false);
  };

  // --- BULK IMPORT (to shared Firestore Q-Bank) ---
  const [pasteJson, setPasteJson] = useState('');
  const flashBanner = (msg) => { setQBankBanner(msg); setTimeout(() => setQBankBanner(''), 6000); };
  const mergeImported = async (list) => {
    const uid = user?.uid || currentUserId;
    const authorName = user?.displayName || currentUserName;
    if (!uid) {
      return { added: 0, dupes: 0, error: 'Sign in with Google to import questions to the shared Q-Bank.' };
    }
    const seen = new Set(questions.map(q => q.stem.trim().toLowerCase()));
    let dupes = 0;
    let added = 0;
    for (const q of list) {
      const k = q.stem.toLowerCase();
      if (seen.has(k)) { dupes++; continue; }
      seen.add(k);
      await addDoc(collection(db, 'questions'), {
        subject: q.subject,
        stem: q.stem,
        options: q.options,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
        distractors: q.distractors || {},
        createdBy: uid,
        createdByName: authorName,
        createdAt: serverTimestamp()
      });
      added++;
    }
    return { added, dupes, error: '' };
  };
  const handleImportJson = async (e) => {
    const files = [...(e.target.files || [])];
    e.target.value = '';
    if (!files.length) return;
    let all = [], skipped = 0, failed = 0;
    for (const f of files) {
      try {
        const raw = JSON.parse(await f.text());
        if (Array.isArray(raw?.highYield)) {
          setHighYieldNotes(prev => { const ids = new Set(prev.map(n => n.id)); return [...prev, ...raw.highYield.filter(n => n.id && !ids.has(n.id))]; });
        }
        const { out, skipped: sk } = parseQuestions(raw, newQSubject);
        all = all.concat(out);
        skipped += sk;
      } catch { failed++; }
    }
    const { added, dupes, error } = await mergeImported(all);
    if (error) return flashBanner(error);
    flashBanner(`Imported ${added} to cloud • ${dupes} duplicates ignored • ${skipped} invalid skipped${failed ? ` • ${failed} unreadable file(s)` : ''}`);
  };
  const handlePasteImport = async () => {
    try {
      const { out, skipped } = parseQuestions(JSON.parse(pasteJson), newQSubject);
      const { added, dupes, error } = await mergeImported(out);
      if (error) return flashBanner(error);
      setPasteJson('');
      flashBanner(`Imported ${added} to cloud • ${dupes} duplicates ignored • ${skipped} invalid skipped`);
    } catch { flashBanner('Invalid JSON. Use the template as a guide.'); }
  };
  const downloadTemplate = () => {
    const tpl = [{
      subject: 'Pediatrics',
      stem: 'Your clinical vignette here...',
      options: ['Option A', 'Option B', 'Option C', 'Option D'],
      correctIndex: 1,
      explanation: 'Why the correct answer is right.',
      distractors: { 0: 'Why A is wrong', 2: 'Why C is wrong', 3: 'Why D is wrong' }
    }];
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(tpl, null, 2)], { type: 'application/json' }));
    a.download = 'mecee-import-template.json';
    a.click();
  };

  // --- HIGH-YIELD REVISION STATE ---
  const [hySubjectFilter, setHySubjectFilter] = useState('All');
  const [hySearch, setHySearch] = useState('');
  const [hyTopic, setHyTopic] = useState('All');
  const [hyRecall, setHyRecall] = useState(false);
  const [hyRevealed, setHyRevealed] = useState({});
  const [hyAiSubject, setHyAiSubject] = useState('Internal Medicine & Allied');
  const [hyAiTopic, setHyAiTopic] = useState('');
  const [hyAiCount, setHyAiCount] = useState(1);
  const [hyAiLoading, setHyAiLoading] = useState(false);
  const [hyAiNote, setHyAiNote] = useState('');
  const [showHyForm, setShowHyForm] = useState(false);
  const [hyForm, setHyForm] = useState({
    subject: 'Internal Medicine & Allied',
    topic: '',
    title: '',
    buzzwords: '',
    goldStandard: '',
    treatmentOfChoice: '',
    pearl: ''
  });

  const filteredHighYield = useMemo(() => {
    return highYieldNotes.filter(note => {
      const matchesSubject = hySubjectFilter === 'All' || note.subject === hySubjectFilter;
      const q = hySearch.toLowerCase();
      const matchesSearch = !q || 
        note.title.toLowerCase().includes(q) ||
        note.topic.toLowerCase().includes(q) ||
        note.buzzwords.toLowerCase().includes(q) ||
        note.pearl.toLowerCase().includes(q) ||
        note.treatmentOfChoice.toLowerCase().includes(q);
      return matchesSubject && matchesSearch && (hyTopic === 'All' || note.topic === hyTopic);
    });
  }, [highYieldNotes, hySubjectFilter, hySearch, hyTopic]);

  const generateAiHighYield = async () => {
    setHyAiLoading(true);
    setHyAiNote('');
    try {
      const props = { topic: { type: 'STRING' }, title: { type: 'STRING' }, buzzwords: { type: 'STRING' }, goldStandard: { type: 'STRING' }, treatmentOfChoice: { type: 'STRING' }, pearl: { type: 'STRING' } };
      const res = await callGeminiJson(
        `Create ${hyAiCount} concise MECEE-PG high-yield revision cards for ${hyAiSubject}${hyAiTopic.trim() ? `, focused on: ${hyAiTopic.trim()}` : ''}. Each card: sub-topic, title, classic buzzwords/signs/triads, gold-standard investigation, treatment/drug of choice, and a one-line exam pearl packed with must-know facts.`,
        { type: 'OBJECT', properties: { cards: { type: 'ARRAY', items: { type: 'OBJECT', properties: props, required: Object.keys(props) } } }, required: ['cards'] }
      );
      const cards = (res.cards || []).map((c, i) => ({ id: `hy-ai-${Date.now()}-${i}`, subject: hyAiSubject, ...c }));
      setHighYieldNotes(prev => [...cards, ...prev]);
      setHyAiNote(`Added ${cards.length} cards to ${hyAiSubject}.`);
    } catch (e) {
      setHyAiNote(e.message === 'NOKEY' ? 'Add your Gemini API key (key button in header) first.' : 'AI request failed. Check your key / connection and retry.');
    }
    setHyAiLoading(false);
  };

  const handleAddHighYield = (e) => {
    e.preventDefault();
    if (!hyForm.title.trim() || !hyForm.pearl.trim()) return;
    const newNote = {
      id: `hy-${Date.now()}`,
      subject: hyForm.subject,
      topic: hyForm.topic.trim() || 'High-Yield Core',
      title: hyForm.title.trim(),
      buzzwords: hyForm.buzzwords.trim() || 'Classic clinical presentation',
      goldStandard: hyForm.goldStandard.trim() || 'Clinical & diagnostic confirmation',
      treatmentOfChoice: hyForm.treatmentOfChoice.trim() || 'Standard first-line protocol',
      pearl: hyForm.pearl.trim()
    };
    setHighYieldNotes(prev => [newNote, ...prev]);
    setHyForm({
      subject: 'Internal Medicine & Allied',
      topic: '',
      title: '',
      buzzwords: '',
      goldStandard: '',
      treatmentOfChoice: '',
      pearl: ''
    });
    setShowHyForm(false);
  };

  const resetAnalytics = () => {
    setStats({ attempted: 0, correct: 0, wrong: 0, bySubject: {} });
  };

  // --- HELPER: RENDER OPTION BUTTONS (NEUTRAL UNTIL ANSWERED) ---
  const renderOptionCard = (optText, idx, chosenIdx, correctIdx, onSelect, revealMode) => {
    const letters = ['A', 'B', 'C', 'D'];
    const isAnswered = revealMode && chosenIdx !== null && chosenIdx !== undefined;
    const isSelected = chosenIdx === idx;
    const isCorrect = idx === correctIdx;

    let cardStyle = 'border-slate-200 bg-white hover:border-indigo-400 hover:bg-indigo-50/40 text-slate-800';
    let badgeStyle = 'bg-slate-100 text-slate-700';

    if (!revealMode) {
      // During Timed Exam before submission: show neutral indigo highlight for selected answer only
      if (isSelected) {
        cardStyle = 'border-indigo-600 bg-indigo-50 text-indigo-950 ring-2 ring-indigo-600/20';
        badgeStyle = 'bg-indigo-600 text-white';
      }
    } else if (isAnswered) {
      // Practice mode or Post-Exam review: reveal correct in green and wrong selection in red
      if (isCorrect) {
        cardStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-500/20';
        badgeStyle = 'bg-emerald-600 text-white';
      } else if (isSelected && !isCorrect) {
        cardStyle = 'border-rose-500 bg-rose-50 text-rose-950 ring-2 ring-rose-500/20';
        badgeStyle = 'bg-rose-600 text-white';
      } else {
        cardStyle = 'border-slate-200 bg-slate-50/70 text-slate-500';
      }
    }

    return (
      <button
        key={idx}
        type="button"
        onClick={() => onSelect(idx)}
        disabled={revealMode && isAnswered}
        className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-start gap-3.5 ${cardStyle} ${revealMode && isAnswered ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'}`}
      >
        <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm shrink-0 mt-0.5 ${badgeStyle}`}>
          {letters[idx]}
        </span>
        <span className="flex-1 font-medium text-sm sm:text-base leading-snug">{optText}</span>
        {revealMode && isAnswered && isCorrect && (
          <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        )}
        {revealMode && isAnswered && isSelected && !isCorrect && (
          <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
        )}
      </button>
    );
  };

if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-700 text-sm font-semibold">
        Checking Google sign-in status...
      </div>
    );
  }

  if (!authUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-sm p-6 space-y-4 text-center">
          <h1 className="text-xl font-extrabold text-slate-900">Sign In Required</h1>
          <p className="text-xs text-slate-600 leading-relaxed">
            Sign in with your Google account to access the Q-Bank, practice exams, and study tools.
          </p>
          {authError && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
              {authError}
            </div>
          )}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold transition"
          >
            Continue with Google
          </button>
        </div>
      </div>
    );
  }


  return (
    <div className={`mx-root ${dark ? 'mx-dark' : ''} min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col`}>
      <style>{THEME_CSS}</style>
      {/* TOP NAVIGATION HEADER */}
      <header className="bg-slate-900 text-white sticky top-0 z-30 shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center font-extrabold text-lg shadow-inner">
                M+
              </div>
              <div>
                <h1 className="font-bold text-base sm:text-lg leading-tight tracking-tight">MECEE-PG Master</h1>
                <p className="text-[11px] text-slate-400">Nepal MD/MS Rapid Revision & Q-Bank</p>
              </div>
            </div>
            <div className="md:hidden text-xs bg-slate-800 px-2.5 py-1 rounded-lg text-indigo-300 font-semibold">
              {questions.length} MCQs
            </div>
          </div>

          {/* NAVIGATION TABS */}
<nav className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 no-scrollbar">
  {[
    { id: 'practice', label: 'Practice', icon: BookOpen },
    { id: 'exam', label: 'Timed Exam', icon: Clock },
    { id: 'pyq', label: 'Past Year Questions', icon: Clock },
    { id: 'high_yield', label: 'High-Yield', icon: Zap },
    { id: 'ai_gen', label: 'AI Generator', icon: Sparkles },
    { id: 'qbank', label: 'Build Q-Bank', icon: PlusCircle },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 }
  ].map(tab => {
    const Icon = tab.icon;
    const active = activeTab === tab.id;
    return (
      <button
        key={tab.id}
        onClick={() => setActiveTab(tab.id)}
        className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
          active
            ? 'bg-indigo-600 text-white shadow-sm'
            : 'text-slate-300 hover:bg-slate-800 hover:text-white'
        }`}
      >
        <Icon className="w-4 h-4" />
        <span>{tab.label}</span>
      </button>
    );
  })}
  {isAdmin && (
    <button
      type="button"
      onClick={() => setActiveTab('flagged')}
      className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
        activeTab === 'flagged'
          ? 'bg-amber-600 text-white shadow-sm'
          : 'text-amber-300 hover:bg-slate-800 hover:text-amber-200'
      }`}
    >
      <ShieldAlert className="w-4 h-4" />
      <span>Flagged</span>
    </button>
  )}
</nav>
          <div className="flex items-center gap-2 shrink-0">
            {streak > 1 && (
              <span className="flex items-center gap-1 text-xs font-extrabold text-amber-300 bg-amber-500/15 px-2.5 py-1.5 rounded-xl">
                <Flame className="w-4 h-4" /> {streak}
              </span>
            )}
            <button onClick={() => setShowKey(v => !v)} title="Gemini API key" className={`p-2 rounded-xl ${geminiKey ? 'text-emerald-300' : 'text-amber-300'} hover:bg-slate-800`}>
              <Key className="w-4 h-4" />
            </button>
            <button onClick={() => setDark(d => !d)} title="Toggle theme" className="p-2 rounded-xl text-slate-300 hover:bg-slate-800">
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              title={authUser?.email || 'Sign out'}
              className="px-2.5 py-1.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-rose-600 text-slate-200 hover:text-white transition"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {showKey && (
        <div className="max-w-6xl mx-auto w-full px-4 pt-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 flex flex-col sm:flex-row gap-2 sm:items-center">
            <Key className="w-4 h-4 text-indigo-600 shrink-0" />
            <input type="password" value={geminiKey} onChange={(e) => setGeminiKey(e.target.value)} placeholder="Paste your Gemini API key (stored only in this browser)" className="flex-1 border border-slate-300 rounded-xl px-3 py-2 text-sm" />
            <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer" className="text-xs font-bold text-indigo-600 whitespace-nowrap">Get free key →</a>
          </div>
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6">
        
        {activeTab === 'pyq' && (
  <PastYearQuestionsTab
    renderOptionCard={renderOptionCard}
    bookmarks={bookmarks}
    missed={missed}
    flaggedQuestionIds={flaggedQuestionIds}
    toggleBookmark={toggleBookmark}
    setFlagTargetQuestion={setFlagTargetQuestion}
    setStats={setStats}
    setMissed={setMissed}
    currentUserId={authUser?.uid}
    currentUserName={authUser?.displayName}
  />
)}
        {/* =========================================================
            TAB 1: PRACTICE MODE (NEUTRAL UNTIL SELECTED)
           ========================================================= */}
       {activeTab === 'practice' && (
          <div className="space-y-5">
            {/* Subject Filter & Progress Bar */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 flex-1">
                <BookMarked className="w-5 h-5 text-indigo-600 shrink-0" />
                <select
                  value={practiceSubject}
                  onChange={(e) => handlePracticeSubjectChange(e.target.value)}
                  className="w-full sm:w-auto bg-slate-50 border border-slate-300 text-slate-800 text-sm font-semibold rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="All">All Subjects ({studyQuestions.length} Qs)</option>
                  {SUBJECTS.map(s => {
                    const count = studyQuestions.filter(q => q.subject === s.name).length;
                    return (
                      <option key={s.id} value={s.name}>
                        {s.icon} {s.name} ({count} Qs • Wt: {s.weight})
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-3 text-sm">
                <span className="font-semibold text-slate-600">
                  Question {filteredPracticeQuestions.length > 0 ? currentQIndex + 1 : 0} of {filteredPracticeQuestions.length}
                </span>

                <button
                  type="button"
                  onClick={handleBackPracticeQuestion}
                  disabled={practiceHistoryIdx <= 0}
                  className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 font-semibold text-xs hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Back
                </button>

                <button
                  type="button"
                  onClick={handleNextPracticeQuestion}
                  disabled={filteredPracticeQuestions.length <= 1 && practiceHistoryIdx >= practiceHistory.length - 1}
                  className="px-3.5 py-2 rounded-xl bg-slate-900 text-white font-semibold text-xs hover:bg-slate-800 disabled:opacity-40 flex items-center gap-1"
                >
                  <span>Skip / Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Review modes */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 flex-wrap">
                {[
                  { id: 'all', label: 'All questions' },
                  { id: 'missed', label: `Review wrong answers (${Object.keys(missed).filter(id => studyQuestions.some(q => q.id === id)).length})` },
                  { id: 'bookmarked', label: `Bookmarked (${bookmarks.filter(id => studyQuestions.some(q => q.id === id)).length})` }
                ].map(m => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setPracticeMode(m.id);
                      let nextPool = practiceSubject === 'All' ? studyQuestions : studyQuestions.filter(q => q.subject === practiceSubject);
                      if (m.id === 'missed') nextPool = nextPool.filter(q => missed[q.id]);
                      if (m.id === 'bookmarked') nextPool = nextPool.filter(q => bookmarks.includes(q.id));
                      startPracticeHistoryWithPool(nextPool);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold border ${practiceMode === m.id ? 'bg-indigo-600 text-white border-transparent' : 'bg-white text-slate-700 border-slate-200'}`}
                  >
                    {m.label}
                  </button>
                ))}
                {practiceMode === 'missed' && <span className="text-[11px] text-slate-500">Answer correctly once and it leaves this list.</span>}
              </div>

              <button
                type="button"
                onClick={() => {
                  const nextCore = !coreOnlyMode;
                  setCoreOnlyMode(nextCore);
                  const nextStudyPool = nextCore
                    ? questions.filter(q => !isUserUploaded(q))
                    : questions;
                  let nextPool = practiceSubject === 'All'
                    ? nextStudyPool
                    : nextStudyPool.filter(q => q.subject === practiceSubject);
                  if (practiceMode === 'missed') nextPool = nextPool.filter(q => missed[q.id]);
                  if (practiceMode === 'bookmarked') nextPool = nextPool.filter(q => bookmarks.includes(q.id));
                  startPracticeHistoryWithPool(nextPool);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition ${
                  coreOnlyMode
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {coreOnlyMode ? 'Core Questions Only: ON' : 'Core Questions Only: OFF'}
              </button>
            </div>

            {/* Active Question Card */}
{activeQuestion ? (
  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
    <div className="bg-slate-50 px-5 py-3 border-b border-slate-200 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-100 px-2.5 py-1 rounded-lg">
          {activeQuestion.subject}
        </span>
        {activeQuestion.isPyqInNormalPool && (
          <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 border border-amber-200 px-2.5 py-1 rounded-lg">
            {activeQuestion.pyqYearLabel}
          </span>
        )}
        <span className="text-[11px] font-medium text-slate-300 bg-white/10 border border-white/15 px-2.5 py-0.5 rounded-lg">
          By {activeQuestion.createdByName || (activeQuestion.createdBy === currentUserId ? currentUserName : activeQuestion.createdBy) || 'Core Bank'}
        </span>
      </div>
      <span className="flex items-center gap-3">
        {missed[activeQuestion.id] && <span className="text-[11px] font-bold text-rose-600">Missed ×{missed[activeQuestion.id].count}</span>}
        <span className="text-xs text-slate-500 font-medium hidden sm:inline">Single Best Answer · ⌨ A–D / Enter</span>
        <button type="button" onClick={() => toggleBookmark(activeQuestion.id)} title="Bookmark" className={bookmarks.includes(activeQuestion.id) ? 'text-amber-500' : 'text-slate-400 hover:text-amber-500'}>
          <Bookmark className={`w-5 h-5 ${bookmarks.includes(activeQuestion.id) ? 'fill-current' : ''}`} />
        </button>
        {(() => {
          const alreadyFlagged = flaggedQuestionIds.includes(String(activeQuestion.id));
          return (
            <button
              type="button"
              onClick={() => setFlagTargetQuestion(activeQuestion)}
              title="Flag question for admin review"
              className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-xs font-semibold transition ${
                alreadyFlagged
                  ? 'border-amber-300 bg-amber-50 text-amber-800'
                  : 'border-slate-300 bg-white text-slate-600 hover:border-amber-400 hover:bg-amber-50 hover:text-amber-800'
              }`}
            >
              <span>🚩</span>
              <span>{alreadyFlagged ? 'Flagged' : 'Flag'}</span>
            </button>
          );
        })()}
      </span>
    </div>
                <div className="p-5 sm:p-7 space-y-6">
                  <p className="text-base sm:text-lg font-semibold text-slate-900 leading-relaxed">
                    {activeQuestion.stem}
                  </p>

                  {/* Options List */}
                  <div className="space-y-3">
                    {activeQuestion.options.map((opt, idx) =>
                      renderOptionCard(
                        opt,
                        idx,
                        selectedOption,
                        activeQuestion.correctIndex,
                        handleSelectPracticeOption,
                        true
                      )
                    )}
                  </div>

                  {/* Explanation & Distractor Analysis (Revealed ONLY after option click) */}
                  {selectedOption !== null && (
                    <div className="mt-6 pt-6 border-t border-slate-200 space-y-4 animate-fadeIn">
                      <div className={`p-4 rounded-xl border ${selectedOption === activeQuestion.correctIndex ? 'bg-emerald-50/70 border-emerald-200' : 'bg-amber-50/70 border-amber-200'}`}>
                        <div className="flex items-center gap-2 font-bold text-sm mb-1.5 text-slate-900">
                          <Brain className="w-4 h-4 text-indigo-600" />
                          <span>High-Yield Concept & Explanation</span>
                        </div>
                        <p className="text-sm text-slate-700 leading-relaxed">
                          {activeQuestion.explanation}
                        </p>
                      </div>

                      {/* Why Other Options Are Incorrect */}
                      {activeQuestion.distractors && (
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-2.5">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                            Why Other Options Are Incorrect
                          </h4>
                          <div className="space-y-2">
                            {activeQuestion.options.map((opt, idx) => {
                              if (idx === activeQuestion.correctIndex) return null;
                              const letters = ['A', 'B', 'C', 'D'];
                              const reason = activeQuestion.distractors[idx] || 'Does not fit the primary clinical presentation.';
                              return (
                                <div key={idx} className="text-xs sm:text-sm text-slate-700 flex items-start gap-2">
                                  <span className="font-bold text-rose-600 shrink-0">Option {letters[idx]}:</span>
                                  <span>{reason}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      <div className="flex justify-end pt-2">
                        <button
                          onClick={handleNextPracticeQuestion}
                          className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-sm flex items-center gap-2 transition-all"
                        >
                          <span>Next Question</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-10 text-center border border-slate-200">
                <p className="text-slate-600 font-medium mb-4">No questions available for this subject yet.</p>
                <button
                  onClick={() => setActiveTab('ai_gen')}
                  className="px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold"
                >
                  Generate Questions with AI
                </button>
              </div>
            )}
          </div>
        )}

        {/* =========================================================
            TAB 2: TIMED EXAM MODE (+1.0 / -0.25 MECEE SIMULATION)
           ========================================================= */}
        {activeTab === 'exam' && (
          <div className="space-y-5">
            {examStatus === 'idle' && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-10 max-w-2xl mx-auto text-center space-y-6">
                <div className="w-16 h-16 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto">
                  <Clock className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-extrabold text-slate-900">MECEE-PG Timed Mock Simulator</h2>
                  <p className="text-sm text-slate-600">
                    Test your speed and accuracy under real Nepal Medical Education Commission exam rules. Mixed exams draw questions using the exact MECEE subject blueprint (115 Clinical • 75 Basic • 10 CPD).
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3 text-left bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs sm:text-sm">
                  <div>
                    <span className="text-slate-500 block">Correct Answer</span>
                    <span className="font-bold text-emerald-600">+1.00 Mark</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Wrong Answer</span>
                    <span className="font-bold text-rose-600">-{examNeg.toFixed(2)} Mark</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Unattempted</span>
                    <span className="font-bold text-slate-700">0.00 Mark</span>
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-3 text-left">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">Subject</label>
                    <select value={examSubject} onChange={(e) => setExamSubject(e.target.value)} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm font-semibold bg-slate-50">
                      <option value="All">Mixed – MECEE Blueprint ({studyQuestions.length})</option>
                      {SUBJECTS.map(s => <option key={s.id} value={s.name}>{s.icon} {s.name} ({studyQuestions.filter(q => q.subject === s.name).length})</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">Negative Marking</label>
                    <select value={examNeg} onChange={(e) => setExamNeg(Number(e.target.value))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm font-semibold bg-slate-50">
                      <option value={0}>None (0)</option>
                      <option value={0.25}>−0.25 (MECEE)</option>
                      <option value={0.33}>−0.33 (1/3)</option>
                      <option value={0.5}>−0.5</option>
                      <option value={1}>−1 (Hardcore)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1">Time / Question</label>
                    <select value={examSecPerQ} onChange={(e) => setExamSecPerQ(Number(e.target.value))} className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm font-semibold bg-slate-50">
                      <option value={54}>54 s (real exam pace)</option>
                      <option value={60}>60 s</option>
                      <option value={90}>90 s</option>
                      <option value={30}>30 s (rapid fire)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2 text-left">
                  <div className="flex items-center justify-between gap-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                      Select Number of Questions (Available: {examSubject === 'All' ? studyQuestions.length : studyQuestions.filter(q => q.subject === examSubject).length})
                    </label>
                    <span className="text-xs font-semibold text-indigo-600">
                      Duration: {formatTime(Math.round(Math.min(examConfigCount, examSubject === 'All' ? studyQuestions.length : studyQuestions.filter(q => q.subject === examSubject).length) * examSecPerQ))}
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-2 sm:gap-3">
                    {[10, 25, 50, 100, 200].map(num => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setExamConfigCount(num)}
                        className={`py-3 rounded-xl font-bold text-xs sm:text-sm border-2 transition-all flex flex-col items-center justify-center ${
                          examConfigCount === num
                            ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <span>{num} Qs</span>
                        {num === 200 && <span className="text-[10px] font-semibold opacity-80">Full MECEE</span>}
                        {num === 100 && <span className="text-[10px] font-semibold opacity-80">Half Mock</span>}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={startTimedExam}
                  className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-base shadow-md flex items-center justify-center gap-2 transition-all"
                >
                  <Play className="w-5 h-5" />
                  <span>Start Timed Exam Now</span>
                </button>
              </div>
            )}

           {examStatus === 'running' && examQuestions[examCurrentIdx] && (() => {
  const currentExamQ = examQuestions[examCurrentIdx];
  const alreadyFlagged = flaggedQuestionIds.includes(String(currentExamQ.id));
  const isBookmarked = bookmarks.includes(currentExamQ.id);

  return (
    <div className="space-y-4">
      {/* Exam Sticky Status Bar */}
      <div className="bg-slate-900 text-white p-4 rounded-2xl flex flex-wrap items-center justify-between gap-3 shadow-md">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold uppercase bg-indigo-600 px-2.5 py-1 rounded-lg">
            Q {examCurrentIdx + 1} / {examQuestions.length}
          </span>
          <span className="text-xs text-slate-300 hidden sm:inline">
            Answered: {Object.keys(examAnswers).length} of {examQuestions.length}
          </span>
        </div>

        <div className={`flex items-center gap-2 font-mono text-lg font-extrabold px-3 py-1 rounded-xl ${timeLeft < 60 ? 'bg-rose-600 animate-pulse' : 'bg-slate-800 text-amber-400'}`}>
          <Clock className="w-4 h-4" />
          <span>{formatTime(timeLeft)}</span>
        </div>

        <button
          onClick={submitTimedExam}
          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold shadow"
        >
          Submit Exam
        </button>
      </div>

      {/* Question Palette Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {examQuestions.map((_, i) => {
          const isAnswered = examAnswers[i] !== undefined;
          const isCurrent = i === examCurrentIdx;
          return (
            <button
              key={i}
              onClick={() => setExamCurrentIdx(i)}
              className={`w-9 h-9 rounded-xl text-xs font-bold shrink-0 border transition-all ${
                isCurrent
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : isAnswered
                  ? 'border-indigo-200 bg-indigo-100 text-indigo-800'
                  : 'border-slate-200 bg-white text-slate-600'
              }`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>

      {/* Current Exam Question Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-7 space-y-6">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold uppercase text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg">
              {currentExamQ.subject}
            </span>
            {currentExamQ.isPyqInNormalPool && (
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 border border-amber-200 px-2.5 py-1 rounded-lg">
                {currentExamQ.pyqYearLabel}
              </span>
            )}
            <span className="text-[11px] font-medium text-slate-300 bg-white/10 border border-white/15 px-2.5 py-0.5 rounded-lg">
              By {currentExamQ.createdByName || (currentExamQ.createdBy === currentUserId ? currentUserName : currentExamQ.createdBy) || 'Core Bank'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-400 font-medium hidden sm:inline">
              ⌨ A–D · ←/→
            </span>

            <button
              type="button"
              onClick={() => toggleBookmark(currentExamQ.id)}
              title="Bookmark"
              className={isBookmarked ? 'text-amber-500' : 'text-slate-400 hover:text-amber-500'}
            >
              <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>

            <button
              type="button"
              onClick={() => setFlagTargetQuestion(currentExamQ)}
              title="Flag question for admin review"
              className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-xs font-semibold transition ${
                alreadyFlagged
                  ? 'border-amber-300 bg-amber-50 text-amber-800'
                  : 'border-slate-300 bg-white text-slate-600 hover:border-amber-400 hover:bg-amber-50 hover:text-amber-800'
              }`}
            >
              <span>🚩</span>
              <span>{alreadyFlagged ? 'Flagged' : 'Flag'}</span>
            </button>

            {examAnswers[examCurrentIdx] !== undefined && (
              <button
                onClick={() => {
                  const copy = { ...examAnswers };
                  delete copy[examCurrentIdx];
                  setExamAnswers(copy);
                }}
                className="text-xs text-slate-500 hover:text-rose-600 font-semibold"
              >
                Clear Selection
              </button>
            )}
          </div>
        </div>

        <p className="text-base sm:text-lg font-semibold text-slate-900 leading-relaxed">
          {currentExamQ.stem}
        </p>

        <div className="space-y-3">
          {currentExamQ.options.map((opt, idx) =>
            renderOptionCard(
              opt,
              idx,
              examAnswers[examCurrentIdx],
              currentExamQ.correctIndex,
              (chosen) => setExamAnswers(prev => ({ ...prev, [examCurrentIdx]: chosen })),
              false // Do NOT reveal answers until exam is submitted
            )
          )}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <button
            onClick={() => setExamCurrentIdx(prev => Math.max(0, prev - 1))}
            disabled={examCurrentIdx === 0}
            className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-xs sm:text-sm font-bold disabled:opacity-40"
          >
            Previous
          </button>

          {examCurrentIdx < examQuestions.length - 1 ? (
            <button
              onClick={() => setExamCurrentIdx(prev => prev + 1)}
              className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-bold flex items-center gap-1"
            >
              <span>Save & Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={submitTimedExam}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-bold"
            >
              Finish & Submit Exam
            </button>
          )}
        </div>
      </div>
    </div>
  );
})()}
           {examStatus === 'submitted' && examScoreSummary && (
  <div className="space-y-6">
    {/* Score Summary Banner */}
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">Exam Scorecard</span>
          <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
            Net Score: {examScoreSummary.netScore.toFixed(2)} / {examScoreSummary.maxScore.toFixed(2)}
          </h2>
        </div>
        <button
          onClick={() => setExamStatus('idle')}
          className="px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-bold flex items-center gap-2 self-start"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Take Another Exam</span>
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 pt-6 text-center">
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
          <span className="text-2xl font-extrabold text-emerald-700">{examScoreSummary.correct}</span>
          <span className="block text-xs font-bold text-emerald-800 mt-1">Correct (+{examScoreSummary.correct})</span>
        </div>
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200">
          <span className="text-2xl font-extrabold text-rose-700">{examScoreSummary.wrong}</span>
          <span className="block text-xs font-bold text-rose-800 mt-1">Wrong (-{(examScoreSummary.wrong * examNeg).toFixed(2)})</span>
        </div>
        <div className="p-4 rounded-xl bg-slate-100 border border-slate-200">
          <span className="text-2xl font-extrabold text-slate-700">{examScoreSummary.unattempted}</span>
          <span className="block text-xs font-bold text-slate-600 mt-1">Skipped (0.00)</span>
        </div>
      </div>
    </div>

    {/* Post-Exam Detailed Review */}
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-slate-900">Detailed Solution & Distractor Review</h3>
      {examQuestions.map((q, idx) => {
        const userAns = examAnswers[idx];
        const letters = ['A', 'B', 'C', 'D'];
        const alreadyFlagged = flaggedQuestionIds.includes(String(q.id));
        const isBookmarked = bookmarks.includes(q.id);

        return (
          <div key={q.id} className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg">
                  Q{idx + 1} • {q.subject}
                </span>
                {q.isPyqInNormalPool && (
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100 border border-amber-200 px-2.5 py-1 rounded-lg">
                    {q.pyqYearLabel}
                  </span>
                )}
                <span className="text-[11px] font-medium text-slate-300 bg-white/10 border border-white/15 px-2.5 py-0.5 rounded-lg">
                  By {q.createdByName || (q.createdBy === currentUserId ? currentUserName : q.createdBy) || 'Core Bank'}
                </span>
              </div>

              <div className="flex items-center gap-2.5 flex-wrap">
                <button
                  type="button"
                  onClick={() => toggleBookmark(q.id)}
                  title="Bookmark"
                  className={isBookmarked ? 'text-amber-500' : 'text-slate-400 hover:text-amber-500'}
                >
                  <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-current' : ''}`} />
                </button>

                <button
                  type="button"
                  onClick={() => setFlagTargetQuestion(q)}
                  title="Flag question for admin review"
                  className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-xs font-semibold transition ${
                    alreadyFlagged
                      ? 'border-amber-300 bg-amber-50 text-amber-800'
                      : 'border-slate-300 bg-white text-slate-600 hover:border-amber-400 hover:bg-amber-50 hover:text-amber-800'
                  }`}
                >
                  <span>🚩</span>
                  <span>{alreadyFlagged ? 'Flagged' : 'Flag'}</span>
                </button>

                <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
                  userAns === undefined
                    ? 'bg-slate-100 text-slate-600'
                    : userAns === q.correctIndex
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-rose-100 text-rose-800'
                }`}>
                  {userAns === undefined
                    ? 'Unattempted (0)'
                    : userAns === q.correctIndex
                    ? 'Correct (+1.0)'
                    : `Your Ans: ${letters[userAns]} (-${examNeg})`}
                </span>
              </div>
            </div>

            <p className="font-semibold text-slate-900 text-sm sm:text-base">{q.stem}</p>

            <div className="grid sm:grid-cols-2 gap-2 text-xs sm:text-sm">
              {q.options.map((opt, oIdx) => (
                <div
                  key={oIdx}
                  className={`p-3 rounded-xl border ${
                    oIdx === q.correctIndex
                      ? 'bg-emerald-50 border-emerald-400 font-bold text-emerald-950'
                      : oIdx === userAns
                      ? 'bg-rose-50 border-rose-400 text-rose-950'
                      : 'bg-slate-50 border-slate-200 text-slate-600'
                  }`}
                >
                  <span className="font-bold mr-1.5">{letters[oIdx]}.</span>
                  {opt}
                </div>
              ))}
            </div>

            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-700 space-y-1.5">
              <p><strong className="text-slate-900">Explanation:</strong> {q.explanation}</p>
            </div>
          </div>
        );
      })}
    </div>
  </div>
)}
          </div>
        )}

        {/* =========================================================
            TAB 3: HIGH-YIELD REVISION (ONE-LINERS & BUZZWORDS)
           ========================================================= */}
        {activeTab === 'high_yield' && (
          <div className="space-y-5">
            {/* Search, Filter & Add Header */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-amber-500" />
                    <span>High-Yield One-Liners & Buzzwords</span>
                  </h2>
                  <p className="text-xs text-slate-500">Rapid last-minute recall pearls organized by MECEE-PG subjects</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (!user) return handleGoogleLogin();
                    setShowHyForm((prev) => !prev);
                  }}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-bold flex items-center gap-1.5 self-start"
                >
                  <FilePlus className="w-4 h-4" />
                  <span>{showHyForm ? 'Close Form' : 'Add High-Yield Note'}</span>
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 pt-1">
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    value={hySearch}
                    onChange={(e) => setHySearch(e.target.value)}
                    placeholder="Search buzzwords, signs, drugs, or topics..."
                    className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <select
                  value={hySubjectFilter}
                  onChange={(e) => { setHySubjectFilter(e.target.value); setHyTopic('All'); }}
                  className="bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="All">All Subjects ({highYieldNotes.length} Cards)</option>
                  {SUBJECTS.map(s => (
                    <option key={s.id} value={s.name}>{s.icon} {s.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Toggleable Community Publish Form */}
            {showHyForm && user && (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!sharedForm.title.trim() || !sharedForm.pearl.trim()) return;
                  setSharedUploading(true);
                  try {
                    await publishSharedNote({
                      ...sharedForm,
                      topic: sharedForm.topic.trim(),
                      title: sharedForm.title.trim(),
                      buzzwords: sharedForm.buzzwords.trim(),
                      goldStandard: sharedForm.goldStandard.trim(),
                      treatmentOfChoice: sharedForm.treatmentOfChoice.trim(),
                      pearl: sharedForm.pearl.trim()
                    });
                    setSharedForm((prev) => ({
                      ...prev,
                      topic: '',
                      title: '',
                      buzzwords: '',
                      goldStandard: '',
                      treatmentOfChoice: '',
                      pearl: ''
                    }));
                    setShowHyForm(false);
                  } finally {
                    setSharedUploading(false);
                  }
                }}
                className="bg-white p-5 rounded-2xl border-2 border-indigo-200 shadow-sm space-y-4 text-left"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-slate-900 text-base">Publish Flashcard to Community</h3>
                  <span className="text-xs text-slate-500">Posting as {user.displayName}</span>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Subject</label>
                    <select
                      value={sharedForm.subject}
                      onChange={(e) => setSharedForm({ ...sharedForm, subject: e.target.value })}
                      className="w-full border border-slate-300 bg-slate-50 rounded-xl px-3 py-2 text-sm font-semibold text-slate-800"
                    >
                      {SUBJECTS.map((s) => (
                        <option key={s.id} value={s.name}>{s.icon} {s.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Sub-Topic</label>
                    <input
                      type="text"
                      placeholder="e.g., Cardiology, Cranial Nerves..."
                      value={sharedForm.topic}
                      onChange={(e) => setSharedForm({ ...sharedForm, topic: e.target.value })}
                      className="w-full border border-slate-300 bg-slate-50 rounded-xl px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Card Title *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Nephrotic vs Nephritic Syndrome"
                      value={sharedForm.title}
                      onChange={(e) => setSharedForm({ ...sharedForm, title: e.target.value })}
                      className="w-full border border-slate-300 bg-slate-50 rounded-xl px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Classic Buzzwords / Triads</label>
                    <input
                      type="text"
                      placeholder="e.g., RBC casts, Smoky urine, Periorbital edema"
                      value={sharedForm.buzzwords}
                      onChange={(e) => setSharedForm({ ...sharedForm, buzzwords: e.target.value })}
                      className="w-full border border-slate-300 bg-slate-50 rounded-xl px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Gold Standard Investigation</label>
                    <input
                      type="text"
                      placeholder="e.g., Renal Biopsy with Immunofluorescence"
                      value={sharedForm.goldStandard}
                      onChange={(e) => setSharedForm({ ...sharedForm, goldStandard: e.target.value })}
                      className="w-full border border-slate-300 bg-slate-50 rounded-xl px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Treatment / Drug of Choice</label>
                    <input
                      type="text"
                      placeholder="e.g., Corticosteroids (Minimal Change Disease)"
                      value={sharedForm.treatmentOfChoice}
                      onChange={(e) => setSharedForm({ ...sharedForm, treatmentOfChoice: e.target.value })}
                      className="w-full border border-slate-300 bg-slate-50 rounded-xl px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">High-Yield One-Liner Pearl *</label>
                  <textarea
                    required
                    rows={2}
                    placeholder="Key exam takeaway..."
                    value={sharedForm.pearl}
                    onChange={(e) => setSharedForm({ ...sharedForm, pearl: e.target.value })}
                    className="w-full border border-slate-300 bg-slate-50 rounded-xl px-3 py-2 text-sm"
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowHyForm(false)}
                    className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={sharedUploading}
                    className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white text-xs font-bold"
                  >
                    {sharedUploading ? 'Publishing...' : 'Publish Flashcard to Group'}
                  </button>
                </div>
              </form>
            )}

            {/* Spaced repetition session */}
            {hyReview && (() => {
              const now = Date.now();
              const queue = filteredHighYield.filter(n => !hySrs[n.id] || hySrs[n.id].due <= now).sort((a, b) => (hySrs[a.id]?.due || 0) - (hySrs[b.id]?.due || 0));
              const card = queue[0];
              const mastered = filteredHighYield.filter(n => (hySrs[n.id]?.box || 0) >= 3).length;
              if (!card) return (
                <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-2">
                  <p className="text-lg font-extrabold text-slate-900">All caught up 🎉</p>
                  <p className="text-sm text-slate-600">No cards due. {mastered}/{filteredHighYield.length} are in long-term boxes (7+ day intervals).</p>
                </div>
              );
              return (
                <div className="bg-white rounded-2xl border-2 border-indigo-300 shadow-sm p-6 sm:p-8 space-y-5 max-w-2xl mx-auto">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg">{card.subject} · {card.topic}</span>
                    <span className="text-slate-500">{queue.length} due · Box {(hySrs[card.id]?.box ?? 0) + 1}/6</span>
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900">{card.title}</h3>
                  <p className="text-xs text-slate-500">Recall the buzzwords, gold standard, treatment and pearl — then reveal.</p>
                  {!hyShow ? (
                    <button onClick={() => setHyShow(true)} className="w-full py-3 rounded-xl bg-indigo-600 text-white font-bold text-sm">Show Answer</button>
                  ) : (
                    <>
                      <div className="space-y-2 text-sm animate-fadeIn">
                        <div className="bg-amber-50 border border-amber-200 p-2.5 rounded-xl"><b className="text-amber-900">Buzzwords: </b><span className="text-amber-950">{card.buzzwords}</span></div>
                        <div className="bg-slate-50 border border-slate-200 p-2.5 rounded-xl"><b className="text-slate-800">Gold Standard: </b><span className="text-slate-700">{card.goldStandard}</span></div>
                        <div className="bg-emerald-50 border border-emerald-200 p-2.5 rounded-xl"><b className="text-emerald-900">Tx / DOC: </b><span className="text-emerald-950">{card.treatmentOfChoice}</span></div>
                        <p className="text-slate-700"><b className="text-indigo-700">Pearl: </b>{card.pearl}</p>
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        {[['Again', 'bg-rose-600'], ['Hard', 'bg-amber-600'], ['Good', 'bg-emerald-600'], ['Easy', 'bg-sky-600']].map(([label, bg], g) => (
                          <button key={label} onClick={() => rateHy(card.id, g)} className={`py-2.5 rounded-xl text-white text-xs font-bold ${bg}`}>{label}</button>
                        ))}
                      </div>
                      <p className="text-[11px] text-slate-500 text-center">Again = now · Hard = 1d · Good/Easy move up the 1·3·7·14·30-day boxes</p>
                    </>
                  )}
                </div>
              );
            })()}

            {/* Two-Column Layout: Main Window (Left) + AI Generator (Right) */}
            <div className="grid lg:grid-cols-12 gap-5 items-start">
              {/* Main Left Window */}
              <div className="lg:col-span-8 space-y-5">
                {/* High Yield Cards Grid (Collapsed by default) */}
                <div className={`grid md:grid-cols-2 gap-3 ${hyReview ? 'hidden' : ''}`}>
                  {filteredHighYield.map((note) => {
                    const isOpen = !!expandedHyIds[note.id];
                    return (
                      <div
                        key={note.id}
                        onClick={() => toggleHyCard(note.id)}
                        className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-2.5 cursor-pointer hover:border-indigo-300 transition text-left"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700">
                            {note.subject}
                          </span>
                          <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                            <span className="text-[11px] font-bold text-slate-500">
                              {isOpen ? '▲' : '▼'}
                            </span>
                            <button
                              type="button"
                              title="Delete card"
                              onClick={() => {
                                setHighYieldNotes((p) => p.filter((n) => n.id !== note.id));
                                try {
                                  const d = JSON.parse(localStorage.getItem('mecee_hy_deleted_v1') || '[]');
                                  localStorage.setItem('mecee_hy_deleted_v1', JSON.stringify([...d, note.id]));
                                } catch (e) {
                                  console.error(e);
                                }
                              }}
                              className="text-slate-400 hover:text-rose-500"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
                          {note.title || note.topic}
                        </h3>

                        {isOpen && (
                          <div
                            onClick={(e) => e.stopPropagation()}
                            className="space-y-3 pt-2 border-t border-slate-100 animate-fadeIn"
                          >
                            <div className="text-xs font-bold text-slate-700">{note.title}</div>
                            <div className="space-y-2 text-xs sm:text-sm">
                              <div className="bg-amber-50 border border-amber-200/80 p-2.5 rounded-xl">
                                <span className="font-bold text-amber-900">Buzzwords: </span>
                                <span className="text-amber-950">{note.buzzwords}</span>
                              </div>
                              <div className="bg-slate-50 border border-slate-200/80 p-2.5 rounded-xl">
                                <span className="font-bold text-slate-800">Gold Standard: </span>
                                <span className="text-slate-700">{note.goldStandard}</span>
                              </div>
                              <div className="bg-emerald-50 border border-emerald-200/80 p-2.5 rounded-xl">
                                <span className="font-bold text-emerald-900">Tx / DOC: </span>
                                <span className="text-emerald-950">{note.treatmentOfChoice}</span>
                              </div>
                            </div>

                            <div
                              onClick={() => setHyRevealed((r) => ({ ...r, [note.id]: true }))}
                              className={`pt-2 border-t border-slate-100 text-xs sm:text-sm text-slate-700 ${
                                hyRecall && !hyRevealed[note.id] ? 'mx-blur cursor-pointer' : ''
                              }`}
                            >
                              <strong className="text-indigo-700">Exam Pearl: </strong>
                              {note.pearl}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Shared Live Community Feed (Left Main Window) */}
                <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900">
                        Community Shared Notes ({sharedNotes.length})
                      </h3>
                      <p className="text-xs text-slate-500">Live flashcards & buzzwords synced across your study group</p>
                    </div>
                    {user ? (
                      <button
                        onClick={handleLogout}
                        className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700"
                      >
                        Sign Out ({user.displayName})
                      </button>
                    ) : (
                      <button
                        onClick={handleGoogleLogin}
                        className="px-3 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white"
                      >
                        Sign in with Google to Post
                      </button>
                    )}
                  </div>

                  <div className="grid md:grid-cols-2 gap-3">
                    {[...sharedNotes]
                      .sort((a, b) => {
                        const engA = (a.likedBy?.length || 0) + (a.comments?.length || 0);
                        const engB = (b.likedBy?.length || 0) + (b.comments?.length || 0);
                        return engB - engA;
                      })
                      .map((n) => {
                        const likes = Array.isArray(n.likedBy) ? n.likedBy : [];
                        const comments = Array.isArray(n.comments) ? n.comments : [];
                        const isLiked = user
                          ? likes.some((item) =>
                              typeof item === 'string' ? item === user.uid : item.uid === user.uid
                            )
                          : false;
                        const showComments = !!openComments[n.id];
                        const showLikes = !!openLikes[n.id];
                        const isOpen = !!expandedHyIds[`comm-${n.id}`];

                        return (
                          <div
  key={n.id}
  onClick={() => toggleHyCard(`comm-${n.id}`)}
  className="bg-white hover:bg-indigo-50/30 rounded-2xl border border-slate-200 shadow-sm p-4 space-y-2.5 cursor-pointer hover:border-indigo-300 transition text-left"
>
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700">
                                {n.subject}
                              </span>
                              <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                                {user?.uid === n.authorId && (
                                  <button
                                    onClick={() => removeSharedNote(n.id)}
                                    className="text-xs font-semibold text-rose-600 hover:underline"
                                  >
                                    Delete
                                  </button>
                                )}
                                <span className="text-[11px] font-bold text-slate-500">
                                  {isOpen ? '▲' : '▼'}
                                </span>
                              </div>
                            </div>

                            <div className="font-extrabold text-slate-900 text-sm sm:text-base">
                              {n.title || n.topic}
                            </div>

                            {isOpen && (
                              <div
                                onClick={(e) => e.stopPropagation()}
                                className="space-y-3 pt-2 border-t border-slate-200/80 animate-fadeIn"
                              >
                                <div className="text-xs font-bold text-slate-700">{n.title}</div>

                                <div className="space-y-1.5 text-xs sm:text-sm">
                                  {n.buzzwords && (
                                    <div className="bg-amber-50 border border-amber-200/80 p-2 rounded-xl">
                                      <span className="font-bold text-amber-900">Buzzwords: </span>
                                      <span className="text-amber-950">{n.buzzwords}</span>
                                    </div>
                                  )}
                                  {n.goldStandard && (
                                    <div className="bg-slate-200 border border-slate-300 p-2 rounded-xl">
                                      <span className="font-extrabold text-black">Gold Standard: </span>
                                      <span className="text-slate-950 font-medium">{n.goldStandard}</span>
                                    </div>
                                  )}
                                  {n.treatmentOfChoice && (
                                    <div className="bg-emerald-50 border border-emerald-200/80 p-2 rounded-xl">
                                      <span className="font-bold text-emerald-900">Tx / DOC: </span>
                                      <span className="text-emerald-950">{n.treatmentOfChoice}</span>
                                    </div>
                                  )}
                                  {n.content && (
                                    <p className="text-sm whitespace-pre-wrap text-slate-700">{n.content}</p>
                                  )}
                                </div>

                                <div className="pt-2.5 border-t border-slate-200/80 space-y-2.5">
                                {n.pearl && (
  <div
    onClick={() =>
      setHyRevealed((r) => ({ ...r, [`comm-${n.id}`]: true }))
    }
    className={`text-xs sm:text-sm text-slate-700 ${
      hyRecall && !hyRevealed[`comm-${n.id}`] ? 'mx-blur cursor-pointer' : ''
    }`}
  >
    <strong className="text-indigo-700">Exam Pearl: </strong>
    {n.pearl}
  </div>
)}

                                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                                    <span>By {n.authorName}</span>
                                    <div className="flex items-center gap-1.5">
                                      <button
                                        type="button"
                                        onClick={() => toggleLikeNote(n)}
                                        title={isLiked ? 'Unlike' : 'Like'}
                                        className={`px-2.5 py-1 rounded-lg font-sans font-semibold border transition ${
                                          isLiked
                                            ? 'bg-rose-50 border-rose-300 text-rose-700'
                                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
                                        }`}
                                      >
                                        {isLiked ? '❤️' : '🤍'} {likes.length}
                                      </button>

                                      {likes.length > 0 && (
                                        <div
                                          className="relative inline-block"
                                          onMouseEnter={() =>
                                            setOpenLikes((prev) => ({ ...prev, [n.id]: true }))
                                          }
                                          onMouseLeave={() =>
                                            setOpenLikes((prev) => ({ ...prev, [n.id]: false }))
                                          }
                                        >
                                          <button
                                            type="button"
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              setOpenLikes((prev) => ({ ...prev, [n.id]: !prev[n.id] }));
                                            }}
                                            className="px-2 py-1 rounded-lg font-sans text-[11px] font-medium bg-white border border-slate-200 text-slate-600 hover:bg-slate-100"
                                          >
                                            {showLikes ? 'Hide likes' : 'Liked by'}
                                          </button>

                                          {showLikes && (
                                            <div
                                              onClick={(e) => e.stopPropagation()}
                                              className="absolute bottom-full left-0 mb-2 w-48 max-h-44 overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-xl p-2.5 z-30 text-xs"
                                            >
                                              <div className="font-bold text-slate-700 pb-1.5 mb-1.5 border-b border-slate-100">
                                                Liked by ({likes.length})
                                              </div>
                                              <ul className="space-y-1">
                                                {likes.map((item, idx) => {
                                                  const likerName =
                                                    typeof item === 'string' ? 'Peer Contributor' : item.name || 'Peer Contributor';
                                                  return (
                                                    <li
                                                      key={item.uid || item || idx}
                                                      className="text-slate-600 truncate flex items-center gap-1.5"
                                                    >
                                                      <span className="text-rose-500">❤️</span>
                                                      <span>{likerName}</span>
                                                    </li>
                                                  );
                                                })}
                                              </ul>
                                            </div>
                                          )}
                                        </div>
                                      )}

                                      <button
                                        type="button"
                                        onClick={() =>
                                          setOpenComments((prev) => ({ ...prev, [n.id]: !prev[n.id] }))
                                        }
                                        title="Toggle comments"
                                        className={`px-2.5 py-1 rounded-lg font-sans font-semibold border transition ${
                                          showComments
                                            ? 'bg-indigo-50 border-indigo-300 text-indigo-700'
                                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
                                        }`}
                                      >
                                        💬 {comments.length}
                                      </button>
                                    </div>
                                  </div>

                                  {showComments && (
                                    <div className="space-y-2 pt-1 text-left font-sans">
                                      {comments.length > 0 ? (
                                        <div className="space-y-1.5 bg-white border border-slate-200/80 rounded-xl p-2.5 max-h-36 overflow-y-auto text-left">
                                          {comments.map((c) => (
                                            <div key={c.id} className="text-xs text-slate-700 text-left font-sans font-normal leading-relaxed">
                                              <span className="font-semibold text-slate-900">{c.authorName}: </span>
                                              <span>{c.text}</span>
                                            </div>
                                          ))}
                                        </div>
                                      ) : (
                                        <p className="text-xs text-slate-400 text-left font-sans">No comments yet.</p>
                                      )}

                                      {user && (
                                        <form
                                          onSubmit={async (e) => {
                                            e.preventDefault();
                                            const draft = commentDrafts[n.id] || '';
                                            if (!draft.trim()) return;
                                            await addCommentToNote(n.id, draft);
                                            setCommentDrafts((prev) => ({ ...prev, [n.id]: '' }));
                                          }}
                                          className="flex gap-1.5"
                                        >
                                          <input
                                            type="text"
                                            placeholder="Add a comment or mnemonic..."
                                            value={commentDrafts[n.id] || ''}
                                            onChange={(e) =>
                                              setCommentDrafts((prev) => ({ ...prev, [n.id]: e.target.value }))
                                            }
                                            className="flex-1 border border-slate-300 bg-white rounded-lg px-2.5 py-1.5 text-xs text-left font-sans font-normal text-slate-800"
                                          />
                                          <button
                                            type="submit"
                                            className="px-3 py-1.5 rounded-lg text-xs font-sans font-semibold bg-indigo-600 hover:bg-indigo-700 text-white"
                                          >
                                            Post
                                          </button>
                                        </form>
                                      )}
                                    </div>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                  </div>
                </div>
              </div>

              {/* Right Window: Generate Cards with AI */}
              <aside className="lg:col-span-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3 lg:sticky lg:top-20 text-left">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" /> Generate cards with AI
                  </span>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <button
                      type="button"
                      onClick={() => { setHyRecall((v) => !v); setHyRevealed({}); }}
                      className={`px-2.5 py-1 rounded-xl text-[11px] font-bold flex items-center gap-1 border ${hyRecall ? 'bg-indigo-600 text-white border-transparent' : 'border-slate-300 text-slate-700'}`}
                    >
                      <EyeOff className="w-3 h-3" /> Recall {hyRecall ? 'ON' : 'OFF'}
                    </button>
                    <button
                      type="button"
                      onClick={() => { setHyReview((v) => !v); setHyShow(false); }}
                      className={`px-2.5 py-1 rounded-xl text-[11px] font-bold flex items-center gap-1 border ${hyReview ? 'bg-indigo-600 text-white border-transparent' : 'border-slate-300 text-slate-700'}`}
                    >
                      <RefreshCw className="w-3 h-3" /> Due ({filteredHighYield.filter((n) => !hySrs[n.id] || hySrs[n.id].due <= Date.now()).length})
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <select
                    value={hyAiSubject}
                    onChange={(e) => setHyAiSubject(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold bg-slate-50"
                  >
                    {SUBJECTS.map((s) => (
                      <option key={s.id} value={s.name}>{s.icon} {s.name}</option>
                    ))}
                  </select>
                  <input
                    value={hyAiTopic}
                    onChange={(e) => setHyAiTopic(e.target.value)}
                    placeholder="Topic (optional) e.g. Nephrology"
                    className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs bg-slate-50"
                  />
                  <select
                    value={hyAiCount}
                    onChange={(e) => setHyAiCount(Number(e.target.value))}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold bg-slate-50"
                  >
                    {[1, 4, 6, 8, 10].map((n) => (
                      <option key={n} value={n}>{n} {n === 1 ? 'card' : 'cards'}</option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={generateAiHighYield}
                  disabled={hyAiLoading}
                  className="w-full py-2.5 rounded-xl bg-indigo-600 disabled:opacity-60 text-white text-sm font-bold flex items-center justify-center gap-2"
                >
                  {hyAiLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4" />}
                  <span>{hyAiLoading ? 'Writing high-yield cards…' : 'Generate High-Yield Cards'}</span>
                </button>

                {hyAiNote && <p className="text-xs font-semibold text-slate-700">{hyAiNote}</p>}

                {(() => {
                  const topics = [...new Set(highYieldNotes.filter((n) => hySubjectFilter === 'All' || n.subject === hySubjectFilter).map((n) => n.topic))];
                  return topics.length > 1 && (
                    <div className="pt-2 border-t border-slate-100 space-y-1.5">
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">Filter by Topic</span>
                      <div className="flex gap-1.5 flex-wrap">
                        {['All', ...topics].map((t) => (
                          <button
                            type="button"
                            key={t}
                            onClick={() => setHyTopic(t)}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${hyTopic === t ? 'bg-indigo-600 text-white border-transparent' : 'bg-white text-slate-700 border-slate-200'}`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </aside>
            </div>
          </div>
        )}
        {/* =========================================================
            TAB 4: AI QUESTION GENERATOR (GEMINI POWERED)
           ========================================================= */}
        {activeTab === 'ai_gen' && (
          <div className="space-y-5 max-w-3xl mx-auto">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900">AI Clinical Vignette Generator</h2>
                  <p className="text-xs text-slate-500">Generates board-style MCQs with full distractor analysis</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">Target Subject</label>
                  <select
                    value={aiSubject}
                    onChange={(e) => setAiSubject(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2.5 text-sm font-semibold bg-slate-50"
                  >
                    {SUBJECTS.map(s => (
                      <option key={s.id} value={s.name}>{s.icon} {s.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">Specific Topic (Optional)</label>
                  <input
                    type="text"
                    value={aiTopic}
                    onChange={(e) => setAiTopic(e.target.value)}
                    placeholder="e.g., Acute Pancreatitis, Brachial Plexus..."
                    className="w-full border border-slate-300 rounded-xl px-3 py-2.5 text-sm bg-slate-50"
                  />
                </div>
              </div>

              <button
                onClick={generateAiQuestion}
                disabled={aiLoading}
                className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-all"
              >
                {aiLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Crafting Clinical Case & Distractors...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate New MECEE-PG Question</span>
                  </>
                )}
              </button>

              <div className="p-4 rounded-xl border border-indigo-200 bg-indigo-50/50 space-y-3">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <span className="text-xs font-bold uppercase text-indigo-700">Batch mode · auto-saves to Q-Bank</span>
                  <select value={aiBatchN} onChange={(e) => setAiBatchN(Number(e.target.value))} className="border border-slate-300 rounded-lg px-2 py-1 text-xs font-bold bg-white">
                    {[5, 10, 15].map(n => <option key={n} value={n}>{n} questions</option>)}
                  </select>
                </div>
                <button onClick={generateAiBatch} disabled={aiBatchLoading} className="w-full py-2.5 rounded-xl bg-indigo-600 disabled:opacity-60 text-white font-bold text-sm flex items-center justify-center gap-2">
                  {aiBatchLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  <span>{aiBatchLoading ? 'Generating batch…' : `Generate ${aiBatchN} & Save`}</span>
                </button>
                {aiBatchNote && <p className="text-xs font-semibold text-slate-700">{aiBatchNote}</p>}
              </div>

              {aiError && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs sm:text-sm flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{aiError}</span>
                </div>
              )}
            </div>

            {/* Generated Question Preview (Neutral until answered!) */}
            {aiGeneratedQuestion && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase bg-indigo-100 text-indigo-800 px-2.5 py-1 rounded-lg">
                    AI Generated • {aiGeneratedQuestion.subject}
                  </span>
                  <button
                    onClick={saveAiQuestionToBank}
                    disabled={aiSavedNotice}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
                      aiSavedNotice
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-900 text-white hover:bg-slate-800'
                    }`}
                  >
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>{aiSavedNotice ? 'Saved to Q-Bank' : 'Save to Q-Bank'}</span>
                  </button>
                </div>

                <p className="text-base sm:text-lg font-semibold text-slate-900 leading-relaxed">
                  {aiGeneratedQuestion.stem}
                </p>

                <div className="space-y-3">
                  {aiGeneratedQuestion.options.map((opt, idx) =>
                    renderOptionCard(
                      opt,
                      idx,
                      aiSelectedOption,
                      aiGeneratedQuestion.correctIndex,
                      (chosen) => setAiSelectedOption(chosen),
                      true
                    )
                  )}
                </div>

                {aiSelectedOption !== null && (
                  <div className="pt-4 border-t border-slate-200 space-y-3">
                    <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-slate-800">
                      <strong className="block text-emerald-900 mb-1">Explanation:</strong>
                      {aiGeneratedQuestion.explanation}
                    </div>
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs sm:text-sm">
                      <strong className="block text-slate-700 uppercase text-xs">Why Other Options Are Incorrect:</strong>
                      {aiGeneratedQuestion.options.map((_, idx) => {
                        if (idx === aiGeneratedQuestion.correctIndex) return null;
                        const letters = ['A', 'B', 'C', 'D'];
                        return (
                          <p key={idx} className="text-slate-700">
                            <span className="font-bold text-rose-600">Option {letters[idx]}: </span>
                            {aiGeneratedQuestion.distractors[idx]}
                          </p>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* =========================================================
            TAB 5: CUSTOM Q-BANK BUILDER & JSON IMPORT/EXPORT
           ========================================================= */}
        {activeTab === 'qbank' && (
          <div className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Left 2 Columns: Manual Entry Form */}
              <form onSubmit={handleAddCustomQuestion} className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-extrabold text-slate-900">Add Custom MCQ to Q-Bank</h2>
                  <span className="text-xs font-semibold text-slate-500">Total Stored: {questions.length}</span>
                </div>

                {qBankBanner && (
                  <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs sm:text-sm font-semibold">
                    {qBankBanner}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Subject</label>
                  <select
                    value={newQSubject}
                    onChange={(e) => setNewQSubject(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl px-3 py-2.5 text-sm font-semibold bg-slate-50"
                  >
                    {SUBJECTS.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Clinical Stem / Question *</label>
                  <textarea
                    required
                    rows={3}
                    value={newQStem}
                    onChange={(e) => setNewQStem(e.target.value)}
                    placeholder="Enter clinical vignette or direct question..."
                    className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <label className="block text-xs font-bold uppercase text-slate-600">Options & Correct Answer Selection *</label>
                    <span className={`text-xs font-bold ${newQCorrect === '' ? 'text-amber-700' : 'text-emerald-700'}`}>
                      {newQCorrect === '' ? 'No answer selected yet' : `Correct: Option ${['A', 'B', 'C', 'D'][newQCorrect]}`}
                    </span>
                  </div>
                  {['A', 'B', 'C', 'D'].map((letter, idx) => (
                    <div key={idx} className="p-3 rounded-xl border border-slate-200 bg-slate-50/60 space-y-2">
                      <div className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="correctOptionRadio"
                          checked={newQCorrect === idx}
                          onChange={() => setNewQCorrect(idx)}
                          className="w-4 h-4 text-indigo-600"
                        />
                        <span className="font-bold text-xs text-slate-700">Option {letter} {newQCorrect === idx && '(Correct Answer)'}</span>
                      </div>
                      <input
                        type="text"
                        required
                        value={newQOpts[idx]}
                        onChange={(e) => {
                          const copy = [...newQOpts];
                          copy[idx] = e.target.value;
                          setNewQOpts(copy);
                        }}
                        placeholder={`Enter text for Option ${letter}`}
                        className="w-full border border-slate-300 rounded-lg px-3 py-1.5 text-sm bg-white"
                      />
                      {newQCorrect !== idx && (
                        <input
                          type="text"
                          value={newQDistractors[idx]}
                          onChange={(e) => {
                            const copy = [...newQDistractors];
                            copy[idx] = e.target.value;
                            setNewQDistractors(copy);
                          }}
                          placeholder={`Optional: Why is Option ${letter} incorrect?`}
                          className="w-full border border-slate-200 rounded-lg px-3 py-1.5 text-xs bg-white text-slate-600"
                        />
                      )}
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Detailed Explanation</label>
                  <textarea
                    rows={2}
                    value={newQExplanation}
                    onChange={(e) => setNewQExplanation(e.target.value)}
                    placeholder="Explain the core medical concept behind the right answer..."
                    className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-sm"
                >
                  Add Question to Q-Bank
                </button>
              </form>

              {/* Right Column: Bulk Import / Export & Backup */}
              <div className="space-y-5">
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
                  <h3 className="font-extrabold text-slate-900 text-base">Bulk import your MCQs & Backup (JSON)</h3>
                  {isAdmin && ( <p className="text-xs text-slate-600 leading-relaxed">
                    Export your entire question bank to share with friends on WhatsApp/Telegram, or import a JSON question file.
                  </p>)}

                  {isAdmin && (
                    <>
                      <button
                        type="button"
                        onClick={handleExportBackup}
                        className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2"
                      >
                        <Download className="w-4 h-4" />
                        <span>Permanent Backup · {questions.length} Qs + {highYieldNotes.length} cards</span>
                      </button>
                      <p className="text-[11px] text-slate-500 leading-relaxed">
                        Save the downloaded file as <b>public/questionBank.json</b> in your project and commit it. Your bank then loads automatically on any device or deploy, and can never be wiped by clearing the browser.
                      </p>
                    </>
                  )}
{isAdmin && (
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>Export Q-Bank (.JSON)</span>
                  </button>
)}
                  <label className="w-full py-2.5 px-4 rounded-xl border-2 border-dashed border-indigo-300 bg-indigo-50/50 hover:bg-indigo-50 text-indigo-700 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 cursor-pointer">
                    <Upload className="w-4 h-4" />
                    <span>Bulk Import (.JSON, multi-file)</span>
                    <input type="file" accept=".json" multiple onChange={handleImportJson} className="hidden" />
                  </label>
                  <p className="text-[11px] text-slate-500 leading-relaxed">
  Select one or more <b>.json</b> files (or paste JSON). Accepts <code>[...]</code> or <code>{"{questions:[...]}"}</code> with 4 options; answer as <code>0–3</code>, <code>A–D</code>, or exact option text. Duplicates are skipped; missing subjects use the form's subject.
</p>
                  <textarea
                    rows={4}
                    value={pasteJson}
                    onChange={(e) => setPasteJson(e.target.value)}
                    placeholder="…or paste JSON here (e.g. from ChatGPT / Gemini)"
                    className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <button type="button" onClick={handlePasteImport} disabled={!pasteJson.trim()} className="py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold disabled:opacity-40">Import Pasted</button>
                    <button type="button" onClick={downloadTemplate} className="py-2 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold">Get Template</button>
                  </div>
                </div>
                </div>
            </div>

            {/* Custom & Uploaded Questions List: Uploader-Scoped Edit/Delete */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4 text-left">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900">
                    Custom & Uploaded Questions ({manageableQuestions.length})
                  </h3>
                  <p className="text-xs text-slate-500">
                    {isAdmin
                      ? 'Admin view: click Edit to fix questions or answers, or Delete to remove them.'
                      : 'You can edit or delete only the questions you uploaded.'}
                  </p>
                </div>
              </div>

              {manageableQuestions.length === 0 ? (
                <p className="text-xs text-slate-500 py-2">
                  {isAdmin
                    ? 'No custom or imported questions yet.'
                    : 'You have not uploaded any custom questions yet.'}
                </p>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                  {manageableQuestions.map((q) => {
                    const letters = ['A', 'B', 'C', 'D'];
                    const canManage = canEditOrDeleteQuestion(q);
                    return (
                      <div
                        key={q.id}
                        className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2 text-left"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">
                                {q.subject}
                              </span>
                              <span className="text-[11px] font-medium text-slate-300 bg-white/10 border border-white/15 px-2.5 py-0.5 rounded-lg">
                                By {q.createdByName || (q.createdBy === currentUserId ? currentUserName : q.createdBy) || 'Peer Contributor'}
                              </span>
                            </div>
                            <p className="text-sm font-bold text-slate-900">{q.stem}</p>
                          </div>
                          {canManage && (
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => startEditQuestion(q)}
                                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteQuestion(q.id)}
                                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white border border-rose-200 text-rose-600 hover:bg-rose-50"
                              >
                                Delete
                              </button>
                            </div>
                          )}
                        </div>
                        <div className="grid sm:grid-cols-2 gap-1.5 text-xs">
                          {(q.options || []).map((opt, idx) => {
                            const isRight = q.correctIndex === idx;
                            return (
                              <div
                                key={idx}
                                className={`px-2.5 py-1.5 rounded-lg border ${
                                  isRight
                                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-bold'
                                    : 'bg-white border-slate-200 text-slate-700'
                                }`}
                              >
                                {letters[idx]}. {opt} {isRight ? '✓ (Correct)' : ''}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Edit Window (Modal) */}
            {editingQId && editQDraft && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
                <form
                  onSubmit={handleSaveEditedQuestion}
                  className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 space-y-4 text-left"
                >
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <div>
                      <h3 className="text-lg font-extrabold text-slate-900">Edit Question & Answer</h3>
                      <p className="text-xs text-slate-500">Update the question stem, options, correct answer, or explanation.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingQId(null);
                        setEditQDraft(null);
                      }}
                      className="px-2.5 py-1 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100"
                    >
                      ✕ Close
                    </button>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Subject</label>
                    <select
                      value={editQDraft.subject}
                      onChange={(e) => setEditQDraft({ ...editQDraft, subject: e.target.value })}
                      className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm font-semibold bg-slate-50 text-slate-900"
                    >
                      {SUBJECTS.map((s) => (
                        <option key={s.id} value={s.name}>{s.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Question Stem</label>
                    <textarea
                      rows={3}
                      value={editQDraft.stem}
                      onChange={(e) => setEditQDraft({ ...editQDraft, stem: e.target.value })}
                      className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white text-slate-900"
                    />
                  </div>

                  <div className="space-y-2.5">
                    <label className="block text-xs font-bold uppercase text-slate-600">Options & Correct Answer</label>
                    {['A', 'B', 'C', 'D'].map((letter, idx) => (
                      <div key={idx} className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="modalCorrectOption"
                          checked={editQDraft.correctIndex === idx}
                          onChange={() => setEditQDraft({ ...editQDraft, correctIndex: idx })}
                          className="w-4 h-4 text-indigo-600"
                        />
                        <span className="text-xs font-bold text-slate-700 w-24">
                          Option {letter} {editQDraft.correctIndex === idx && '✓'}
                        </span>
                        <input
                          type="text"
                          value={editQDraft.options[idx] || ''}
                          onChange={(e) => {
                            const nextOpts = [...editQDraft.options];
                            nextOpts[idx] = e.target.value;
                            setEditQDraft({ ...editQDraft, options: nextOpts });
                          }}
                          className="flex-1 border border-slate-300 rounded-lg px-3 py-1.5 text-sm bg-white text-slate-900"
                        />
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Explanation</label>
                    <textarea
                      rows={2}
                      value={editQDraft.explanation}
                      onChange={(e) => setEditQDraft({ ...editQDraft, explanation: e.target.value })}
                      className="w-full border border-slate-300 rounded-xl px-3 py-2 text-sm bg-white text-slate-900"
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingQId(null);
                        setEditQDraft(null);
                      }}
                      className="px-4 py-2 rounded-xl text-xs font-bold border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white"
                    >
                      Save Question
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}
        {/* =========================================================
            TAB 6: PERFORMANCE ANALYTICS
           ========================================================= */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
                    <Award className="w-6 h-6 text-indigo-600" />
                    <span>MECEE-PG Readiness Analytics</span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">Cumulative tracking across Practice & Timed Exam sessions</p>
                </div>
                <button
                  onClick={resetAnalytics}
                  className="px-3.5 py-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold flex items-center gap-1.5 self-start"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Reset Stats</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-xs font-bold text-slate-500 uppercase">Total Attempted</span>
                  <span className="block text-2xl font-extrabold text-slate-900 mt-1">{stats.attempted}</span>
                </div>
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                  <span className="text-xs font-bold text-emerald-700 uppercase">Correct</span>
                  <span className="block text-2xl font-extrabold text-emerald-700 mt-1">{stats.correct}</span>
                </div>
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-200">
                  <span className="text-xs font-bold text-rose-700 uppercase">Incorrect</span>
                  <span className="block text-2xl font-extrabold text-rose-700 mt-1">{stats.wrong}</span>
                </div>
                <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200">
                  <span className="text-xs font-bold text-indigo-700 uppercase">Accuracy</span>
                  <span className="block text-2xl font-extrabold text-indigo-700 mt-1">
                    {stats.attempted > 0 ? Math.round((stats.correct / stats.attempted) * 100) : 0}%
                  </span>
                </div>
              </div>
            </div>

            {/* Subject Breakdown Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
              <h3 className="font-extrabold text-slate-900 text-base">Subject-Wise Accuracy & MECEE Weightage</h3>
              <div className="space-y-3">
                {SUBJECTS.map(subj => {
                  const sData = stats.bySubject[subj.name] || { attempted: 0, correct: 0 };
                  const pct = sData.attempted > 0 ? Math.round((sData.correct / sData.attempted) * 100) : 0;
                  return (
                    <div key={subj.id} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="font-semibold text-slate-800">
                          {subj.icon} {subj.name} <span className="text-slate-400 font-normal">(Wt: {subj.weight})</span>
                        </span>
                        <span className="font-bold text-slate-700">
                          {sData.correct}/{sData.attempted} ({pct}%)
                        </span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            pct >= 75 ? 'bg-emerald-500' : pct >= 50 ? 'bg-amber-500' : 'bg-indigo-500'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* =========================================================
            ADMIN TAB: FLAGGED QUESTIONS REVIEW
           ========================================================= */}
       {activeTab === 'flagged' && isAdmin && (
  <AdminFlaggedTab />
)}
      </main>

      <FlagQuestionModal
        question={flagTargetQuestion}
        user={authUser}
        onClose={() => setFlagTargetQuestion(null)}
        onSuccess={(qId) => {
          setFlaggedQuestionIds((prev) => (prev.includes(qId) ? prev : [...prev, qId]));
        }}
      />
    </div>
  );
}