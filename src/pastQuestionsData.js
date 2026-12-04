// src/pastQuestionsData.js
// Dedicated Past Year Question sets (strictly separate from core/user questions)

const rawPyqSets = [
  {
    id: 'mec-cee-2020',
    board: 'MEC CEE',
    year: 2020,
    label: 'MEC CEE 2020',
    questions: [
      {
        "id": "mecee2020-q1",
        "subject": "Internal Medicine",
        "stem": "Diabetic patient comes to an emergency with altered sensorium and signs of dehydration. On investigation, his random blood sugar is found to be 600 mg/dl, and his serum sodium is 125 mEq/L. What is the cause of hyponatremia in this case?",
        "options": [
          "Hypo-osmolar hyponatremia",
          "Hyperosmolar hyponatremia",
          "Euvolemic hyponatremia",
          "Hypervolemic hyponatremia"
        ],
        "correctIndex": 1,
        "explanation": "Severe hyperglycemia (600 mg/dL) increases plasma effective osmolality, drawing water out of cells into the extracellular space and diluting serum sodium (hyperosmolar / translocational hyponatremia).",
        "distractors": {
          "0": "Plasma osmolality is elevated due to high glucose, not lowered.",
          "2": "Dehydration is present, and the mechanism is osmotic water shift rather than SIADH/euvolemic dilution.",
          "3": "Clinical dehydration is noted, and the primary osmotic mechanism is hyperosmolar dilution."
        }
      },
      {
        "id": "mecee2020-q2",
        "subject": "Internal Medicine",
        "stem": "70 years old man with a known case of Diabetes and Hypertension is currently on regular medication; Metformin, Atorvastatin, and Losartan. Now, the patient presented to Medicine OPD, and on further investigation, serum creatinine is 1.3 mg/dl, serum urea is 45 mg/dl, on urine examination, there is albuminuria with urinary protein ++ and total serum protein is 3.2 gm/dl. What will be the next most appropriate step to be taken?",
        "options": [
          "Stop Metformin and start Glargine",
          "Start Empagliflozin and optimize the dose of losartan",
          "Stop metformin and perform a renal biopsy",
          "Stop metformin and start Empagliflozin"
        ],
        "correctIndex": 1,
        "explanation": "With eGFR still preserved at Cr 1.3 mg/dL in a 70-year-old man, an SGLT2 inhibitor (empagliflozin) plus maximizing an ARB (losartan) provides core cardiorenal protection for diabetic kidney disease with albuminuria.",
        "distractors": {
          "0": "Metformin does not need automatic cessation at mild creatinine elevation (1.3 mg/dL), and basal insulin alone does not address albuminuric CKD progression as directly as SGLT2i + RAS blockade.",
          "2": "A routine renal biopsy is not the immediate next step in a classic diabetic/hypertensive profile before optimizing renoprotective therapy.",
          "3": "Stopping metformin at Cr 1.3 mg/dL is unnecessary if eGFR remains >= 30 mL/min/1.73 m2, and continuing/optimizing losartan is key for albuminuria."
        }
      },
      {
        "id": "mecee2020-q3",
        "subject": "Internal Medicine",
        "stem": "Renal transplant patient is on the medication prednisolone, azathioprine, and cyclosporine. He presented with back pain; the General practitioner prescribed colchicine and probenecid; the most deadly complication in this case is?",
        "options": [
          "Nephrotoxicity",
          "Infection",
          "Graft rejection",
          "Inhibition of TRMP enzyme"
        ],
        "correctIndex": 1,
        "explanation": "Colchicine toxicity—especially when drug clearance is impaired by renal graft dysfunction or drug interactions (e.g., cyclosporine)—can cause severe bone marrow suppression (pancytopenia) and overwhelming sepsis/infection in an already immunosuppressed transplant recipient.",
        "distractors": {
          "0": "While cyclosporine is nephrotoxic, colchicine-induced myelosuppression and sepsis pose an immediate life-threatening hazard here.",
          "2": "Graft rejection can occur if immunosuppressants are altered or infections trigger immune activation, but severe sepsis/myelosuppression is the classic lethal acute toxicity.",
          "3": "Azathioprine acts via purine analog pathways (6-mercaptopurine/HPRT/TPMT metabolism); 'TRMP enzyme' is not the primary mechanism."
        }
      },
      {
        "id": "mecee2020-q4",
        "subject": "Internal Medicine",
        "stem": "Patient is on anti-hyperlipidemic drugs lovastatin and fibrate. If the patient needs to undergo a surgical procedure, which of the vitamins is to be supplemented before the operation?",
        "options": [
          "Vitamin B1",
          "Vitamin B12",
          "Vitamin B3",
          "Vitamin K"
        ],
        "correctIndex": 3,
        "explanation": "Preoperative assessment in patients with potential coagulation risk or malabsorptive/cholestatic factors uses vitamin K supplementation to ensure vitamin K-dependent clotting factors (II, VII, IX, X) are adequate before surgery.",
        "distractors": {
          "0": "Thiamine (B1) is linked to Wernicke encephalopathy/beriberi, not routine preoperative hemostasis.",
          "1": "Cobalamin (B12) is linked to megaloblastic anemia and neuropathy, not acute surgical bleeding prevention.",
          "2": "Niacin (B3) is itself a lipid-modifying agent and can cause flushing/hepatotoxicity."
        }
      },
      {
        "id": "mecee2020-q5",
        "subject": "Internal Medicine",
        "stem": "Patient with a history of IV drug abuse was admitted to the ward with a complaint of pain in calf and leg swelling; on 3rd day of admission at the hospital, he developed acute dyspnea and chest pain. What is the most common ECG finding in such a condition?",
        "options": [
          "ST elevation",
          "Absent P waves",
          "Sinus tachycardia",
          "Wide QRS complex"
        ],
        "correctIndex": 2,
        "explanation": "Calf swelling/pain followed by acute dyspnea and chest pain points to DVT complicated by pulmonary embolism (PE); sinus tachycardia is the most common ECG abnormality in PE.",
        "distractors": {
          "0": "ST elevation is classic for STEMI, though right-sided/anterior ST changes can occasionally mimic ischemia.",
          "1": "Absent P waves occur in atrial fibrillation or junctional rhythms rather than the most common PE rhythm.",
          "3": "Wide QRS complexes (such as right bundle branch block) are less common than sinus tachycardia."
        }
      },
      {
        "id": "mecee2020-q6",
        "subject": "Internal Medicine",
        "stem": "Patient with history of palpitation presented to the Emergency Department, on investigation ECG shows tachycardia with a heart rate of 140 bpm with absent P wave and regular R-R interval. While performing a carotid massage, the pulse rate decreases to the normal limit. What is the mechanism of carotid massage during management in such a case?",
        "options": [
          "Increase in ventricle contraction rate",
          "Baroreceptor firing",
          "Increase AV conduction delay",
          "Decrease AV conduction delay"
        ],
        "correctIndex": 2,
        "explanation": "Regular narrow-complex tachycardia at ~140 bpm with absent/retrograde P waves that terminates or slows with carotid sinus massage is typical of AV nodal reentrant tachycardia (AVNRT); vagal stimulation increases AV nodal conduction delay and refractoriness, breaking the reentrant circuit.",
        "distractors": {
          "0": "Carotid massage slows heart rate rather than increasing ventricular rate.",
          "1": "Baroreceptor firing is the afferent/triggering sensory mechanism of carotid massage, whereas increasing AV conduction delay is the electrophysiologic mechanism slowing/terminating the arrhythmia.",
          "3": "Vagal tone increases—not decreases—AV conduction delay."
        }
      },
      {
        "id": "mecee2020-q7",
        "subject": "Internal Medicine",
        "stem": "58 years male on performing Chest X-ray shows signs of pleural effusion. The patient also gives a history of exposure to asbestoses for more than ten years. What is the investigation of choice in such a case?",
        "options": [
          "CT scan",
          "Pleural biopsy",
          "Thoracentesis and pleural fluid analysis",
          "MRI"
        ],
        "correctIndex": 2,
        "explanation": "In a patient presenting with a new pleural effusion, diagnostic thoracentesis and pleural fluid analysis is the initial/primary investigation of choice to characterize the effusion (exudate vs. transudate, cytology, malignancy/mesothelioma workup).",
        "distractors": {
          "0": "Chest CT is valuable for staging and evaluating pleural thickening/parenchyma, but fluid sampling comes first to evaluate the effusion directly.",
          "1": "Thoracoscopy/pleural biopsy is typically pursued if fluid analysis/cytology is non-diagnostic or mesothelioma is strongly suspected.",
          "3": "MRI is not the routine initial test of choice for evaluating a pleural effusion."
        }
      },
      {
        "id": "mecee2020-q8",
        "subject": "Radiology",
        "stem": "Which of the following is the most commonly used imaging agent to study myocardial perfusion?",
        "options": [
          "MIBG",
          "Thallium",
          "Technetium",
          "Rubidium"
        ],
        "correctIndex": 2,
        "explanation": "Technetium-99m-labeled tracers (such as 99mTc-sestamibi and 99mTc-tetrofosmin) are the most widely used radiotracers for myocardial perfusion SPECT imaging due to favorable gamma energy (140 keV), lower radiation dose, and superior image quality compared with thallium-201.",
        "distractors": {
          "0": "Meta-iodobenzylguanidine (MIBG) assesses sympathetic innervation rather than routine myocardial perfusion.",
          "1": "Thallium-201 was historically standard but is now less commonly used than 99mTc tracers.",
          "3": "Rubidium-82 is used in PET myocardial perfusion imaging, which is less widespread than 99mTc SPECT."
        }
      },
      {
        "id": "mecee2020-q9",
        "subject": "Internal Medicine",
        "stem": "Newly diagnosed Diabetes mellitus patient has initially raised post-prandial blood glucose only. However, in a later stage, there is also an increased fasting blood glucose level. What is the likely cause of fasting blood glucose level in a later stage?",
        "options": [
          "Increase glucose production from the liver",
          "Decrease utilization of glucose in the brain",
          "Weight loss of patient",
          "Increase in the rate of insulin production"
        ],
        "correctIndex": 0,
        "explanation": "Fasting hyperglycemia in advancing type 2 diabetes is driven primarily by increased hepatic glucose output (gluconeogenesis and glycogenolysis) due to hepatic insulin resistance and relative insulin deficiency overnight.",
        "distractors": {
          "1": "Brain glucose uptake is largely insulin-independent and not the primary driver of rising fasting plasma glucose.",
          "2": "Weight loss generally improves insulin sensitivity rather than causing fasting glucose to rise.",
          "3": "Insulin secretion/action becomes progressively inadequate rather than increasing to elevate fasting glucose."
        }
      },
      {
        "id": "mecee2020-q10",
        "subject": "Pediatrics",
        "stem": "Patient presents with recurrent sino-pulmonary infection and has viscid mucous production. What is the most likely cause in this case?",
        "options": [
          "Goodpasture syndrome",
          "Alport syndrome",
          "Cystic fibrosis",
          "Bronchiectasis"
        ],
        "correctIndex": 2,
        "explanation": "Defective CFTR chloride/water transport produces thick, viscid mucus leading to recurrent sinopulmonary infections (chronic sinusitis, bronchitis, bronchiectasis).",
        "distractors": {
          "0": "Goodpasture syndrome causes anti-GBM glomerulonephritis and pulmonary hemorrhage, not thick viscid mucus.",
          "1": "Alport syndrome affects type IV collagen in kidneys, eyes (lenticonus), and ears (sensorineural hearing loss).",
          "3": "Bronchiectasis is a structural airway outcome/complication rather than the underlying genetic cause of viscid mucus."
        }
      },
      {
        "id": "mecee2020-q11",
        "subject": "Internal Medicine",
        "stem": "A 25-year-old man presented with fever, cough, expectoration, and breathlessness of 2 months duration. Contrast-enhanced computed tomography of the chest showed bilateral upper lobe fibrotic lesions, and mediastinum had enlarged necrotic nodes with peripheral rim enhancement. Which one of the following is the most probable diagnosis?",
        "options": [
          "Sarcoidosis",
          "Tuberculosis",
          "Lymphoma",
          "Silicosis"
        ],
        "correctIndex": 1,
        "explanation": "Chronic constitutional/respiratory symptoms (2 months) with upper-lobe fibrotic changes and mediastinal lymphadenopathy showing necrotic centers with peripheral rim enhancement on CECT is classic for tuberculosis.",
        "distractors": {
          "0": "Sarcoidosis typically shows non-caseating granulomas and symmetric hilar/mediastinal adenopathy without necrotic rim-enhancing nodes.",
          "2": "Lymphoma can cause bulky mediastinal nodes, but peripheral rim enhancement around caseous necrosis is classic for TB.",
          "3": "Silicosis is a chronic occupational pneumoconiosis from silica dust with eggshell calcification, not primarily infectious necrotic rim-enhancing nodes."
        }
      },
      {
        "id": "mecee2020-q12",
        "subject": "Pharmacology",
        "stem": "Patient is on Coumarin therapy since a long time ago; now, the patient has presented with active bleeding, but vitals are stable. Which of the following is to be given to antagonize this toxicity?",
        "options": [
          "Vitamin K",
          "Protamine sulfate",
          "Platelet concentrate",
          "Whole blood"
        ],
        "correctIndex": 0,
        "explanation": "Coumarins (such as warfarin) inhibit vitamin K epoxide reductase; vitamin K (phytonadione) restores synthesis of vitamin K-dependent coagulation factors (often alongside PCC/FFP in clinically significant bleeding).",
        "distractors": {
          "1": "Protamine sulfate reverses heparin, not coumarins.",
          "2": "Platelets treat thrombocytopenia or platelet dysfunction, not vitamin K antagonist coagulopathy.",
          "3": "Whole blood is not the specific antidote to reverse coumarin anticoagulation."
        }
      },
      {
        "id": "mecee2020-q13",
        "subject": "Pharmacology",
        "stem": "For a diagnosed case of Gout, which of the following genetic test should be performed before starting Allopurinol therapy to avoid its potentially life-threatening reaction?",
        "options": [
          "HLA-A*5701",
          "HLA-B*5701",
          "HLA-B*5801",
          "HLA-A*5801"
        ],
        "correctIndex": 2,
        "explanation": "Carrying the HLA-B*5801 allele strongly increases the risk of allopurinol-induced severe cutaneous adverse reactions (Stevens-Johnson syndrome/toxic epidermal necrolysis and DRESS), especially in certain populations and CKD.",
        "distractors": {
          "0": "HLA-A*5701 is not the established allopurinol hypersensitivity allele.",
          "1": "HLA-B*5701 is associated with abacavir hypersensitivity.",
          "3": "HLA-A*5801 is not the standard pharmacogenetic marker for allopurinol toxicity."
        }
      },
      {
        "id": "mecee2020-q14",
        "subject": "Physiology",
        "stem": "Neurotransmitter which is depleted in Parkinsonism is:",
        "options": [
          "Norepinephrine",
          "Serotonin",
          "Dopamine",
          "Acetylcholine"
        ],
        "correctIndex": 2,
        "explanation": "Parkinsonism results from loss of dopaminergic neurons in the substantia nigra pars compacta projecting to the striatum, depleting dopamine.",
        "distractors": {
          "0": "Norepinephrine is mainly linked to locus coeruleus/sympathetic pathways and mood/arousal.",
          "1": "Serotonin is primarily linked to raphe nuclei, mood, sleep, and GI motility.",
          "3": "Striatal cholinergic activity becomes relatively unopposed as dopamine falls rather than being the depleted transmitter."
        }
      },
      {
        "id": "mecee2020-q15",
        "subject": "Internal Medicine",
        "stem": "Patient presents with fever and backache. On examination, you found temperature is 103 degrees Celsius, pulse 120 bpm, BP: 80/50 mmHg, and on palpation, there is tenderness on a costovertebral angle. Which of the following is not done in the initial management of this case?",
        "options": [
          "Obtain urine and blood sample for culture",
          "First dose of antibiotics",
          "Give corticosteroid",
          "IV fluids"
        ],
        "correctIndex": 2,
        "explanation": "The patient has acute pyelonephritis (fever, CVA tenderness) with septic shock (hypotension 80/50 mmHg, tachycardia). Routine immediate corticosteroids are not a standard first-line step in initial urosepsis management (reserved only for refractory septic shock requiring vasopressors), whereas cultures, prompt empiric IV antibiotics, and IV fluid resuscitation are immediate priorities.",
        "distractors": {
          "0": "Blood and urine cultures are essential before/around antimicrobial initiation to guide targeted therapy.",
          "1": "Prompt empiric IV antibiotics are critical in urosepsis/septic shock.",
          "3": "Aggressive IV fluid resuscitation is a cornerstone of initial septic shock management."
        }
      },
      {
        "id": "mecee2020-q16",
        "subject": "Internal Medicine",
        "stem": "A 28-year-old male presents with fever, altered level loss of consciousness and an episode of focal seizure. The lumbar puncture was inconclusive. MRI brain shows extensive edema in the right temporal lobe with areas of FLAIR high signal intensity within. Diagnosis is:",
        "options": [
          "Japanese encephalitis",
          "Viral meningitis",
          "Herpes simplex encephalitis",
          "Neurocysticercosis"
        ],
        "correctIndex": 2,
        "explanation": "Fever, encephalopathy, focal seizures, and temporal lobe edema/FLAIR hyperintensity are hallmark features of herpes simplex encephalitis (HSV-1).",
        "distractors": {
          "0": "Japanese encephalitis more typically affects thalami, basal ganglia, and brainstem rather than classically isolating to a temporal lobe in a young adult.",
          "1": "Viral meningitis causes meningeal irritation without prominent focal temporal lobe parenchymal edema/seizures.",
          "3": "Neurocysticercosis typically shows parenchymal cysts/calcifications at various stages rather than diffuse temporal lobe encephalitis."
        }
      },
      {
        "id": "mecee2020-q17",
        "subject": "Internal Medicine",
        "stem": "Patient diagnosed with STEMI is admitted to ICU for the last 48 hours. Now patient developed decreased level of consciousness; the ECG monitor shows a heart rate of 140 bpm with regular rhythm but wide QRS complexes. On examination, the radial pulse is not palpable. What is an immediate step to be taken in such a case?",
        "options": [
          "IV Amiodarone",
          "IV Xylocard",
          "Synchronized DC shock",
          "Unsynchronized DC shock"
        ],
        "correctIndex": 3,
        "explanation": "Regular wide-complex tachycardia at 140 bpm with unresponsiveness/decreased consciousness and no palpable radial pulse represents pulseless ventricular tachycardia (cardiac arrest rhythm), requiring immediate CPR and unsynchronized DC shock (defibrillation).",
        "distractors": {
          "0": "Antiarrhythmics alone are not the immediate shock step for pulseless arrest.",
          "1": "Lidocaine (Xylocard) is not the immediate defibrillation action for pulseless VT.",
          "2": "Synchronized cardioversion is for hemodynamically unstable patients with a pulse; pulseless VT is treated as cardiac arrest with unsynchronized defibrillation."
        }
      },
      {
        "id": "mecee2020-q18",
        "subject": "Surgery",
        "stem": "Most common cause of Upper GI bleeding is:",
        "options": [
          "Esophageal varices",
          "Mallory-weiss tear",
          "Duodenal ulcer",
          "Dieulafoy's disease"
        ],
        "correctIndex": 2,
        "explanation": "Peptic ulcer disease—specifically duodenal ulcer—remains the most common overall cause of upper gastrointestinal bleeding across general adult populations.",
        "distractors": {
          "0": "Variceal bleeding is a major cause in portal hypertension/cirrhosis, but less common overall than peptic ulcer disease.",
          "1": "Mallory-Weiss tears account for a smaller proportion of upper GI bleeds.",
          "3": "Dieulafoy's lesion is a rare vascular cause of GI hemorrhage."
        }
      },
      {
        "id": "mecee2020-q19",
        "subject": "Surgery",
        "stem": "Most common site of Hydatid cyst to occur is:",
        "options": [
          "Liver",
          "Lung",
          "Kidney",
          "Brain"
        ],
        "correctIndex": 0,
        "explanation": "Ingested Echinococcus embryos cross the intestinal wall into the portal venous system, making the liver the most common organ affected (~60–70% of cases).",
        "distractors": {
          "1": "The lungs are the second most common site (~15–25%).",
          "2": "Renal hydatid cysts are uncommon.",
          "3": "Cerebral hydatid cysts are rare (~1–2%)."
        }
      },
      {
        "id": "mecee2020-q20",
        "subject": "Surgery",
        "stem": "Most common cause of an abdominal aortic aneurysm is:",
        "options": [
          "Atherosclerosis",
          "Trauma",
          "Syphilis",
          "Hypertension"
        ],
        "correctIndex": 0,
        "explanation": "Atherosclerosis (with degenerative medial elastin/collagen loss) is the most common underlying process associated with abdominal aortic aneurysms.",
        "distractors": {
          "1": "Trauma causes pseudoaneurysms or acute aortic injury rather than the most common chronic AAA.",
          "2": "Syphilitic aortitis classically affects the ascending thoracic aorta.",
          "3": "Hypertension is a major risk factor for aneurysm growth/rupture, while atherosclerosis is classically cited as the most common associated pathology."
        }
      },
      {
        "id": "mecee2020-q21",
        "subject": "Surgery",
        "stem": "Which of the following types of renal stone is seen in alkaline urine?",
        "options": [
          "Calcium phosphate",
          "Calcium oxalate",
          "Magnesium ammonium phosphate",
          "Uric acid"
        ],
        "correctIndex": 0,
        "explanation": "Calcium phosphate stones precipitate in alkaline urine (such as in renal tubular acidosis or urinary tract infections).",
        "distractors": {
          "1": "Calcium oxalate stones form across a wide pH range and are not specifically alkaline-urine stones.",
          "2": "Magnesium ammonium phosphate (struvite) stones also form in alkaline urine from urea-splitting bacteria (e.g., Proteus), though calcium phosphate is keyed here.",
          "3": "Uric acid stones classically form in persistently acidic urine."
        }
      },
      {
        "id": "mecee2020-q22",
        "subject": "Surgery",
        "stem": "Who is the father of modern neurosurgery?",
        "options": [
          "Wilder Penfield",
          "Gazi Yasargil",
          "Florence Nightingale",
          "Walter Dandy"
        ],
        "correctIndex": 1,
        "explanation": "Gazi Yasargil revolutionized neurosurgery through the introduction of the operating microscope and microsurgical techniques (father of microneurosurgery; Harvey Cushing is widely termed father of modern neurosurgery).",
        "distractors": {
          "0": "Wilder Penfield is famed for functional brain mapping and epilepsy surgery.",
          "2": "Florence Nightingale is a foundational figure in modern nursing.",
          "3": "Walter Dandy pioneered ventriculography and hydrocephalus surgery."
        }
      },
      {
        "id": "mecee2020-q23",
        "subject": "Surgery",
        "stem": "The advantage of the close suction drain over the open drain is:",
        "options": [
          "Lower the risk of infection",
          "Drainage is along with gravity",
          "Monitoring of fluid is difficult to quantify",
          "No need to fully close the wound"
        ],
        "correctIndex": 0,
        "explanation": "A closed-suction drain forms a sealed system that reduces retrograde bacterial entry compared with an open drain, lowering the risk of infection and allowing easier fluid measurement.",
        "distractors": {
          "1": "Closed suction relies on negative pressure/suction rather than gravity alone.",
          "2": "Fluid volume and character are actually easier to measure accurately in a closed calibrated reservoir.",
          "3": "Wounds are closed appropriately around the drain site rather than left open due to the drain."
        }
      },
      {
        "id": "mecee2020-q24",
        "subject": "Surgery",
        "stem": "A young adult comes with acute breathlessness, neck vein distention, and absent breath sounds with a tympanic note over the left chest on percussion. Which of the following should be done immediately?",
        "options": [
          "Insert the wide-bore needle in 2nd intercostal space",
          "Immediate chest X-ray",
          "CT scan",
          "Emergency thoracotomy"
        ],
        "correctIndex": 0,
        "explanation": "Dyspnea, distended neck veins, hyperresonance/tympany, and absent breath sounds indicate tension pneumothorax, which is a clinical emergency requiring immediate needle decompression (followed by tube thoracostomy).",
        "distractors": {
          "1": "Do not delay life-saving decompression to wait for a chest X-ray in tension pneumothorax.",
          "2": "CT scanning is contraindicated/unsafe before decompressing a tension pneumothorax.",
          "3": "Needle decompression/chest tube insertion is the immediate bedside step rather than thoracotomy."
        }
      },
      {
        "id": "mecee2020-q25",
        "subject": "Surgery",
        "stem": "What is the ideal time to repair cleft lip?",
        "options": [
          "2 weeks",
          "10-20 weeks",
          "10-20 months",
          "5 years"
        ],
        "correctIndex": 1,
        "explanation": "Cleft lip repair is classically performed around 3 months (~10–20 weeks) following the 'Rule of 10s' (weight >= 10 lbs, Hb >= 10 g/dL, WBC < 10,000/uL, age ~10 weeks).",
        "distractors": {
          "0": "Two weeks is generally too early to evaluate associated anomalies and meet standard anesthetic/growth criteria.",
          "2": "10–20 months is closer to cleft palate repair (~6–12/18 months) than primary cleft lip repair.",
          "3": "Five years is far too late for primary cleft lip repair."
        }
      },
      {
        "id": "mecee2020-q26",
        "subject": "Surgery",
        "stem": "While doing thoracocentesis in a case of pleural effusion, while inserting the needle, what is the uppermost intercostal level to insert a needle in mid-axillary line without damaging lung",
        "options": [
          "5th ICS",
          "6th ICS",
          "8th ICS",
          "10th ICS"
        ],
        "correctIndex": 2,
        "explanation": "In the mid-axillary line, the 8th intercostal space is a classic safe entry level for pleural effusion drainage without injuring the lung parenchyma or diaphragm (staying above the lower rib's superior margin).",
        "distractors": {
          "0": "The 5th ICS in the mid-axillary line is too high for standard lower pleural fluid drainage and risks lung injury.",
          "1": "The 6th ICS is higher than the typical 7th–8th ICS mid-axillary approach for basal/free pleural fluid.",
          "3": "The 10th ICS risks subdiaphragmatic/liver or spleen injury."
        }
      },
      {
        "id": "mecee2020-q27",
        "subject": "Pediatrics",
        "stem": "Metabolic disorder associated with congenital hypertrophic pyloric stenosis is",
        "options": [
          "Hyperkalemic hypochloremic metabolic alkalosis",
          "Hypokalemic hypochloremic metabolic alkalosis",
          "Hypokalemic hypochloremic metabolic acidosis",
          "Hypokalemic hyperchloremic metabolic acidosis"
        ],
        "correctIndex": 1,
        "explanation": "Persistent non-bilious vomiting of gastric acid (HCl) loses H+ and Cl-, causing metabolic alkalosis and hypochloremia; renal potassium wasting and aldosterone activation cause hypokalemia.",
        "distractors": {
          "0": "Potassium is depleted (hypokalemic), not elevated.",
          "2": "Loss of gastric acid causes metabolic alkalosis, not acidosis.",
          "3": "Chloride is lost in gastric secretions (hypochloremia), and the acid-base disturbance is alkalosis."
        }
      },
      {
        "id": "mecee2020-q28",
        "subject": "Surgery",
        "stem": "Tear of middle third of the esophagus is most commonly associated with",
        "options": [
          "Azygos vein injury",
          "Thoracic aorta injury",
          "Left pleural effusion",
          "Right pleural effusion"
        ],
        "correctIndex": 3,
        "explanation": "The middle third of the esophagus lies in close anatomical relation to the right pleura, so perforation/tears here more commonly communicate with or produce a right pleural effusion.",
        "distractors": {
          "0": "Right pleural involvement is the classic pleural finding associated with middle-third esophageal tears.",
          "1": "Thoracic aortic injury is not the most common pleural/mediastinal fluid association of a mid-esophageal tear.",
          "2": "Left pleural effusion is more characteristic of lower esophageal perforation (such as Boerhaave syndrome)."
        }
      },
      {
        "id": "mecee2020-q29",
        "subject": "Surgery",
        "stem": "A gardener has a history of thorn prick; later, he presented with discharging sinus on legs with granules coming out of the sinus. What is the most likely cause in this case?",
        "options": [
          "Cellulitis",
          "Mycetoma",
          "Sporotrichosis",
          "Histoplasmosis"
        ],
        "correctIndex": 1,
        "explanation": "Chronic subcutaneous swelling, multiple draining sinuses, and grains/granules (eumycetoma or actinomycetoma) after minor trauma (like a thorn prick) on the foot/leg is classic for mycetoma (Madura foot).",
        "distractors": {
          "0": "Cellulitis is an acute spreading skin/soft-tissue infection without chronic sinus tracts discharging grains.",
          "2": "Sporotrichosis typically causes nodular lymphangitis along lymphatic channels rather than grain-containing sinuses.",
          "3": "Histoplasmosis is a dimorphic fungal infection primarily involving the lungs and reticuloendothelial system."
        }
      },
      {
        "id": "mecee2020-q30",
        "subject": "Surgery",
        "stem": "In acute cholecystitis, the percentage of cases that can be resolved by medical management only is?",
        "options": [
          "<50%",
          "50-70%",
          "70-90%",
          ">90%"
        ],
        "correctIndex": 2,
        "explanation": "Most episodes of uncomplicated acute cholecystitis (~75–85%, i.e., 70–90%) settle initially with conservative medical therapy (NPO, IV fluids, analgesia, antibiotics), though early cholecystectomy is generally recommended during the index admission in suitable candidates.",
        "distractors": {
          "0": "Initial resolution with medical therapy occurs in the majority of cases, well above 50%.",
          "1": "Slightly underestimates the typical ~75–85% initial resolution rate reported in surgical teaching.",
          "3": "A minority of cases fail conservative management or develop gangrene/perforation requiring urgent intervention."
        }
      },
      {
        "id": "mecee2020-q31",
        "subject": "Surgery",
        "stem": "Which of the following is used for disability assessment during a primary survey of a trauma patient?",
        "options": [
          "GCS",
          "APVU",
          "Motor strength",
          "Sensory strength"
        ],
        "correctIndex": 0,
        "explanation": "The Glasgow Coma Scale (GCS) (alongside pupillary examination) is the standard tool for 'D' (Disability) neurologic assessment in the trauma primary survey.",
        "distractors": {
          "1": "The printed option is spelled 'APVU' (standard is AVPU); GCS is the primary standardized coma scale in ATLS.",
          "2": "Detailed motor grading is part of a fuller secondary/neurologic exam rather than the concise primary survey disability score.",
          "3": "Sensory testing is not the primary survey 'D' assessment tool."
        }
      },
      {
        "id": "mecee2020-q32",
        "subject": "ENT",
        "stem": "After doing a tracheostomy for the patient, he developed subcutaneous emphysema of the neck. What is the initial method to manage surgical emphysema?",
        "options": [
          "Insertion of chest tube",
          "Removal of the tracheostomy tube",
          "Removal of stitches and release tension on wound margin",
          "Apply a tight bandage over the neck"
        ],
        "correctIndex": 2,
        "explanation": "When air leaks around the tracheostomy stoma under a tightly closed skin incision, loosening/removing tight skin sutures relieves trapped air pressure and prevents further dissection into neck tissue planes.",
        "distractors": {
          "0": "A chest tube treats pneumothorax, not isolated neck subcutaneous emphysema.",
          "1": "Removing the tracheostomy tube prematurely can lose the airway; check patency/position and relieve tight wound closure.",
          "3": "Applying a tight bandage around the neck is dangerous—it can trap air/cause airway compression and worsen emphysema."
        }
      },
      {
        "id": "mecee2020-q33",
        "subject": "Surgery",
        "stem": "A 32-year-old man with a pelvic fracture is in urinary retention with blood at the external urinary meatus. Retrograde urethrogram shows prostato-membrane disruption. The most appropriate immediate treatment is:",
        "options": [
          "Urethral catheterization",
          "Exploration and repair of urethra",
          "Suprapubic cystostomy",
          "Perineal urethrostomy"
        ],
        "correctIndex": 2,
        "explanation": "Blood at the meatus and posterior (membranous/prostatic) urethral disruption on RUG contraindicate blind urethral catheterization; suprapubic cystostomy is the immediate safe method to drain the bladder and relieve urinary retention.",
        "distractors": {
          "0": "Blind urethral catheterization risks converting a partial tear into a complete disruption or introducing infection/hematoma.",
          "1": "Immediate primary open repair of posterior urethral distraction is generally avoided acutely in favor of initial urinary diversion (suprapubic cystostomy).",
          "3": "Perineal urethrostomy is not the immediate initial bladder drainage procedure for posterior urethral injury."
        }
      },
      {
        "id": "mecee2020-q34",
        "subject": "Anatomy",
        "stem": "Which of the following structure helps in differentiating direct inguinal hernia and indirect inguinal hernia?",
        "options": [
          "Obturator artery",
          "Inferior epigastric artery",
          "Superior epigastric artery",
          "Hypogastric artery"
        ],
        "correctIndex": 1,
        "explanation": "The inferior epigastric artery defines the lateral border of Hesselbach's triangle: indirect hernias pass lateral to it (through the deep inguinal ring), whereas direct hernias bulge medial to it (through Hesselbach's triangle).",
        "distractors": {
          "0": "The obturator artery relates to obturator hernias, not the direct vs. indirect inguinal landmark.",
          "2": "The superior epigastric artery runs in the rectus sheath superiorly.",
          "3": "Hypogastric (internal iliac) artery is a pelvic vessel, not the inguinal canal landmark."
        }
      },
      {
        "id": "mecee2020-q35",
        "subject": "Surgery",
        "stem": "Adult female presented to the emergency department with strangulation of femoral hernia. During repair of hernia, mobilization of strangulated content is done by removing?",
        "options": [
          "Lacunar ligament",
          "Inguinal ligament",
          "Psoas major muscle",
          "Iliacus muscle"
        ],
        "correctIndex": 0,
        "explanation": "The femoral ring is tightly bounded medially by the rigid lacunar ligament (Gimbernat's ligament); incising/releasing the lacunar ligament (carefully watching for an aberrant obturator artery) enlarges the femoral ring to release strangulated contents.",
        "distractors": {
          "1": "The inguinal ligament forms the anterior boundary and is not routinely divided for this step.",
          "2": "Psoas major lies deeper/posteriorly and is not the constricting ring ligament released here.",
          "3": "Iliacus lies laterally along the pelvic floor/iliac fossa."
        }
      },
      {
        "id": "mecee2020-q36",
        "subject": "Surgery",
        "stem": "Most effective method to measure hydration status after resuscitation of a surgical patient",
        "options": [
          "Urine output",
          "Blood pressure",
          "Heart rate",
          "Capillary refill time"
        ],
        "correctIndex": 0,
        "explanation": "Urine output (typically >= 0.5 mL/kg/hr in adults) is a classic, practical clinical indicator of end-organ renal perfusion and resuscitation/hydration response in surgical patients.",
        "distractors": {
          "1": "Blood pressure can remain relatively maintained via vasoconstriction until significant volume depletion has already occurred.",
          "2": "Heart rate is non-specific and influenced by pain, anxiety, fever, or medications.",
          "3": "Capillary refill time is a rapid bedside check but less quantitative for ongoing fluid resuscitation monitoring than hourly urine output."
        }
      },
      {
        "id": "mecee2020-q37",
        "subject": "Obstetrics and Gynecology",
        "stem": "Treatment of Stage IIb cervical carcinoma is:",
        "options": [
          "Trachelectomy",
          "Simple hysterectomy",
          "Radical hysterectomy with pelvic lymphadenectomy",
          "Chemoradiation ± Palliative radiotherapy"
        ],
        "correctIndex": 3,
        "explanation": "Stage IIB cervical cancer has parametrial invasion (locally advanced disease), for which concurrent chemoradiation (external beam radiotherapy + brachytherapy with cisplatin) is the standard curative treatment.",
        "distractors": {
          "0": "Fertility-sparing radical trachelectomy is reserved for carefully selected early-stage tumors (typically stage IA1–IB1), not stage IIB.",
          "1": "Simple hysterectomy is inadequate for invasive stage IIB cervical cancer.",
          "2": "Primary radical hysterectomy is generally used for early-stage disease (such as IA2–IIA), whereas stage IIB is treated primarily with chemoradiation."
        }
      },
      {
        "id": "mecee2020-q38",
        "subject": "Obstetrics and Gynecology",
        "stem": "58 years female presented on OBGY department with a history of postmenopausal bleeding, on screening with PAP smear, three tests are found to be negative. Now, what will be the next test to be performed in such a case?",
        "options": [
          "Trans-Vaginal sonography",
          "Endometrial biopsy",
          "Xray pelvis",
          "MRI"
        ],
        "correctIndex": 1,
        "explanation": "Postmenopausal bleeding requires evaluation of the endometrium (typically via endometrial biopsy and/or transvaginal ultrasonography) to rule out endometrial hyperplasia or carcinoma, even if cervical Pap smears are negative.",
        "distractors": {
          "0": "Transvaginal ultrasound is also widely used to assess endometrial thickness, though endometrial tissue sampling evaluates the endometrium directly when indicated.",
          "2": "Plain pelvic X-ray has no diagnostic role in postmenopausal bleeding.",
          "3": "Pelvic MRI is used for staging once malignancy is confirmed, not as the initial evaluation of postmenopausal bleeding."
        }
      },
      {
        "id": "mecee2020-q39",
        "subject": "Obstetrics and Gynecology",
        "stem": "Which method of labor induction should not be done in a patient with a previous lower segment cesarean section?",
        "options": [
          "Stripping of the membrane",
          "Oxytocin",
          "Misoprostol",
          "Foley's catheter"
        ],
        "correctIndex": 2,
        "explanation": "Misoprostol (prostaglandin E1) carries a high risk of uterine hyperstimulation and uterine rupture in a scarred uterus and is generally contraindicated for induction of labor in patients with a prior cesarean delivery.",
        "distractors": {
          "0": "Membrane sweeping is a low-risk cervical maneuver rather than a high-dose prostaglandin induction agent.",
          "1": "Oxytocin is titratable and used cautiously in selected TOLAC inductions when indicated, unlike misoprostol.",
          "3": "Mechanical cervical ripening with a transcervical Foley balloon catheter is considered a safer induction/ripening option in prior cesarean than misoprostol."
        }
      },
      {
        "id": "mecee2020-q40",
        "subject": "Obstetrics and Gynecology",
        "stem": "A young woman with a history of 20 weeks of amenorrhea presented to the clinic with grapes like vesicles passing from the vagina. Ultrasonography findings show snowstorm appearance. How would you manage such a case?",
        "options": [
          "Dilatation and curettage",
          "Suction and evacuation",
          "Methotrexate",
          "Hysterectomy"
        ],
        "correctIndex": 1,
        "explanation": "Grape-like vesicles and a 'snowstorm' ultrasound pattern indicate a hydatidiform mole (molar pregnancy), for which suction curettage / vacuum evacuation is the primary treatment of choice to evacuate molar tissue.",
        "distractors": {
          "0": "Sharp curettage carries a higher risk of uterine perforation in a soft, enlarged molar uterus compared with suction evacuation.",
          "2": "Methotrexate is used for persistent/metastatic gestational trophoblastic neoplasia (GTN), not as initial evacuation of a molar pregnancy.",
          "3": "Hysterectomy is reserved only for older women who have completed childbearing or select high-risk cases, not routine initial management in a young woman."
        }
      },
      {
        "id": "mecee2020-q41",
        "subject": "Obstetrics and Gynecology",
        "stem": "Lady with 12 weeks of amenorrhea presented with abdominal pain. Internal examination reveals dilated internal os, but she denies passage of any mass per vagina. What is the most likely cause in this case?",
        "options": [
          "Threatened abortion",
          "Inevitable abortion",
          "Complete abortion",
          "Missed abortion"
        ],
        "correctIndex": 1,
        "explanation": "Bleeding/pain in early pregnancy with a dilated internal cervical os and no products of conception expelled yet defines an inevitable abortion.",
        "distractors": {
          "0": "In threatened abortion, the cervical os is closed.",
          "2": "In complete abortion, all products of conception have been expelled and the os typically closes.",
          "3": "In missed abortion, the fetus has died/demised in utero with a closed cervix and retained products."
        }
      },
      {
        "id": "mecee2020-q42",
        "subject": "Obstetrics and Gynecology",
        "stem": "Which of the following antihypertensive medication is contraindicated in Pregnancy?",
        "options": [
          "Methyldopa",
          "Hydralazine",
          "Labetalol",
          "Enalapril"
        ],
        "correctIndex": 3,
        "explanation": "Enalapril is an ACE inhibitor; ACE inhibitors (and ARBs) are contraindicated in pregnancy because they cause fetal renal dysplasia, oligohydramnios, skull hypoplasia, and fetal/neonatal morbidity.",
        "distractors": {
          "0": "Methyldopa is a classic safe oral antihypertensive in pregnancy.",
          "1": "Hydralazine is commonly used for acute severe hypertension in pregnancy.",
          "2": "Labetalol is a first-line beta/alpha-blocker used in pregnancy hypertension."
        }
      },
      {
        "id": "mecee2020-q43",
        "subject": "Physiology",
        "stem": "RBC count decreases in which of the following physiological condition?",
        "options": [
          "Newborn",
          "Pregnancy",
          "Diabetes",
          "High altitude"
        ],
        "correctIndex": 1,
        "explanation": "In pregnancy, plasma volume expands disproportionately (~40–50%) relative to red cell mass (~20–30%), causing physiological hemodilution and a lower hematocrit/RBC concentration.",
        "distractors": {
          "0": "Newborns typically have higher hemoglobin/RBC counts than older infants/adults.",
          "2": "Diabetes is a pathologic condition, not a physiological state.",
          "3": "High altitude stimulates erythropoietin and increases RBC count."
        }
      },
      {
        "id": "mecee2020-q44",
        "subject": "Obstetrics and Gynecology",
        "stem": "Fetus is lying on the uterine cavity in breech presentation with thighs are flexed at hips and legs are flexed at knees. Which type of breech is this?",
        "options": [
          "Complete breech",
          "Frank breech",
          "Footling presentation",
          "Knee presentation"
        ],
        "correctIndex": 0,
        "explanation": "A complete breech has both hips flexed and both knees flexed (sitting/tailor position).",
        "distractors": {
          "1": "Frank breech has hips flexed and knees extended ('pike' position).",
          "2": "Footling breech has one or both feet presenting below the buttocks.",
          "3": "Knee presentation has one or both knees presenting below the buttocks."
        }
      },
      {
        "id": "mecee2020-q45",
        "subject": "Community Medicine",
        "stem": "Most common cause of maternal mortality in Nepal is",
        "options": [
          "Obstructed labor",
          "Sepsis",
          "Road Accidents",
          "Post-partum hemorrhage"
        ],
        "correctIndex": 3,
        "explanation": "Postpartum hemorrhage (PPH) remains the leading direct cause of maternal mortality in Nepal and globally.",
        "distractors": {
          "0": "Obstructed labor is a serious cause of morbidity/mortality, but PPH is the #1 cause.",
          "1": "Puerperal sepsis is an important cause of maternal death, behind PPH.",
          "2": "Road traffic accidents are trauma deaths, not the leading cause of maternal mortality."
        }
      },
      {
        "id": "mecee2020-q46",
        "subject": "Obstetrics and Gynecology",
        "stem": "Pregnant women on antenatal screening performed a triple test. Her maternal serum alpha-fetoprotein and estriol level are low, and her beta HCG level is high. What is the most likely diagnosis?",
        "options": [
          "Turner syndrome",
          "Klinefelter syndrome",
          "Down's syndrome",
          "Edward syndrome"
        ],
        "correctIndex": 2,
        "explanation": "Second-trimester Down syndrome (trisomy 21) classically shows low AFP, low unconjugated estriol, and elevated beta-hCG.",
        "distractors": {
          "0": "Turner syndrome is typically associated with cystic hygroma/hydrops on ultrasound or different screen patterns.",
          "1": "Klinefelter syndrome (47,XXY) is not characterized by this classic triple-screen profile.",
          "3": "Trisomy 18 (Edwards syndrome) typically shows low AFP, low estriol, and low (not high) beta-hCG."
        }
      },
      {
        "id": "mecee2020-q47",
        "subject": "Physiology",
        "stem": "Which immunoglobulin is maximumly secreted in colostrum",
        "options": [
          "IgA",
          "IgG",
          "IgM",
          "IgD"
        ],
        "correctIndex": 0,
        "explanation": "Secretory IgA (sIgA) is the predominant immunoglobulin in colostrum and breast milk, providing mucosal immunity to the newborn gut.",
        "distractors": {
          "1": "IgG crosses the placenta predominantly to the fetus.",
          "2": "IgM is present in much smaller amounts than sIgA in colostrum.",
          "3": "IgD is primarily a B-cell surface receptor with negligible levels in colostrum."
        }
      },
      {
        "id": "mecee2020-q48",
        "subject": "Pathology",
        "stem": "Most common type of carcinoma of the lung in females is",
        "options": [
          "Squamous cell carcinoma",
          "Adenocarcinoma",
          "Small cell carcinoma",
          "Large cell carcinoma"
        ],
        "correctIndex": 1,
        "explanation": "Adenocarcinoma is the most common histological subtype of lung cancer overall and particularly in women and non-smokers.",
        "distractors": {
          "0": "Squamous cell carcinoma is historically linked to smoking and is less common than adenocarcinoma.",
          "2": "Small cell carcinoma is strongly smoking-associated and less common than adenocarcinoma.",
          "3": "Large cell carcinoma is a less common subtype."
        }
      },
      {
        "id": "mecee2020-q49",
        "subject": "ENT",
        "stem": "What is the most likely cause of unilateral nasal discharge in children?",
        "options": [
          "Ethmoidal polyp",
          "Nasopharyngeal carcinoma",
          "Inverted papilloma",
          "Foreign body"
        ],
        "correctIndex": 3,
        "explanation": "A nasal foreign body is the classic cause of unilateral, often foul-smelling or purulent nasal discharge in a young child.",
        "distractors": {
          "0": "Nasal polyps are uncommon in young children and, when present (especially bilateral), warrant evaluating cystic fibrosis.",
          "1": "Nasopharyngeal carcinoma is rare in children compared with a nasal foreign body.",
          "2": "Inverted papilloma is a sinonasal tumor seen predominantly in older adults."
        }
      },
      {
        "id": "mecee2020-q50",
        "subject": "Pediatrics",
        "stem": "Neonate of 2 weeks age with a history of excess vomiting presents with the signs of severe dehydration. The ideal fluid of choice to resuscitate such a baby is.",
        "options": [
          "0.9% Normal saline at the rate of 125-150 ml/kg/day",
          "1/2 0.9% Normal saline at the rate of 100 ml/kg/day",
          "1/2 0.9% Normal saline at the rate of 125 ml/kg/day",
          "10% DNS at the rate of 100 ml/kg/day"
        ],
        "correctIndex": 0,
        "explanation": "Isotonic 0.9% normal saline provides sodium and chloride needed to restore extracellular volume and correct hypochloremic/metabolic derangements from persistent vomiting.",
        "distractors": {
          "1": "Hypotonic fluid at a low rate is inadequate for severe dehydration resuscitation.",
          "2": "Half-normal saline is hypotonic relative to isotonic resuscitation needs.",
          "3": "Dextrose-containing fluids alone are not appropriate initial volume-resuscitation boluses for severe dehydration."
        }
      },
      {
        "id": "mecee2020-q51",
        "subject": "Pediatrics",
        "stem": "Make the diagnosis of a 2 weeks old neonate presenting with recurrent non-bilious vomiting with constipation and loss of weight;",
        "options": [
          "Esophageal atresia",
          "Choledochal cyst",
          "Ileal atresia",
          "Pyloric stenosis"
        ],
        "correctIndex": 3,
        "explanation": "A ~2–6-week-old infant with non-bilious projectile vomiting (obstruction proximal to the ampulla of Vater), constipation, and weight loss/dehydration is classic for infantile hypertrophic pyloric stenosis.",
        "distractors": {
          "0": "Esophageal atresia presents immediately at birth with drooling/choking on first feeds.",
          "1": "Choledochal cyst typically presents with jaundice, right upper quadrant mass, or abdominal pain rather than isolated non-bilious gastric outlet vomiting at 2 weeks.",
          "2": "Ileal atresia causes distal intestinal obstruction with bilious vomiting and failure to pass meconium in the newborn period."
        }
      },
      {
        "id": "mecee2020-q52",
        "subject": "Pediatrics",
        "stem": "2-month-old child present with jaundice Biliary atresia. Investigation of choice in this case is?",
        "options": [
          "MRCP",
          "Liver biopsy",
          "CT-scan",
          "HIDA scan"
        ],
        "correctIndex": 3,
        "explanation": "HIDA (hepatobiliary) scan evaluates patency of the biliary tree by showing hepatic uptake without intestinal excretion in neonatal conjugated hyperbilirubinemia/biliary atresia.",
        "distractors": {
          "0": "MRCP is less sensitive/reliable than HIDA or cholangiography in tiny neonatal bile ducts.",
          "1": "Percutaneous liver biopsy provides characteristic histopathology, while HIDA scan is the nuclear medicine biliary excretion study keyed here.",
          "2": "Abdominal CT is not the test of choice for suspected biliary atresia."
        }
      },
      {
        "id": "mecee2020-q53",
        "subject": "Pediatrics",
        "stem": "Pregnant women having gestational diabetes mellitus delivers a baby. Later, 24 hours postnatal period, the baby develops a seizure; bedside glucose level is within normal limit. What is the next line of investigation to find out the cause of the seizure?",
        "options": [
          "Serum calcium",
          "Blood glucose level",
          "CBC",
          "Lumbar puncture"
        ],
        "correctIndex": 0,
        "explanation": "Infants of diabetic mothers (IDM) are at high risk for hypocalcemia (as well as hypomagnesemia and polycythemia); when bedside glucose is normal in a seizing IDM, checking serum calcium is a key next metabolic test.",
        "distractors": {
          "1": "Bedside blood glucose was already checked and found normal.",
          "2": "CBC does not directly evaluate metabolic electrolyte causes like hypocalcemia.",
          "3": "While sepsis/meningitis is always considered in a seizing neonate, metabolic workup (calcium/electrolytes) is rapidly checked alongside clinical evaluation."
        }
      },
      {
        "id": "mecee2020-q54",
        "subject": "Pediatrics",
        "stem": "Child presented with a developmental delay has protruded tongue, hypotonia, and lax abdomen. What is the most likely cause?",
        "options": [
          "Down's syndrome",
          "Cretinism / hypothyroidism",
          "Malnutrition",
          "Hyperthyroidism"
        ],
        "correctIndex": 1,
        "explanation": "Congenital hypothyroidism (cretinism) causes developmental delay, hypotonia, protruding tongue, umbilical hernia/lax abdomen, dry skin, and prolonged jaundice.",
        "distractors": {
          "0": "Down syndrome shares hypotonia and developmental delay, but congenital hypothyroidism is the classic endocrine cause of this triad.",
          "2": "General malnutrition does not specifically produce classic cretinoid features as the primary diagnosis.",
          "3": "Hyperthyroidism causes hyperactivity, tachycardia, and weight loss rather than hypotonia and developmental delay."
        }
      },
      {
        "id": "mecee2020-q55",
        "subject": "Pediatrics",
        "stem": "6 years old child has persistent deficits in social functions, and he does not play well with peers; he also has stereotypic hand movements. What is the most probable diagnosis in such a case?",
        "options": [
          "Autism",
          "Rett's syndrome",
          "Tourette syndrome",
          "PICA"
        ],
        "correctIndex": 0,
        "explanation": "Persistent deficits in social communication/interaction (poor peer play) accompanied by restricted, repetitive behaviors or stereotypies is characteristic of autism spectrum disorder.",
        "distractors": {
          "1": "Rett syndrome occurs almost exclusively in girls with regression of purposeful hand skills and acquired microcephaly after an early normal period.",
          "2": "Tourette syndrome is defined by multiple motor and vocal tics.",
          "3": "Pica is persistent eating of non-nutritive substances."
        }
      },
      {
        "id": "mecee2020-q56",
        "subject": "Physiology",
        "stem": "Young boy was playing games on a playground in a hot climate. Later he develops a decreased level of consciousness, confusion, and lethargy. His friends' inquiry gave a history that he drank an excess of water before coming to the ground. Most likely cause symptoms are due to increase in:",
        "options": [
          "Intracellular tonicity",
          "Extracellular tonicity",
          "Intracellular hypervolemia",
          "Extracellular hypervolemia"
        ],
        "correctIndex": 2,
        "explanation": "Drinking excessive plain water lowers extracellular osmolality, causing osmotic shift of water into cells—resulting in intracellular water excess/swelling (cerebral edema), which explains confusion, lethargy, and decreased consciousness.",
        "distractors": {
          "0": "Osmolarity equalizes across cell membranes; water moves into cells because extracellular tonicity falls relative to intracellular solutes.",
          "1": "Excess water dilutes extracellular fluid, decreasing—not increasing—extracellular tonicity.",
          "3": "The neurologic symptoms come from cellular (especially brain) water influx/swelling rather than extracellular volume alone."
        }
      },
      {
        "id": "mecee2020-q57",
        "subject": "Pediatrics",
        "stem": "Pregnant women presented to OBGY department, on serological testing she is found to be positive for hepatitis-B, with high HBeAg level, delivered a baby boy. What is the earliest step taken to the baby?",
        "options": [
          "Vaccination against Hepatitis B only",
          "Immunoglobulin of Hepatitis B only",
          "Hepatitis B vaccination with immunoglobulin",
          "Delay vaccination for six months"
        ],
        "correctIndex": 2,
        "explanation": "Infants born to HBsAg-positive mothers (especially with high infectivity/HBeAg-positive) should receive both Hepatitis B vaccine and Hepatitis B immune globulin (HBIG) at different injection sites as soon as possible (ideally within 12 hours of birth) to prevent vertical transmission.",
        "distractors": {
          "0": "Vaccine alone without HBIG is less effective at preventing perinatal transmission in high-risk HBsAg+/HBeAg+ exposure.",
          "1": "HBIG alone provides only temporary passive immunity without lasting active protection.",
          "3": "Delaying vaccination risks perinatal HBV transmission."
        }
      },
      {
        "id": "mecee2020-q58",
        "subject": "Community Medicine",
        "stem": "After a recent episode of an earthquake, the nutritional assessment of children in the community can be best assessed by?",
        "options": [
          "Body mass index",
          "Weight for height",
          "Weight for age",
          "Height for age"
        ],
        "correctIndex": 1,
        "explanation": "Weight-for-height (along with MUAC) reflects acute malnutrition (wasting) and is the best indicator for assessing recent/acute nutritional status in emergency/disaster settings like an earthquake.",
        "distractors": {
          "0": "BMI is less standard than weight-for-height/MUAC for acute under-5 disaster screening.",
          "2": "Weight-for-age is a composite measure that does not distinguish acute wasting from chronic stunting.",
          "3": "Height-for-age measures chronic malnutrition (stunting), which develops over time rather than acutely after a recent disaster."
        }
      },
      {
        "id": "mecee2020-q59",
        "subject": "Pediatrics",
        "stem": "A child with high-grade fever, poor feeding, and altered sensorium has neck rigidity on examination. You suspect the case to be meningitis, but there is no facility to perform Gram staining of CSF sample. In such a setting, we give empirical antibiotics for how many days?",
        "options": [
          "5 days",
          "10 days",
          "14 days",
          "21 days"
        ],
        "correctIndex": 1,
        "explanation": "In clinical settings without microbiological confirmation where acute bacterial meningitis is treated empirically, 10 days is a standard baseline duration taught for empiric bacterial meningitis therapy.",
        "distractors": {
          "0": "Five days is generally too short for empirical bacterial meningitis.",
          "2": "Fourteen days is typically used for specific organisms (such as S. pneumoniae or Gram-negative enteric bacilli) rather than the standard baseline empiric answer here.",
          "3": "Twenty-one days is typically reserved for neonatal Group B Streptococcus or Listeria meningitis."
        }
      },
      {
        "id": "mecee2020-q60",
        "subject": "Pediatrics",
        "stem": "2 yrs child has a history of low-grade fever with cough for two days; during the presentation on emergency department child has stridor, and he is in respiratory distress, but he is not toxic. What is the initial step to be taken in this case?",
        "options": [
          "Perform Chest X-ray",
          "Give stat dose of antibiotics",
          "Intubate the patient",
          "Maintain correct position and give oxygen"
        ],
        "correctIndex": 3,
        "explanation": "A 2-year-old with prodromal cough/low-grade fever and non-toxic stridor has classic croup (laryngotracheobronchitis); initial airway management focuses on keeping the child calm in a comfortable position and administering oxygen (alongside corticosteroids/nebulized epinephrine as indicated) while minimizing agitation.",
        "distractors": {
          "0": "Do not agitate or delay stabilization for routine imaging in a distressed child with stridor.",
          "1": "Croup is predominantly viral (Parainfluenza), so routine antibiotics are not indicated.",
          "2": "Immediate intubation is reserved for impending respiratory failure/exhaustion or severe obstruction, not routine initial care of a non-toxic child."
        }
      },
      {
        "id": "mecee2020-q61",
        "subject": "Surgery",
        "stem": "Allen's test is used to test",
        "options": [
          "Ulnar nerve",
          "Radial nerve",
          "Median nerve",
          "Check patency of radial and ulnar artery in deep palmar arch"
        ],
        "correctIndex": 3,
        "explanation": "Allen's test assesses collateral blood supply to the hand by checking patency of the radial and ulnar arteries and palmar arches (commonly before radial artery cannulation or harvest).",
        "distractors": {
          "0": "Ulnar nerve integrity is tested via motor/sensory exam (e.g., Froment's sign, ulnar sensory distribution).",
          "1": "Radial nerve integrity is tested via wrist/finger/thumb extension and first dorsal web space sensation.",
          "2": "Median nerve compression is tested via Phalen's/Tinel's maneuvers and median motor/sensory testing."
        }
      },
      {
        "id": "mecee2020-q62",
        "subject": "Orthopedics",
        "stem": "27 years old male complains of stiffness and back pain. He mentions that the symptoms increase on rest, decrease on movement. Which serological marker do you send to reach the diagnosis?",
        "options": [
          "ANA",
          "RF",
          "HLA-B27",
          "DsDNA"
        ],
        "correctIndex": 2,
        "explanation": "Inflammatory back pain in a young adult male (< 40 years) that improves with exercise/movement and worsens with rest (with morning stiffness) points toward axial spondyloarthritis/ankylosing spondylitis, strongly associated with HLA-B27.",
        "distractors": {
          "0": "Antinuclear antibodies (ANA) are screened in systemic lupus erythematosus and other connective tissue diseases.",
          "1": "Rheumatoid factor is associated with rheumatoid arthritis, which typically spares the axial spine except C1–C2.",
          "3": "Anti-dsDNA is specific for systemic lupus erythematosus."
        }
      },
      {
        "id": "mecee2020-q63",
        "subject": "Orthopedics",
        "stem": "Patient with polyarthritis has the involvement of proximal interphalangeal, distal interphalangeal, and first carpometacarpal joints, but wrist joint and metacarpophalangeal joints are spared. The most likely cause of polyarthritis is.",
        "options": [
          "Psoriatic arthritis",
          "Rheumatoid arthritis",
          "Osteoarthritis",
          "SLE"
        ],
        "correctIndex": 2,
        "explanation": "Osteoarthritis (OA) of the hand characteristically affects DIP joints (Heberden nodes), PIP joints (Bouchard nodes), and the first CMC (thumb base) joint, while classically sparing the MCP joints and wrists.",
        "distractors": {
          "0": "Psoriatic arthritis can involve DIP joints and cause dactylitis/nail changes, but OA is the classic degenerative pattern involving DIP, PIP, and first CMC with MCP/wrist sparing.",
          "1": "Rheumatoid arthritis classically causes symmetric synovitis of MCP and PIP joints and wrists, typically sparing DIP joints.",
          "3": "SLE causes non-erosive inflammatory polyarthritis typically involving MCP, PIP, and wrist joints."
        }
      },
      {
        "id": "mecee2020-q64",
        "subject": "Internal Medicine",
        "stem": "Most specific marker of Rheumatoid arthritis is?",
        "options": [
          "Rheumatoid factor",
          "Anti-CCP",
          "ANA",
          "Anti ds-DNA"
        ],
        "correctIndex": 1,
        "explanation": "Anti-cyclic citrullinated peptide (anti-CCP) antibodies have much higher specificity (~95%+) for rheumatoid arthritis than rheumatoid factor and can appear early in the disease course.",
        "distractors": {
          "0": "Rheumatoid factor is sensitive but less specific (positive in other autoimmune diseases, chronic infections, and healthy older adults).",
          "2": "ANA is non-specific across autoimmune disorders.",
          "3": "Anti-dsDNA is specific for SLE, not rheumatoid arthritis."
        }
      },
      {
        "id": "mecee2020-q65",
        "subject": "Orthopedics",
        "stem": "Alleged road traffic accident presented to the emergency department with an open fracture of the left lower leg. What are the initial steps in management in this case?",
        "options": [
          "Suturing of wound",
          "Close reduction and applying cast",
          "Open reduction and internal fixation",
          "Debridement"
        ],
        "correctIndex": 3,
        "explanation": "Open fractures are contaminated wounds; thorough debridement and irrigation (alongside prompt antibiotics, tetanus prophylaxis, and fracture stabilization) are essential to prevent osteomyelitis.",
        "distractors": {
          "0": "Primary closure/suturing over an un-debrided contaminated open fracture wound risks trapping infection.",
          "1": "Closed casting alone without wound management/debridement is inadequate for an open fracture.",
          "2": "Definitive internal fixation depends on wound condition/contamination and timing, whereas debridement is fundamental to open-fracture care."
        }
      },
      {
        "id": "mecee2020-q66",
        "subject": "Orthopedics",
        "stem": "While managing the case of radial head fracture by open reduction method, we supinate the patient's forearm to protect?",
        "options": [
          "Radial nerve",
          "Median nerve",
          "Ulnar nerve",
          "Posterior interosseous nerve"
        ],
        "correctIndex": 3,
        "explanation": "The posterior interosseous nerve (PIN) (deep branch of the radial nerve) courses around the radial neck within the supinator muscle; supinating the forearm moves the PIN further away/medially and distally from the lateral surgical approach to the radial head.",
        "distractors": {
          "0": "Specifically, the motor branch at risk around the radial neck/supinator is the posterior interosseous nerve.",
          "1": "The median nerve lies more medially in the cubital fossa/anterior forearm.",
          "2": "The ulnar nerve courses posteriorly around the medial epicondyle."
        }
      },
      {
        "id": "mecee2020-q67",
        "subject": "Pathology",
        "stem": "Which of the following is the bone-forming tumor",
        "options": [
          "Multiple myeloma",
          "Osteosarcoma",
          "Chondrosarcoma",
          "Adamantinoma"
        ],
        "correctIndex": 1,
        "explanation": "Osteosarcoma is a malignant mesenchymal tumor whose defining histologic feature is production of osteoid / immature bone by malignant osteoblasts.",
        "distractors": {
          "0": "Multiple myeloma is a plasma cell malignancy of bone marrow.",
          "2": "Chondrosarcoma is a cartilage-producing malignant bone tumor.",
          "3": "Adamantinoma is a rare biphasic tumor occurring predominantly in the tibial diaphysis."
        }
      },
      {
        "id": "mecee2020-q68",
        "subject": "Anatomy",
        "stem": "The examiner asks the patient to put his hand on the waist and then ask to force his elbow backward against resistance. Which muscle examiner wants to test for?",
        "options": [
          "Trapezius",
          "Serratus anterior",
          "Latissimus dorsi",
          "Rhomboids"
        ],
        "correctIndex": 2,
        "explanation": "Extending/pulling the humerus/elbow backward against resistance from the waist (adduction/extension) tests latissimus dorsi.",
        "distractors": {
          "0": "Trapezius elevates, retracts, or rotates the scapula.",
          "1": "Serratus anterior protracts the scapula and stabilizes it against the chest wall (tested via wall push-up).",
          "3": "Rhomboids retract and elevate the medial border of the scapula."
        }
      },
      {
        "id": "mecee2020-q69",
        "subject": "Orthopedics",
        "stem": "Middle-aged man is under corticosteroid for the last five years. Now, he complains of pain in the hip over the previous three months. What is the most probable cause?",
        "options": [
          "Avascular necrosis",
          "Osteoporosis",
          "Osteoarthritis",
          "Rheumatoid arthritis"
        ],
        "correctIndex": 0,
        "explanation": "Long-term systemic corticosteroid therapy is a leading non-traumatic cause of avascular necrosis (osteonecrosis) of the femoral head, classically presenting with hip/groin pain.",
        "distractors": {
          "1": "Steroids cause osteoporosis, but progressive hip pain in a chronic steroid user strongly raises suspicion for femoral head AVN.",
          "2": "Primary osteoarthritis is degenerative and less specifically tied to chronic steroid osteonecrosis.",
          "3": "Rheumatoid arthritis is an inflammatory systemic arthropathy rather than a direct consequence of steroid therapy."
        }
      },
      {
        "id": "mecee2020-q70",
        "subject": "Orthopedics",
        "stem": "Patient had a fracture of the medial epicondyle of the humerus. What is seen due to injury to the adjacent nerve?",
        "options": [
          "Radial deviation of the wrist",
          "Loss sensation on the thenar aspect of the hand",
          "Thenar atrophy",
          "Loss of sensation on first web space"
        ],
        "correctIndex": 2,
        "explanation": "Option C is keyed in this exam set (note: anatomically the nerve adjacent to the medial epicondyle is the ulnar nerve—causing hypothenar/interosseous weakness and ulnar-border sensory loss—whereas thenar muscles are median-innervated).",
        "distractors": {
          "0": "Wrist radial deviation is associated with flexor carpi radialis/radial wrist extensors rather than ulnar nerve injury.",
          "1": "Thenar/palmar radial sensation is median nerve territory.",
          "3": "First dorsal web space sensation is supplied by the superficial radial nerve."
        }
      },
      {
        "id": "mecee2020-q71",
        "subject": "ENT",
        "stem": "Which of the following best describes Pott's puffy tumor",
        "options": [
          "Tumor of the frontal bone",
          "Tumor of lacrimal bone",
          "Osteomyelitis of the frontal bone",
          "Osteomyelitis of the lacrimal bone"
        ],
        "correctIndex": 2,
        "explanation": "Despite the word 'tumor,' Pott's puffy tumor is a subperiosteal abscess and osteomyelitis of the frontal bone (typically secondary to frontal sinusitis), presenting with forehead swelling.",
        "distractors": {
          "0": "It is an infectious osteomyelitis/abscess rather than a neoplasm.",
          "1": "It involves the frontal bone, not the lacrimal bone.",
          "3": "It involves the frontal bone, not the lacrimal bone."
        }
      },
      {
        "id": "mecee2020-q72",
        "subject": "Physiology",
        "stem": "Semicircular canal is responsible for which of the following movement",
        "options": [
          "Angulatory",
          "Vertical",
          "Horizontal",
          "Linear"
        ],
        "correctIndex": 0,
        "explanation": "The three semicircular canals detect angular acceleration (rotational head movements) in three planes, whereas the utricle and saccule detect linear acceleration and gravity.",
        "distractors": {
          "1": "Vertical movement alone does not capture the rotational/angular mechanism of the semicircular canals.",
          "2": "Horizontal is only one plane; the canals detect angular rotation across planes.",
          "3": "Linear acceleration is detected by the otolith organs (utricle and saccule)."
        }
      },
      {
        "id": "mecee2020-q73",
        "subject": "ENT",
        "stem": "Patient presented with parotitis and is on broad-spectrum antibiotics for two weeks, but the patient's condition is still not improved. What is the most probable cause in this case?",
        "options": [
          "Tubercular parotitis",
          "Sjogren's syndrome",
          "Fungal parotitis",
          "Allergic parotitis"
        ],
        "correctIndex": 0,
        "explanation": "In regions with high tuberculosis burden, tubercular parotitis should be suspected when parotid swelling fails to respond to routine empiric broad-spectrum antibiotics.",
        "distractors": {
          "1": "Sjogren syndrome typically causes chronic dry eyes/dry mouth and recurrent/bilateral salivary gland enlargement rather than acute bacterial infection.",
          "2": "Fungal parotitis is rare compared with mycobacterial or non-infectious causes.",
          "3": "Allergic parotitis is typically transient and resolves rapidly once the allergen is removed."
        }
      },
      {
        "id": "mecee2020-q74",
        "subject": "ENT",
        "stem": "Most common organism to cause acute epiglottitis is",
        "options": [
          "Staphylococcus",
          "Haemophilus influenza",
          "Pseudomonas",
          "Parainfluenza"
        ],
        "correctIndex": 1,
        "explanation": "Haemophilus influenzae (historically type b before widespread Hib vaccination, alongside Streptococcus pneumoniae and streptococci) is classically taught as the most common cause of acute epiglottitis.",
        "distractors": {
          "0": "Staphylococcus is a less common primary cause than H. influenzae in classic board questions.",
          "2": "Pseudomonas is not a typical cause of acute epiglottitis.",
          "3": "Parainfluenza virus is the classic cause of croup (laryngotracheobronchitis), not acute epiglottitis."
        }
      },
      {
        "id": "mecee2020-q75",
        "subject": "ENT",
        "stem": "Earliest presentation of glottic carcinoma is",
        "options": [
          "Hoarseness",
          "Stridor",
          "Cervical lymphadenopathy",
          "Shortness of breath"
        ],
        "correctIndex": 0,
        "explanation": "Because glottic tumors directly impair vocal cord vibration early in their course, persistent hoarseness (voice change) is the earliest symptom of glottic carcinoma.",
        "distractors": {
          "1": "Stridor indicates significant airway narrowing and is a later/more advanced sign.",
          "2": "Glottic vocal cords have sparse lymphatics, so nodal metastasis is uncommon early on.",
          "3": "Dyspnea occurs later when airway obstruction becomes substantial."
        }
      },
      {
        "id": "mecee2020-q76",
        "subject": "ENT",
        "stem": "Child presented with ASOM is prescribed antibiotics for 14 days and other medications for symptomatic relief; pain subsided, but hearing loss is still present after medication. On otoscopic examination, the eardrum is bulging. What is the most appropriate management in this case?",
        "options": [
          "Change antibiotics",
          "Continue same antibiotics for further seven days",
          "Myringotomy",
          "Give antihistaminic only"
        ],
        "correctIndex": 2,
        "explanation": "Persistent tympanic membrane bulging with effusion/conductive hearing loss after an adequate course of antibiotics indicates unresolving middle-ear fluid/suppurative effusion, making myringotomy appropriate.",
        "distractors": {
          "0": "Simply switching antibiotics for a bulging effusion without drainage after an adequate course is less direct than drainage/myringotomy.",
          "1": "Extending the same antibiotic for another week does not mechanically drain persistent middle-ear effusion.",
          "3": "Antihistamines alone do not resolve persistent middle-ear fluid or bulging tympanic membrane."
        }
      },
      {
        "id": "mecee2020-q77",
        "subject": "ENT",
        "stem": "Patient with obstructive sleep apnea developed gasping, an apneic event with development of cyanosis during sleep; at that time, his SPO2 level is measured to be 78%. His apnea-hypopnea index of 47. What is the first step taken for the management of the case?",
        "options": [
          "CPPV",
          "Endotracheal intubation",
          "Oxygen therapy",
          "Palatouvuloplaryngoplasty"
        ],
        "correctIndex": 2,
        "explanation": "In an acute episode with SpO2 78% and cyanosis, immediate oxygen therapy rapidly corrects hypoxemia while arranging definitive OSA airway therapy (CPAP) or airway intervention if needed.",
        "distractors": {
          "0": "Continuous positive airway pressure (CPAP) is main chronic/definitive OSA therapy, whereas immediate oxygen treats acute hypoxemia at SpO2 78%.",
          "1": "Intubation is reserved for severe acute respiratory failure/inability to maintain airway/oxygenation rather than every desaturation episode.",
          "3": "Uvulopalatopharyngoplasty (UPPP) is a surgical option for selected OSA patients, not an acute emergency step."
        }
      },
      {
        "id": "mecee2020-q78",
        "subject": "ENT",
        "stem": "9 years old child presents with nasal discharge. On performing anterior rhinoscopy, there is a single soft glistening mass visible. What is the most probable cause?",
        "options": [
          "Antrochoanal polyp",
          "Ethmoidal polyp",
          "Inverted papilloma",
          "Juvenile angiofibroma"
        ],
        "correctIndex": 0,
        "explanation": "A solitary (single) unilateral nasal polyp in a child or adolescent arising from the maxillary sinus and extending toward the choana is classic for an antrochoanal polyp (Killian polyp).",
        "distractors": {
          "1": "Ethmoidal polyps are typically multiple, bilateral, and seen more commonly in older adults/allergic/asthmatic patients.",
          "2": "Inverted papilloma is a unilateral sinonasal neoplasm typically seen in older adults, not a benign glistening polyp in a 9-year-old.",
          "3": "Juvenile nasopharyngeal angiofibroma is a vascular tumor occurring almost exclusively in adolescent males, presenting classically with recurrent severe epistaxis and a nasopharyngeal mass."
        }
      },
      {
        "id": "mecee2020-q79",
        "subject": "ENT",
        "stem": "Patient with high-grade fever and malaise has pain in throat and muffled voice. There is a collection of pus in between the capsule of the tonsil and the superior constrictor muscle. Which type of abscess is formed in this patient?",
        "options": [
          "Para pharyngeal abscess",
          "Retropharyngeal abscess",
          "Peritonsillar abscess",
          "Ludwig's angina"
        ],
        "correctIndex": 2,
        "explanation": "Pus collecting between the tonsil capsule and the superior constrictor muscle (causing severe sore throat, trismus, uvular deviation, and a 'hot potato'/muffled voice) is a peritonsillar abscess (quinsy).",
        "distractors": {
          "0": "Parapharyngeal abscess lies in the lateral pharyngeal space lateral to the superior constrictor muscle.",
          "1": "Retropharyngeal abscess lies between the buccopharyngeal fascia and alar/prevertebral fascia posterior to the pharynx.",
          "3": "Ludwig's angina is a rapidly spreading cellulitis of the submandibular, sublingual, and submental spaces of the floor of the mouth."
        }
      },
      {
        "id": "mecee2020-q80",
        "subject": "ENT",
        "stem": "A patient with swelling on the parotid region, on examination, found to have medially pushed tonsil due to enlargement of the gland. On histological examination of tissue biopsy obtained from the gland, mass was found to be Pleomorphic adenoma. What is the management of choice in this case?",
        "options": [
          "Adequate parotidectomy",
          "Total parotidectomy",
          "Chemo-radiation",
          "Partial parotidectomy"
        ],
        "correctIndex": 0,
        "explanation": "Adequate parotidectomy (complete excision with a surrounding rim of normal parotid parenchyma and facial nerve preservation) is the treatment of choice for pleomorphic adenoma to avoid recurrence.",
        "distractors": {
          "1": "Total parotidectomy is needed only when disease involves the deep lobe/retromandibular extension or multifocal/recurrent tumor.",
          "2": "Pleomorphic adenoma is treated surgically; radiation/chemotherapy is not primary therapy.",
          "3": "Incomplete excision leads to high recurrence rates; complete excision with an adequate cuff of normal gland is essential."
        }
      },
      {
        "id": "mecee2020-q81",
        "subject": "Ophthalmology",
        "stem": "In soft contact lens users, which organism is most commonly associated with an increased risk of infection?",
        "options": [
          "Acanthamoeba",
          "Pseudomonas",
          "Staphylococcus",
          "Neisseria gonorrhoea"
        ],
        "correctIndex": 1,
        "explanation": "Pseudomonas aeruginosa binds readily to contact lenses and corneal epithelium and is the leading bacterial cause of contact-lens-related microbial keratitis.",
        "distractors": {
          "0": "Acanthamoeba is an important cause of severe contact-lens keratitis (especially with exposure to non-sterile water), though less common overall than Pseudomonas.",
          "2": "Staphylococcus is a common ocular flora/lid organism, whereas Pseudomonas is the classic contact-lens keratitis pathogen.",
          "3": "Neisseria gonorrhoeae causes hyperacute purulent conjunctivitis rather than typical contact-lens keratitis."
        }
      },
      {
        "id": "mecee2020-q82",
        "subject": "Ophthalmology",
        "stem": "Which of the following organism is associated with a higher risk of complications in an Ophthalmia neonatorum?",
        "options": [
          "Chlamydia trachomatis",
          "Neisseria gonorrhoeae",
          "Herpes simplex",
          "Staphylococcus aureus"
        ],
        "correctIndex": 1,
        "explanation": "Neisseria gonorrhoeae ophthalmia neonatorum is a hyperacute, sight-threatening emergency that can rapidly cause corneal perforation, panophthalmitis, and blindness if untreated.",
        "distractors": {
          "0": "Chlamydia trachomatis is the most common cause of ophthalmia neonatorum overall and can cause pneumonitis, but gonococcal infection carries the classic hyperacute corneal perforation risk.",
          "2": "HSV keratitis/conjunctivitis has systemic neonatal herpes implications, while gonococcus is classically tested for rapid corneal melting/perforation.",
          "3": "Staphylococcus aureus causes milder mucopurulent conjunctivitis compared with gonococcal ophthalmia."
        }
      },
      {
        "id": "mecee2020-q83",
        "subject": "Ophthalmology",
        "stem": "Patient complains of pain movement of eye; also, there is the blurriness of vision on the left eye. On examination, visual acuity is found to be 6/6 on the right eye and 6/6 on the left eye. In addition, there is hyperemia of the disc, and there is centrocecal scotoma. What is the most probable diagnosis in this case?",
        "options": [
          "Conjunctivitis",
          "Papilledema",
          "Optic neuritis",
          "Pseudotumor cerebri"
        ],
        "correctIndex": 2,
        "explanation": "Pain on eye movement, visual blurriness, optic disc hyperemia (papillitis), and a centrocecal scotoma are classic features of optic neuritis.",
        "distractors": {
          "0": "Conjunctivitis causes red eye/discharge without optic disc hyperemia or centrocecal scotoma.",
          "1": "Papilledema is typically bilateral and does not classically present with painful eye movements or a centrocecal scotoma as the primary presentation.",
          "3": "Idiopathic intracranial hypertension (pseudotumor cerebri) presents with headache/transient visual obscurations and bilateral papilledema rather than painful eye movement with centrocecal scotoma."
        }
      },
      {
        "id": "mecee2020-q84",
        "subject": "Ophthalmology",
        "stem": "Patient presents with redness of the eye and sudden, painful loss of vision. On examination, there is ciliary congestion, and the pupil is vertically oval and mid-dilated. Which investigation is performed to reach the diagnosis?",
        "options": [
          "Keratometry",
          "Tonometry",
          "Pachymetry",
          "Retinoscopy"
        ],
        "correctIndex": 1,
        "explanation": "Painful acute vision loss, circumcorneal/ciliary injection, corneal haze, and a mid-dilated, sluggish/vertically oval pupil point to acute angle-closure glaucoma, where tonometry measures markedly elevated intraocular pressure.",
        "distractors": {
          "0": "Keratometry measures corneal curvature.",
          "2": "Pachymetry measures corneal thickness.",
          "3": "Retinoscopy assesses refractive error rather than acute glaucoma pressure."
        }
      },
      {
        "id": "mecee2020-q85",
        "subject": "Physiology",
        "stem": "Central part of the retina, fovea largely consists of:",
        "options": [
          "Cones",
          "Rods",
          "Amacrine cell",
          "Ganglion cell"
        ],
        "correctIndex": 0,
        "explanation": "The fovea centralis is packed densely with cones (with no rods and displaced inner retinal layers) to provide high-acuity daylight and color vision.",
        "distractors": {
          "1": "Rods predominate in the peripheral retina and mediate scotopic (dim-light) vision.",
          "2": "Amacrine cells are retinal interneurons.",
          "3": "Ganglion cells are pushed aside in the foveal pit so light reaches the cones directly."
        }
      },
      {
        "id": "mecee2020-q86",
        "subject": "Internal Medicine",
        "stem": "Young female presents to you with headache, and recurrent transient loss of vision, most common cause of this is?",
        "options": [
          "Migraine",
          "Giant cell arthritis",
          "Dissociative disorder",
          "Pseudotumor cerebri"
        ],
        "correctIndex": 0,
        "explanation": "Migraine is a very common cause of recurrent headaches and transient visual disturbances in young women.",
        "distractors": {
          "1": "Giant cell (temporal) arteritis occurs in older adults (typically > 50 years).",
          "2": "Dissociative disorder is a psychiatric presentation rather than the primary neurologic cause here.",
          "3": "Pseudotumor cerebri (idiopathic intracranial hypertension) is an important differential in young women with papilledema/headache/transient visual obscurations, though migraine is more common overall."
        }
      },
      {
        "id": "mecee2020-q87",
        "subject": "Physiology",
        "stem": "Patient presented after Road Traffic accident shows loss of accommodation reflex on detailed neurological examination. What is the most likely site of lesion to cause loss of accommodation reflex?",
        "options": [
          "Superior cervical ganglion",
          "Stellate ganglion",
          "Edinger-Westphal nucleus",
          "Pretectal nucleus"
        ],
        "correctIndex": 2,
        "explanation": "Parasympathetic preganglionic fibers for both pupillary constriction and the accommodation reflex (ciliary muscle contraction, lens rounding, convergence) originate in the Edinger-Westphal nucleus of the oculomotor complex (CN III).",
        "distractors": {
          "0": "The superior cervical ganglion carries sympathetic fibers (dilator pupillae, Muller muscle).",
          "1": "The stellate (cervicothoracic) ganglion carries sympathetic fibers to the head/neck/upper limb.",
          "3": "The pretectal nucleus is the midbrain relay for the pupillary light reflex, whereas accommodation involves Edinger-Westphal parasympathetic pathways."
        }
      },
      {
        "id": "mecee2020-q88",
        "subject": "Anesthesia",
        "stem": "Which of the following is a Supraglottic airway device?",
        "options": [
          "Combitube",
          "Nasopharyngeal airway",
          "Endotracheal tube",
          "Right Angle Endotracheal (RAE) Tubes"
        ],
        "correctIndex": 1,
        "explanation": "A nasopharyngeal airway rests in the pharynx above the glottis rather than entering the trachea (classic supraglottic airways also include LMAs/i-gel).",
        "distractors": {
          "0": "The Combitube is an esophageal-tracheal double-lumen rescue device.",
          "2": "An endotracheal tube is placed infraglottically inside the trachea.",
          "3": "RAE tubes are preformed endotracheal tubes placed through the vocal cords into the trachea."
        }
      },
      {
        "id": "mecee2020-q89",
        "subject": "Anesthesia",
        "stem": "Which of the following regional block anesthesia is associated with maximum risk of pneumothorax",
        "options": [
          "Axillary block",
          "Brachial block",
          "Interscalene block",
          "Supraclavicular block"
        ],
        "correctIndex": 3,
        "explanation": "In the supraclavicular brachial plexus block, the plexus is tightly bundled right above the first rib and cupula of the pleura, giving the highest risk of pneumothorax among these upper-limb blocks.",
        "distractors": {
          "0": "Axillary block is performed in the axilla away from the pleural dome.",
          "1": "'Brachial block' is non-specific; supraclavicular is the specific approach with highest pleural proximity.",
          "2": "Interscalene block is higher at the C5–C6 nerve roots between anterior and middle scalene muscles."
        }
      },
      {
        "id": "mecee2020-q90",
        "subject": "Anesthesia",
        "stem": "What is the compression ventilation ratio for the adult patient during CPR if the only single-rescuer is present?",
        "options": [
          "10:2",
          "15:2",
          "20:2",
          "30:2"
        ],
        "correctIndex": 3,
        "explanation": "Current adult CPR guidelines recommend 30 chest compressions to 2 breaths (30:2) for a single rescuer.",
        "distractors": {
          "0": "10:2 is not a standard CPR compression-to-ventilation ratio.",
          "1": "15:2 is not the standard single-rescuer adult ratio.",
          "2": "20:2 is not the standard adult CPR ratio."
        }
      },
      {
        "id": "mecee2020-q91",
        "subject": "Anesthesia",
        "stem": "What is the concentration of oxygen delivered to the patient while performing mouth-to-mouth respiration during resuscitation?",
        "options": [
          "16%",
          "21%",
          "40%",
          "60%"
        ],
        "correctIndex": 0,
        "explanation": "Room air contains ~21% oxygen; after gas exchange in the rescuer's lungs, expired air delivered during mouth-to-mouth ventilation contains approximately 16–17% oxygen.",
        "distractors": {
          "1": "21% is ambient room air before alveolar oxygen uptake.",
          "2": "40% requires supplemental oxygen enrichment.",
          "3": "60% requires high-flow/reservoir supplemental oxygen."
        }
      },
      {
        "id": "mecee2020-q92",
        "subject": "Anesthesia",
        "stem": "Following spinal anesthesia, post-dural puncture headache is seen after the duration of?",
        "options": [
          "2 weeks",
          "24-48 hours",
          "5 hours",
          "5 days"
        ],
        "correctIndex": 1,
        "explanation": "Post-dural puncture headache (PDPH) classically develops within 24 to 48 hours (often within the first 1–3 days) after dural puncture and worsens upright/improves supine.",
        "distractors": {
          "0": "Two weeks is much later than typical onset.",
          "2": "Five hours is earlier than the classic 24–48 hour peak onset window.",
          "3": "Five days is past typical onset (though untreated PDPH can persist for several days)."
        }
      },
      {
        "id": "mecee2020-q93",
        "subject": "Anesthesia",
        "stem": "What is the cause of hypotension during spinal anesthesia?",
        "options": [
          "Hypovolemia",
          "Parasympathetic block",
          "Sympathetic block",
          "Shifting of fluids to extremities"
        ],
        "correctIndex": 2,
        "explanation": "Spinal anesthesia blocks preganglionic sympathetic fibers (T1–L2), causing arteriolar vasodilation and venous pooling, which decreases systemic vascular resistance and venous return/cardiac output.",
        "distractors": {
          "0": "Pre-existing hypovolemia worsens hypotension, but sympathetic blockade is the primary mechanism of spinal hypotension.",
          "1": "Spinal anesthesia blocks sympathetic fibers rather than parasympathetic pathways.",
          "3": "Venous pooling/vasodilation is driven by loss of sympathetic tone rather than active fluid shifting into extremities."
        }
      },
      {
        "id": "mecee2020-q94",
        "subject": "Anesthesia",
        "stem": "The cause of gastric distension while performing bag and mask ventilation is:",
        "options": [
          "Lifting the jaw into the mask",
          "Too much tight seal",
          "Failure of opening the airway",
          "Giving too rapid and forceful ventilation"
        ],
        "correctIndex": 3,
        "explanation": "Excessive peak airway pressure or overly rapid/forceful bag-mask breaths can exceed lower esophageal sphincter opening pressure (~15–20 cm H2O), forcing air into the stomach and causing gastric distension.",
        "distractors": {
          "0": "Proper jaw thrust helps open the airway and reduce gastric insufflation.",
          "1": "A good seal prevents air leak around the mask rather than directly forcing air into the stomach.",
          "2": "An obstructed airway limits lung inflation without causing gastric distension unless high pressure is forced."
        }
      },
      {
        "id": "mecee2020-q95",
        "subject": "Psychiatry",
        "stem": "Visual hallucination is seen in",
        "options": [
          "Depression",
          "Schizophrenia",
          "Alcoholism",
          "Mania"
        ],
        "correctIndex": 2,
        "explanation": "Alcohol withdrawal (such as delirium tremens) and alcohol-related states classically feature visual hallucinations (whereas auditory hallucinations are most common in schizophrenia).",
        "distractors": {
          "0": "Major depression does not characteristically present with prominent visual hallucinations without psychotic/organic factors.",
          "1": "Schizophrenia classically presents with auditory hallucinations more frequently than visual hallucinations.",
          "3": "Mania involves elevated/irritable mood and increased energy/goal-directed activity rather than classic visual hallucinations as a hallmark."
        }
      },
      {
        "id": "mecee2020-q96",
        "subject": "Psychiatry",
        "stem": "Nihilistic delusion is seen with",
        "options": [
          "Obsessive-compulsive disorder",
          "Severe depression",
          "Schizophrenia",
          "Generalized anxiety disorder"
        ],
        "correctIndex": 1,
        "explanation": "Nihilistic delusions (e.g., believing oneself, body parts, or the world is dead or nonexistent, as in Cotard syndrome) are classically associated with severe major depression with psychotic features.",
        "distractors": {
          "0": "OCD involves ego-dystonic obsessions and compulsions, not fixed delusions.",
          "2": "While delusions occur in schizophrenia, nihilistic delusions are classically linked to severe depressive psychosis.",
          "3": "GAD involves excessive worry rather than psychotic delusions."
        }
      },
      {
        "id": "mecee2020-q97",
        "subject": "Psychiatry",
        "stem": "Which of the clinical feature is seen due to the lesion on the bilateral amygdala",
        "options": [
          "Loss of taste sensation of food",
          "Mad for Food and eats whatever he gets",
          "Unable to experience the smell of food",
          "Decrease need for food"
        ],
        "correctIndex": 1,
        "explanation": "Bilateral temporal/amygdala lesions produce Kluver-Bucy syndrome, characterized by hyperorality (compulsion to put objects/food in the mouth, 'eating whatever is in sight'), hypersexuality, placidity, and visual agnosia.",
        "distractors": {
          "0": "Taste is relayed via solitary tract/thalamus/gustatory cortex rather than hyperorality from amygdala damage.",
          "2": "Olfaction involves cranial nerve I and olfactory cortex.",
          "3": "Hyperorality/indiscriminate mouthing of objects and food is characteristic rather than decreased drive to eat."
        }
      },
      {
        "id": "mecee2020-q98",
        "subject": "Psychiatry",
        "stem": "La-belle-indifférence is seen in",
        "options": [
          "Dissociative disorder",
          "Mania",
          "Depression",
          "Schizophrenia"
        ],
        "correctIndex": 0,
        "explanation": "La belle indifference—an apparent lack of emotional distress despite dramatic neurologic/somatic symptoms—is classically described in conversion / dissociative presentations.",
        "distractors": {
          "1": "Mania features elevated/expansive or irritable mood rather than indifference to deficit.",
          "2": "Depression is characterized by low mood, anhedonia, and distress rather than calm indifference.",
          "3": "Schizophrenia is characterized by psychosis and negative/disorganized symptoms."
        }
      },
      {
        "id": "mecee2020-q99",
        "subject": "Psychiatry",
        "stem": "Chronic alcoholic patient comes to the emergency department after 6 hrs abstinence of alcohol with restlessness, palpitation, agitation, and tremor. He also has tachycardia and hypertension. Which drug should be used in such a case?",
        "options": [
          "Diazepam",
          "Naloxone",
          "Propranolol",
          "Naltrexone"
        ],
        "correctIndex": 0,
        "explanation": "Early alcohol withdrawal (autonomic hyperactivity with tremor, agitation, tachycardia, hypertension) is treated primarily with benzodiazepines such as diazepam to prevent progression to severe withdrawal or seizures.",
        "distractors": {
          "1": "Naloxone is an opioid antagonist used for opioid overdose.",
          "2": "Beta-blockers may mask tachycardia/tremor without preventing withdrawal seizures or delirium tremens.",
          "3": "Naltrexone is an opioid antagonist used for relapse prevention after detoxification, not acute alcohol withdrawal."
        }
      },
      {
        "id": "mecee2020-q100",
        "subject": "Psychiatry",
        "stem": "What is the drug of choice for mania with the psychotic feature?",
        "options": [
          "Lamotrigine",
          "Carbamazepine",
          "Levothyroxine",
          "Valproic acid"
        ],
        "correctIndex": 3,
        "explanation": "Valproic acid is an established mood stabilizer for acute mania (often combined with an antipsychotic when psychotic features are present).",
        "distractors": {
          "0": "Lamotrigine is mainly used for bipolar depression maintenance rather than acute mania.",
          "1": "Carbamazepine has more drug interactions and is less favored as first-line than valproate/lithium/antipsychotics.",
          "2": "Levothyroxine treats hypothyroidism, not acute mania."
        }
      },
      {
        "id": "mecee2020-q101",
        "subject": "Psychiatry",
        "stem": "The most specific feature of psychosis is",
        "options": [
          "Incoherence",
          "Neologism",
          "Perseverance",
          "Pressure of speech"
        ],
        "correctIndex": 1,
        "explanation": "Neologisms (invented words with private meaning) reflect disordered psychotic thinking classically seen in schizophrenia.",
        "distractors": {
          "0": "Incoherence can occur in delirium or severe thought disorder.",
          "2": "Perseveration occurs in frontal lobe dysfunction, dementia, or OCD as well as psychosis.",
          "3": "Pressure of speech is classically associated with mania."
        }
      },
      {
        "id": "mecee2020-q102",
        "subject": "Radiology",
        "stem": "Keyhole sign-on ultrasonography finding is seen in",
        "options": [
          "Ureterocele",
          "Posterior urethral valve",
          "Phimosis",
          "PUJ Obstruction"
        ],
        "correctIndex": 1,
        "explanation": "The 'keyhole' sign on prenatal/pelvic ultrasound shows a dilated posterior urethra extending from a distended, thick-walled urinary bladder, characteristic of posterior urethral valve (PUV) in a male fetus/infant.",
        "distractors": {
          "0": "Ureterocele shows a cystic intravesical dilatation of the distal ureter.",
          "2": "Phimosis is inability to retract the foreskin over the glans penis.",
          "3": "Pelviureteric junction (PUJ) obstruction causes hydronephrosis without bladder-neck keyhole dilatation of the posterior urethra."
        }
      },
      {
        "id": "mecee2020-q103",
        "subject": "Radiology",
        "stem": "In osteopenia, the amount of bone loss in percentage required to be visualized in the radiographic examination is",
        "options": [
          "5%",
          "5-15%",
          "30-50%",
          ">50%"
        ],
        "correctIndex": 2,
        "explanation": "Plain radiographs are relatively insensitive to early bone loss; typically ~30–50% of bone mineral density must be lost before generalized osteopenia becomes visibly apparent on plain X-ray.",
        "distractors": {
          "0": "5% bone loss is far below plain radiographic detection sensitivity.",
          "1": "5–15% is generally too subtle to reliably detect on standard plain radiographs.",
          "3": "Radiographic osteopenia usually becomes apparent around the 30–50% loss range rather than requiring > 50%."
        }
      },
      {
        "id": "mecee2020-q104",
        "subject": "Radiology",
        "stem": "What Investigation is performed to confirm the diagnosis of bladder rupture?",
        "options": [
          "Intravenous urography",
          "X-ray KUB",
          "Cystoscopy",
          "Retrograde cystography"
        ],
        "correctIndex": 3,
        "explanation": "Retrograde cystography (plain or CT cystogram with adequate bladder distension by contrast) is the study of choice to diagnose and classify bladder rupture (extraperitoneal vs. intraperitoneal).",
        "distractors": {
          "0": "IVU/excretory urogram is less sensitive for bladder rupture because contrast may be too dilute or the bladder inadequately distended.",
          "1": "Plain KUB X-ray cannot confirm contrast extravasation from a bladder tear.",
          "2": "Cystoscopy is not the standard initial diagnostic test of choice for trauma bladder rupture."
        }
      },
      {
        "id": "mecee2020-q105",
        "subject": "Radiology",
        "stem": "All of the following findings are seen in abdominal X-ray in case of small bowel obstruction except?",
        "options": [
          "Dilated large bowel segment",
          "Collapsed large bowel segment",
          "Multiple air-fluid level",
          "Dilated small bowel segment"
        ],
        "correctIndex": 0,
        "explanation": "In mechanical small bowel obstruction (SBO), gas and fluid accumulate proximal to the obstruction—producing dilated small bowel loops, multiple air-fluid levels, and a decompressed/collapsed colon.",
        "distractors": {
          "1": "A collapsed/decompressed large bowel is expected in complete SBO.",
          "2": "Multiple air-fluid levels are typical of SBO.",
          "3": "Dilated small bowel loops are a hallmark finding of SBO."
        }
      },
      {
        "id": "mecee2020-q106",
        "subject": "Radiology",
        "stem": "Sentinel loop on plain abdominal X-ray is seen in case of?",
        "options": [
          "Acute appendicitis",
          "Acute pancreatitis",
          "Chronic pancreatitis",
          "Acute cholecystitis"
        ],
        "correctIndex": 1,
        "explanation": "A sentinel loop (a localized, air-filled small bowel segment caused by adjacent inflammation/ileus) is classically taught in association with acute pancreatitis.",
        "distractors": {
          "0": "Acute appendicitis more classically shows RLQ ileus/fecalith/loss of psoas shadow rather than being the primary classic sentinel-loop answer.",
          "2": "Chronic pancreatitis is more associated with pancreatic calcifications.",
          "3": "Acute cholecystitis can occasionally cause localized right upper quadrant ileus, but acute pancreatitis is the classic board association."
        }
      },
      {
        "id": "mecee2020-q107",
        "subject": "Radiology",
        "stem": "What is the minimum amount of fluid needed to obscure costophrenic angle in PA view of chest X-ray?",
        "options": [
          "175 ml",
          "300 ml",
          "500 ml",
          "1000 ml"
        ],
        "correctIndex": 0,
        "explanation": "Approximately 175–200 mL of pleural fluid is typically needed to blunt/obscure the lateral costophrenic angle on a PA chest radiograph.",
        "distractors": {
          "1": "300 mL is higher than the ~175–200 mL threshold often cited for PA costophrenic angle blunting.",
          "2": "500 mL is well above the minimum volume needed to blunt the costophrenic angle.",
          "3": "1000 mL represents a moderate-to-large pleural effusion."
        }
      },
      {
        "id": "mecee2020-q108",
        "subject": "Orthopedics",
        "stem": "As per WHO definition based on bone density level on DEXA scan, the score that is considered as severe osteoporosis is",
        "options": [
          "> -0.5 SD",
          "-0.5 to -1.5 SD",
          "-1.5 to -2.5 SD",
          "< -2.5 SD"
        ],
        "correctIndex": 3,
        "explanation": "A DEXA T-score <= -2.5 SD meets the BMD threshold for osteoporosis (and severe/established osteoporosis when accompanied by a fragility fracture).",
        "distractors": {
          "0": "T-score above -1.0 SD is normal.",
          "1": "Osteopenia is defined by T-score between -1.0 and -2.5 SD.",
          "2": "Values between -1.5 and -2.5 SD fall in the osteopenic range rather than osteoporosis."
        }
      },
      {
        "id": "mecee2020-q109",
        "subject": "Anatomy",
        "stem": "The stratum lucidum layer of skin is found in",
        "options": [
          "Scalp",
          "Prepuce",
          "Palms and soles",
          "Skin on face"
        ],
        "correctIndex": 2,
        "explanation": "The stratum lucidum (a thin translucent layer of dead keratinocytes containing eleidin) is present only in thick skin, such as the palms and soles.",
        "distractors": {
          "0": "Scalp is thin skin without a distinct stratum lucidum.",
          "1": "Prepuce is thin skin lacking stratum lucidum.",
          "3": "Facial skin is thin skin without stratum lucidum."
        }
      },
      {
        "id": "mecee2020-q110",
        "subject": "Dermatology",
        "stem": "In the case of scabies, the drug that can be safely given to a pregnant woman is:",
        "options": [
          "Ivermectin",
          "GBH",
          "Permethrin",
          "Malathion"
        ],
        "correctIndex": 2,
        "explanation": "Permethrin 5% cream is the topical scabicidal treatment of choice and is considered safe in pregnancy.",
        "distractors": {
          "0": "Oral ivermectin is generally avoided/reserved in pregnancy due to limited safety data.",
          "1": "Gamma benzene hexachloride (GBH / lindane) is avoided in pregnancy/children due to neurotoxicity risk.",
          "3": "Malathion is not first-line over permethrin in pregnancy."
        }
      },
      {
        "id": "mecee2020-q111",
        "subject": "Dermatology",
        "stem": "Middle-aged female with flaccid bulla over trunk and back later presents with lesions on the mouth with painful swallowing. Which of the following sign is most relatable to this disease condition",
        "options": [
          "Auspitz sign",
          "Nikolsky sign",
          "Darier's sign",
          "Gottron's sign"
        ],
        "correctIndex": 1,
        "explanation": "Flaccid bullae and painful mucosal erosions (including oral/pharyngeal lesions causing painful swallowing) point toward pemphigus vulgaris, where gentle lateral pressure on normal-appearing skin dislodges the epidermis (Nikolsky sign).",
        "distractors": {
          "0": "Auspitz sign (pinpoint bleeding on removing scale) is classic for psoriasis.",
          "2": "Darier's sign (urticarial wheal/flare on stroking) is classic for urticaria pigmentosa/mastocytosis.",
          "3": "Gottron's papules/sign over extensor finger joints is classic for dermatomyositis."
        }
      },
      {
        "id": "mecee2020-q112",
        "subject": "Internal Medicine",
        "stem": "At the bedside, IV antibiotics are given to a patient without performing an antibiotic skin test. Within five minutes of antibiotic injection, the patient developed pruritus with an acute urticarial rash. On examination, the pulse is not palpable, and blood pressure cannot be assessable. What is the most likely cause in this case?",
        "options": [
          "Normal response to drug",
          "Anaphylaxis",
          "Adverse drug reaction",
          "Fixed drug reaction"
        ],
        "correctIndex": 1,
        "explanation": "Rapid onset of cutaneous pruritus/urticaria accompanied by hypotension/unrecordable BP and absent pulse (shock) after drug exposure is anaphylaxis (requiring immediate epinephrine).",
        "distractors": {
          "0": "Shock and urticaria are not a normal drug response.",
          "2": "While anaphylaxis is a type of adverse drug reaction, anaphylaxis is the specific life-threatening diagnosis here.",
          "3": "Fixed drug reaction causes recurrent localized plaques at the same site upon re-exposure, not acute anaphylactic shock."
        }
      },
      {
        "id": "mecee2020-q113",
        "subject": "Dermatology",
        "stem": "What is the treatment of choice for psoriasis on both elbows?",
        "options": [
          "Potent topical steroid",
          "Oral corticosteroid",
          "Cyclosporine",
          "Methotrexate"
        ],
        "correctIndex": 0,
        "explanation": "Localized chronic plaque psoriasis on thick skin like the elbows is treated first-line with topical corticosteroids (often potent topical steroids on thick plaques).",
        "distractors": {
          "1": "Systemic/oral corticosteroids are avoided in routine psoriasis because tapering can trigger severe rebound or pustular flares.",
          "2": "Systemic cyclosporine is reserved for severe/refractory disease rather than localized elbow plaques.",
          "3": "Systemic methotrexate is reserved for extensive, severe, or psoriatic arthritis disease."
        }
      },
      {
        "id": "mecee2020-q114",
        "subject": "Dermatology",
        "stem": "Farmer working on a field comes with severe itching and eczema all over the hands and feet. What is the most important cause of eczema in such a case?",
        "options": [
          "Work on bare hand",
          "Use of gloves",
          "Use of topical steroid",
          "Use of topical antibiotics"
        ],
        "correctIndex": 0,
        "explanation": "Working barehanded exposes the skin directly to agricultural irritants and sensitizers (chemicals, soil, plants), driving occupational contact dermatitis.",
        "distractors": {
          "1": "Gloves are protective equipment (though latex/accelerator allergy can occasionally occur).",
          "2": "Topical steroids treat eczematous inflammation rather than causing occupational hand/foot dermatitis.",
          "3": "Topical antibiotics are not the primary occupational cause of a farmer's field dermatitis here."
        }
      },
      {
        "id": "mecee2020-q115",
        "subject": "Dermatology",
        "stem": "A patient develops a single painless genital ulcer after one month of unprotected sex. The diagnosis is:",
        "options": [
          "Chancre",
          "Chancroid",
          "Donovanosis",
          "Herpes Genitalis"
        ],
        "correctIndex": 0,
        "explanation": "A single, painless, indurated genital ulcer (chancre) appearing ~3 weeks (range ~10–90 days) after sexual exposure is the primary lesion of syphilis (Treponema pallidum).",
        "distractors": {
          "1": "Chancroid (Haemophilus ducreyi) classically causes painful, non-indurated ulcers with ragged edges.",
          "2": "Donovanosis (Klebsiella granulomatis) causes painless beefy-red granulomatous lesions with characteristic Donovan bodies.",
          "3": "Genital herpes typically presents with grouped painful vesicles that rupture into painful shallow ulcers."
        }
      },
      {
        "id": "mecee2020-q116",
        "subject": "Anatomy",
        "stem": "The boundary of Calot's triangle is",
        "options": [
          "Common bile duct, cystic artery, hepatic duct",
          "Cystic duct, liver, common hepatic duct",
          "Hepatic artery, cystic duct, common bile duct",
          "Cystic duct, cystic artery, common hepatic duct"
        ],
        "correctIndex": 1,
        "explanation": "Anatomically, Calot's triangle is bounded by the cystic duct inferiorly/laterally, the common hepatic duct medially, and the inferior border/surface of the liver superiorly.",
        "distractors": {
          "0": "The cystic artery lies inside the triangle rather than forming its classic border alongside the CBD.",
          "2": "The common bile duct is distal to the junction of the cystic and common hepatic ducts.",
          "3": "The cystic artery is contents of the triangle, not a classic boundary side."
        }
      },
      {
        "id": "mecee2020-q117",
        "subject": "Anatomy",
        "stem": "What is the normal Carrying angle of the elbow?",
        "options": [
          "0-5 degree varus",
          "5-15 degree varus",
          "0-5 degree valgus",
          "5-15 degree valgus"
        ],
        "correctIndex": 3,
        "explanation": "With the upper limb extended and forearm supinated, the normal carrying angle of the elbow is a valgus angulation of roughly 5–15°.",
        "distractors": {
          "0": "Normal carrying angle is valgus, not varus.",
          "1": "Varus angulation is cubitus varus, not the normal carrying angle.",
          "2": "0–5° is smaller than the typical normal carrying angle range (~5–15°)."
        }
      },
      {
        "id": "mecee2020-q118",
        "subject": "Anatomy",
        "stem": "The function of Orbicularis oculi is",
        "options": [
          "Opening of eyelid",
          "Closing of eyelid",
          "Helps in accommodation",
          "Pupillary dilation"
        ],
        "correctIndex": 1,
        "explanation": "Orbicularis oculi (innervated by CN VII) closes the eyelids (palpebral part for gentle blinking/closure; orbital part for forced closure).",
        "distractors": {
          "0": "Eyelid opening/elevation is primarily performed by levator palpebrae superioris (CN III).",
          "2": "Accommodation is mediated by the ciliary muscle (parasympathetic CN III).",
          "3": "Pupillary dilation is mediated by the dilator pupillae muscle (sympathetic innervation)."
        }
      },
      {
        "id": "mecee2020-q119",
        "subject": "Anatomy",
        "stem": "Children with the feature of hypocalcemia have absent thymus and inferior parathyroid gland. Defect in which pharyngeal pouch develops in this condition?",
        "options": [
          "First pouch",
          "Second pouch",
          "Third pouch",
          "Fourth pouch"
        ],
        "correctIndex": 2,
        "explanation": "The third pharyngeal pouch gives rise to the thymus and the inferior parathyroid glands; failure of its development (e.g., DiGeorge syndrome) causes thymic hypoplasia/aplasia and hypoparathyroidism/hypocalcemia.",
        "distractors": {
          "0": "The first pharyngeal pouch forms the middle ear cavity and pharyngotympanic (Eustachian) tube.",
          "1": "The second pharyngeal pouch forms the palatine tonsillar fossa.",
          "3": "The fourth pharyngeal pouch contributes to the superior parathyroid glands and ultimobranchial body."
        }
      },
      {
        "id": "mecee2020-q120",
        "subject": "Anatomy",
        "stem": "You asked the patient to abduct his arm at 90 degrees, and then you asked to extend his flexed elbow; which muscle are you testing for?",
        "options": [
          "Biceps brachi",
          "Coracobrachialis",
          "Triceps",
          "Brachioradialis"
        ],
        "correctIndex": 2,
        "explanation": "Extending a flexed elbow against resistance tests the triceps brachii (innervated by the radial nerve).",
        "distractors": {
          "0": "Biceps brachii flexes the elbow and supinates the forearm.",
          "1": "Coracobrachialis flexes and adducts the arm at the shoulder.",
          "3": "Brachioradialis flexes the elbow (most effectively in a mid-pronated/neutral forearm position)."
        }
      },
      {
        "id": "mecee2020-q121",
        "subject": "Physiology",
        "stem": "Sperm gets its motility at",
        "options": [
          "Seminiferous tubule",
          "Epididymis",
          "Vas deferens",
          "Female genital tract"
        ],
        "correctIndex": 1,
        "explanation": "Spermatozoa released from the seminiferous tubules are non-motile and acquire motility and fertilizing maturation as they transit through the epididymis.",
        "distractors": {
          "0": "Spermatogenesis occurs in the seminiferous tubules, but sperm are not yet motile there.",
          "2": "The vas deferens transports mature sperm from the epididymis during ejaculation.",
          "3": "The female genital tract is the site of capacitation, whereas motility is acquired in the epididymis."
        }
      },
      {
        "id": "mecee2020-q122",
        "subject": "Physiology",
        "stem": "What is the time required for capacitation of spermatozoa?",
        "options": [
          "2-4 hrs",
          "4-6 hrs",
          "6-8 hrs",
          "8-10 hrs"
        ],
        "correctIndex": 2,
        "explanation": "6–8 hours aligns with the standard textbook timeframe (~6–7 hours) required for sperm capacitation in the female reproductive tract before fertilization.",
        "distractors": {
          "0": "Shorter than the typical ~6–7 hour capacitation period.",
          "1": "Slightly shorter than the classic ~6–8 hour exam value.",
          "3": "Longer than the typical ~6–7 hour window."
        }
      },
      {
        "id": "mecee2020-q123",
        "subject": "Anatomy",
        "stem": "Medial lemniscus formed by:",
        "options": [
          "Lateral spinothalamic tract",
          "Corticospinal tract",
          "Fasciculus cuneatus and gracilis",
          "Spinocerebellar tract"
        ],
        "correctIndex": 2,
        "explanation": "Ascending fibers of the fasciculus gracilis and fasciculus cuneatus synapse in the nucleus gracilis and nucleus cuneatus in the caudal medulla; their second-order axons cross midline as internal arcuate fibers and ascend as the medial lemniscus.",
        "distractors": {
          "0": "The lateral spinothalamic tract carries pain and temperature.",
          "1": "The corticospinal tract is a descending motor pathway.",
          "3": "Spinocerebellar tracts convey unconscious proprioception to the cerebellum."
        }
      },
      {
        "id": "mecee2020-q124",
        "subject": "Anatomy",
        "stem": "Pregnant women is found to have oligohydramnios, and renal agenesis is suspected in the fetus. The condition has resulted from the defect in?",
        "options": [
          "Urogenital sinus",
          "Mesonephric duct",
          "Ureteric bud",
          "Allantois"
        ],
        "correctIndex": 2,
        "explanation": "The ureteric bud induces metanephric mesenchyme to form the permanent kidney (metanephros); failure of ureteric bud formation/induction leads to renal agenesis.",
        "distractors": {
          "0": "The urogenital sinus forms the urinary bladder and parts of the urethra/genital tract.",
          "1": "While the mesonephric duct gives rise to the ureteric bud, the specific defect in metanephric kidney induction is failure of the ureteric bud.",
          "3": "The allantois connects to the urachus/bladder dome."
        }
      },
      {
        "id": "mecee2020-q125",
        "subject": "Anatomy",
        "stem": "The main source of bleeding in the anterior epistaxis from the Kiesselbach plexus is",
        "options": [
          "Anterior ethmoidal artery",
          "Superior labial artery",
          "Sphenopalatine artery",
          "Greater palatine artery"
        ],
        "correctIndex": 2,
        "explanation": "The sphenopalatine artery (and its septal branch) contributes prominently to Little's area/Kiesselbach's plexus and is the key source keyed here.",
        "distractors": {
          "0": "The anterior ethmoidal artery arises from the ophthalmic artery superiorly.",
          "1": "The superior labial artery arises from the facial artery.",
          "3": "The greater palatine artery ascends through the incisive canal to the anterior septum."
        }
      },
      {
        "id": "mecee2020-q126",
        "subject": "Anatomy",
        "stem": "The first paranasal sinus to develop at birth is",
        "options": [
          "Maxillary",
          "Ethmoidal",
          "Sphenoid",
          "Frontal"
        ],
        "correctIndex": 0,
        "explanation": "The maxillary sinus is the first paranasal sinus to develop embryologically (~3rd–4th fetal month) and is present at birth.",
        "distractors": {
          "1": "Ethmoidal air cells are also present at birth, though maxillary sinus development begins earliest in fetal life.",
          "2": "Sphenoid sinus pneumatization typically occurs in early childhood (around 2–4 years).",
          "3": "Frontal sinuses are absent at birth and develop later in childhood."
        }
      },
      {
        "id": "mecee2020-q127",
        "subject": "Physiology",
        "stem": "The most common site of the Hematopoietic organ in the embryo period is",
        "options": [
          "Yolk sac",
          "Liver",
          "Spleen",
          "Bone marrow"
        ],
        "correctIndex": 1,
        "explanation": "In standard embryology/hematology exam questions, the liver is the primary hematopoietic organ during mid-gestation before bone marrow becomes dominant.",
        "distractors": {
          "0": "The yolk sac is the earliest site of primitive blood island formation, whereas the liver is the major mid-gestational hematopoietic organ.",
          "2": "The spleen has a minor hematopoietic role compared with the liver.",
          "3": "Bone marrow becomes the primary site of hematopoiesis later in fetal development and postnatally."
        }
      },
      {
        "id": "mecee2020-q128",
        "subject": "Physiology",
        "stem": "Which of the following is true about Bile salt",
        "options": [
          "Stimulates its own production",
          "Stimulate bilirubin secretion",
          "Contracts gall bladder",
          "Absorbed from the jejunum"
        ],
        "correctIndex": 0,
        "explanation": "Bile acids regulate bile flow/enterohepatic feedback, matching the intended option in the key.",
        "distractors": {
          "1": "Bilirubin conjugation and secretion into bile is an independent hepatic pathway rather than driven by bile salts.",
          "2": "Cholecystokinin (CCK) causes gallbladder contraction; bile salts do not contract the gallbladder.",
          "3": "Bile salts are predominantly reabsorbed in the terminal ileum via ASBT, not the jejunum."
        }
      },
      {
        "id": "mecee2020-q129",
        "subject": "Physiology",
        "stem": "What is true about the Swing and Stance phases in Gait cycle?",
        "options": [
          "Stance phase occupies 40% of the gait cycle, and swing phase occupies 60%",
          "Stance phase occupies 70% of the gait cycle, and the swing phase occupies 30%",
          "Stance phase occupies 60% of the gait cycle, and the swing phase occupies 40%",
          "Stance phase occupies 30% of the gait cycle, and swing phase occupies 70%"
        ],
        "correctIndex": 2,
        "explanation": "In normal walking, the stance phase makes up approximately 60% of the gait cycle and the swing phase makes up approximately 40%.",
        "distractors": {
          "0": "Reverses the stance and swing proportions.",
          "1": "Stance is typically ~60%, not 70%.",
          "3": "Reverses the proportions inaccurately."
        }
      },
      {
        "id": "mecee2020-q130",
        "subject": "Physiology",
        "stem": "Which of the following parameter is used to regulate parathyroid hormone?",
        "options": [
          "Total Calcium",
          "Ionized calcium",
          "Potassium",
          "Phosphate"
        ],
        "correctIndex": 1,
        "explanation": "Parathyroid chief cells sense extracellular ionized (free) calcium via the calcium-sensing receptor (CaSR); falling ionized calcium stimulates PTH secretion, and rising ionized calcium inhibits it.",
        "distractors": {
          "0": "Total calcium includes protein-bound and complexed fractions, whereas ionized calcium is the physiologically active regulator.",
          "2": "Potassium is not the primary regulator of PTH secretion.",
          "3": "Phosphate affects calcium/FGF23/vitamin D balance, while ionized calcium is the direct primary trigger sensed by CaSR on parathyroid cells."
        }
      },
      {
        "id": "mecee2020-q131",
        "subject": "Physiology",
        "stem": "Which of the following is true about insulin metabolism?",
        "options": [
          "Increase intake of glucose in adipocyte",
          "Increase gluconeogenesis",
          "Decrease glycolysis",
          "Increase uptake of glucose in hepatocytes"
        ],
        "correctIndex": 0,
        "explanation": "Insulin stimulates GLUT4-mediated glucose uptake into adipocytes (and skeletal muscle) and promotes lipogenesis.",
        "distractors": {
          "1": "Insulin inhibits (decreases) hepatic gluconeogenesis.",
          "2": "Insulin promotes (increases) glycolysis and glycogenesis.",
          "3": "Hepatocytes take up glucose via GLUT2 independently of insulin."
        }
      },
      {
        "id": "mecee2020-q132",
        "subject": "Biochemistry",
        "stem": "After the resection of the ilium, the patient presents with loss of joint, vibration, and position sensation. Deficiency of which vitamin may lead to these symptoms?",
        "options": [
          "Vitamin A",
          "Vitamin B1",
          "Vitamin B2",
          "Vitamin B9"
        ],
        "correctIndex": 3,
        "explanation": "Option D (Vitamin B9) is keyed in this printed set where Vitamin B12 is not listed among A–D (clinically, vitamin B12 deficiency from terminal ileal resection causes dorsal-column vibration/proprioception loss).",
        "distractors": {
          "0": "Vitamin A deficiency causes night blindness/xerophthalmia, not dorsal-column proprioceptive loss.",
          "1": "Thiamine (B1) deficiency causes beriberi / Wernicke-Korsakoff syndrome.",
          "2": "Riboflavin (B2) deficiency causes cheilosis, glossitis, and seborrheic dermatitis."
        }
      },
      {
        "id": "mecee2020-q133",
        "subject": "Anesthesia",
        "stem": "All can give an inaccurate reading with pulse oximeter except:",
        "options": [
          "Jaundice",
          "Methemoglobinemia",
          "Henna",
          "Nail paint"
        ],
        "correctIndex": 0,
        "explanation": "Jaundice (hyperbilirubinemia) does not significantly interfere with standard pulse oximetry readings, whereas methemoglobinemia, henna, and dark nail polish can cause erroneous readings.",
        "distractors": {
          "1": "Methemoglobinemia causes falsely elevated/inaccurate SpO2 readings.",
          "2": "Henna on the nail/finger can absorb/scatter light and interfere with pulse oximetry.",
          "3": "Nail polish (especially dark/blue/green colors) can cause inaccurate pulse oximeter readings."
        }
      },
      {
        "id": "mecee2020-q134",
        "subject": "Physiology",
        "stem": "The lateral spinothalamic tract on the spinal cord carries",
        "options": [
          "Fine touch and pressure",
          "Equilibrium and posture",
          "Pain and temperature",
          "Vibration, proprioception"
        ],
        "correctIndex": 2,
        "explanation": "The lateral spinothalamic tract carries contralateral pain and temperature sensation from the body to the thalamus.",
        "distractors": {
          "0": "Fine touch/discriminative touch is carried primarily in the dorsal column-medial lemniscal pathway.",
          "1": "Equilibrium and posture involve vestibular and spinocerebellar pathways.",
          "3": "Vibration and conscious proprioception travel in the dorsal columns (fasciculus gracilis and cuneatus)."
        }
      },
      {
        "id": "mecee2020-q135",
        "subject": "Physiology",
        "stem": "Tissue thromboplastin activates which pathway of a coagulation cascade?",
        "options": [
          "Intrinsic pathway",
          "Extrinsic pathway",
          "Common pathway",
          "Fibrinolytic pathway"
        ],
        "correctIndex": 1,
        "explanation": "Tissue thromboplastin (tissue factor, Factor III) combines with Factor VII/VIIa to initiate the extrinsic pathway of coagulation.",
        "distractors": {
          "0": "The intrinsic pathway is initiated via contact activation and measured by aPTT.",
          "2": "The common pathway begins at Factor X activation leading to thrombin and fibrin.",
          "3": "Fibrinolysis involves plasminogen activation to plasmin breaking down fibrin clots."
        }
      },
      {
        "id": "mecee2020-q136",
        "subject": "Physiology",
        "stem": "Which parameter will be the same in pulmonary and systemic circulation?",
        "options": [
          "Resistance",
          "Flow rate",
          "Compliance",
          "Mean pressure"
        ],
        "correctIndex": 1,
        "explanation": "Because the right and left sides of the heart pump in series over time, cardiac output / blood flow rate through the pulmonary and systemic circulations is equal.",
        "distractors": {
          "0": "Pulmonary vascular resistance is much lower (~1/10th) than systemic vascular resistance.",
          "2": "Vascular compliance/capacitance differs between the systemic and pulmonary circuits.",
          "3": "Mean systemic arterial pressure (~90–100 mmHg) is much higher than mean pulmonary artery pressure (~12–15 mmHg)."
        }
      },
      {
        "id": "mecee2020-q137",
        "subject": "Biochemistry",
        "stem": "The synthetic function of the liver can be assessed by",
        "options": [
          "Total serum protein",
          "Bilirubin secretion",
          "Prothrombin time",
          "Aspartate transaminase"
        ],
        "correctIndex": 2,
        "explanation": "Prothrombin time (PT) measures vitamin K-dependent clotting factors synthesized by the liver and prolongs with impaired hepatic synthetic function.",
        "distractors": {
          "0": "Total serum protein includes globulins (made by plasma cells/immune system) as well as albumin.",
          "1": "Bilirubin reflects uptake, conjugation, and biliary excretion rather than protein/clotting-factor synthesis.",
          "3": "AST (aspartate transaminase) is a marker of hepatocellular injury/leakage, not synthetic function."
        }
      },
      {
        "id": "mecee2020-q138",
        "subject": "Physiology",
        "stem": "What is the nature of Sympathetic Nerve Endings in the Adrenal Medullae?",
        "options": [
          "Preganglionic sympathetic",
          "Postganglionic sympathetic",
          "Preganglionic parasympathetic",
          "Postganglionic parasympathetic"
        ],
        "correctIndex": 0,
        "explanation": "The adrenal medulla is embryologically analogous to a sympathetic ganglion; preganglionic sympathetic fibers (cholinergic) innervate chromaffin cells directly to trigger catecholamine release.",
        "distractors": {
          "1": "Chromaffin cells themselves act like modified postganglionic neurons releasing epinephrine/norepinephrine into blood.",
          "2": "Innervation is sympathetic, not parasympathetic.",
          "3": "The adrenal medulla is not innervated by postganglionic parasympathetic fibers."
        }
      },
      {
        "id": "mecee2020-q139",
        "subject": "Physiology",
        "stem": "Which organ is responsible for memory formation and control of emotion?",
        "options": [
          "Thalamus",
          "Basal ganglia",
          "Amygdala",
          "Neocortex"
        ],
        "correctIndex": 2,
        "explanation": "The amygdala plays a central role in emotion and emotional memory formation (while the hippocampus is central to declarative memory consolidation).",
        "distractors": {
          "0": "The thalamus acts primarily as a sensory/motor relay hub.",
          "1": "The basal ganglia primarily regulate voluntary motor control and procedural/habit learning.",
          "3": "The neocortex handles higher cortical processing, language, perception, and long-term cortical storage."
        }
      },
      {
        "id": "mecee2020-q140",
        "subject": "Pathology",
        "stem": "Rouleaux formation with elevated calcium is seen in:",
        "options": [
          "Letterer-Siwe syndrome",
          "Multiple myeloma",
          "Aplastic anemia",
          "Immune Thrombocytopenic Purpura"
        ],
        "correctIndex": 1,
        "explanation": "Multiple myeloma produces monoclonal paraproteins (M-spike) causing RBC stacking (rouleaux formation) on blood smear, alongside hypercalcemia (CRAB features).",
        "distractors": {
          "0": "Letterer-Siwe syndrome is a severe acute form of Langerhans cell histiocytosis.",
          "2": "Aplastic anemia causes pancytopenia with hypocellular marrow, not classic paraprotein rouleaux and hypercalcemia.",
          "3": "ITP causes isolated immune thrombocytopenia without myeloma paraproteinemia or hypercalcemia."
        }
      },
      {
        "id": "mecee2020-q141",
        "subject": "Pathology",
        "stem": "In which of the following condition Starry sky pattern on microscopy is seen",
        "options": [
          "CML",
          "Multiple myeloma",
          "Burkitt's lymphoma",
          "Follicular cell carcinoma"
        ],
        "correctIndex": 2,
        "explanation": "Burkitt lymphoma (associated with MYC translocation) classically shows a 'starry sky' pattern on histology—sheets of uniform medium-sized lymphoid cells interspersed with pale, tingible-body macrophages.",
        "distractors": {
          "0": "CML shows myeloid hyperplasia across maturation stages and BCR-ABL1.",
          "1": "Multiple myeloma shows sheets/aggregates of clonal plasma cells in bone marrow.",
          "3": "Follicular thyroid carcinoma shows follicular architecture with capsular/vascular invasion."
        }
      },
      {
        "id": "mecee2020-q142",
        "subject": "Pathology",
        "stem": "Which of the following micronutrient is accumulated in excess amount in Wilson's disease",
        "options": [
          "Zinc",
          "Iron",
          "Copper",
          "Magnesium"
        ],
        "correctIndex": 2,
        "explanation": "Wilson disease (autosomal recessive ATP7B mutation) impairs biliary excretion of copper and ceruloplasmin loading, leading to toxic copper accumulation in the liver, brain, and cornea.",
        "distractors": {
          "0": "Zinc is used therapeutically to induce intestinal metallothionein and block copper absorption.",
          "1": "Iron overload is characteristic of hemochromatosis.",
          "3": "Magnesium is not the metal accumulated in Wilson disease."
        }
      },
      {
        "id": "mecee2020-q143",
        "subject": "Pathology",
        "stem": "Which of the following disorder is associated with deficiency Collagen type 1",
        "options": [
          "Osteogenesis imperfecta",
          "Achondroplasia",
          "Alport syndrome",
          "Marfan syndrome"
        ],
        "correctIndex": 0,
        "explanation": "Osteogenesis imperfecta ('brittle bone disease') is most commonly caused by mutations affecting type I collagen (COL1A1 or COL1A2).",
        "distractors": {
          "1": "Achondroplasia is caused by gain-of-function mutations in FGFR3 impairing endochondral ossification.",
          "2": "Alport syndrome involves type IV collagen defects in basement membranes.",
          "3": "Marfan syndrome is caused by fibrillin-1 (FBN1) mutations affecting elastic microfibrils."
        }
      },
      {
        "id": "mecee2020-q144",
        "subject": "Pathology",
        "stem": "The most common type of carcinoma in the urinary bladder",
        "options": [
          "Squamous cell carcinoma",
          "Adenocarcinoma",
          "Transitional cell carcinoma",
          "Inverted papilloma"
        ],
        "correctIndex": 2,
        "explanation": "Urothelial (transitional cell) carcinoma accounts for ~90% of primary urinary bladder cancers.",
        "distractors": {
          "0": "Squamous cell carcinoma is much less common overall (associated with chronic irritation, schistosomiasis, or long-term catheters).",
          "1": "Adenocarcinoma is a rare subtype.",
          "3": "Inverted papilloma is a benign urothelial lesion."
        }
      },
      {
        "id": "mecee2020-q145",
        "subject": "Pathology",
        "stem": "Alzheimer disease associated with",
        "options": [
          "Lewy body",
          "Negri bodies",
          "Cowdry type A bodies",
          "Accumulation of tau protein"
        ],
        "correctIndex": 3,
        "explanation": "Alzheimer disease is characterized pathologically by extracellular amyloid-beta plaques and intracellular neurofibrillary tangles composed of hyperphosphorylated tau protein.",
        "distractors": {
          "0": "Lewy bodies (alpha-synuclein) are characteristic of Parkinson disease and dementia with Lewy bodies.",
          "1": "Negri bodies are eosinophilic cytoplasmic inclusions seen in rabies.",
          "2": "Cowdry type A inclusions are intranuclear inclusions seen in herpesvirus infections (such as HSV/VZV)."
        }
      },
      {
        "id": "mecee2020-q146",
        "subject": "Pathology",
        "stem": "The most common site of metastasis of Renal Cell Carcinoma is:",
        "options": [
          "Bones",
          "Liver",
          "Lungs",
          "Lymph nodes"
        ],
        "correctIndex": 2,
        "explanation": "Because renal cell carcinoma invades the renal vein and spreads hematogenously via the vena cava to the right heart, the lungs are the most common site of distant metastasis.",
        "distractors": {
          "0": "Bone is a common metastatic site (often lytic), second to the lungs.",
          "1": "Liver is less common than the lungs as the primary distant metastatic site.",
          "3": "Regional/para-aortic lymph nodes are nodal sites, whereas the lungs are the most common visceral/distant metastatic site."
        }
      },
      {
        "id": "mecee2020-q147",
        "subject": "Pathology",
        "stem": "In which of the following condition the pathologic dystrophic calcification is seen?",
        "options": [
          "Fat necrosis",
          "Hyperparathyroidism",
          "Sarcoidosis",
          "Multiple myeloma"
        ],
        "correctIndex": 0,
        "explanation": "Dystrophic calcification occurs in dead or damaged tissues (such as areas of fat necrosis, caseous necrosis, or atherosclerotic plaques) despite normal serum calcium levels.",
        "distractors": {
          "1": "Hyperparathyroidism causes elevated serum calcium and is associated with metastatic calcification.",
          "2": "Sarcoidosis can cause hypercalcemia (via excess 1,25-dihydroxyvitamin D) and metastatic calcification.",
          "3": "Multiple myeloma causes hypercalcemia from osteolytic bone resorption rather than classic dystrophic calcification of necrotic tissue."
        }
      },
      {
        "id": "mecee2020-q148",
        "subject": "Pathology",
        "stem": "Patient having intense itching and jaundice is found to be positive for anti-mitochondrial antibodies. What is the most likely diagnosis in this case?",
        "options": [
          "Primary biliary cholangitis",
          "Primary biliary cirrhosis",
          "Primary sclerosing cholangitis",
          "Dermatomyositis"
        ],
        "correctIndex": 0,
        "explanation": "Cholestatic pruritus/jaundice with anti-mitochondrial antibodies (AMA) is characteristic of primary biliary cholangitis (historically termed primary biliary cirrhosis).",
        "distractors": {
          "1": "Older nomenclature for the same condition; Primary biliary cholangitis is the modern term keyed here.",
          "2": "Primary sclerosing cholangitis involves stricturing of intra- and extrahepatic bile ducts (often with IBD and p-ANCA rather than AMA).",
          "3": "Dermatomyositis is an inflammatory myopathy with characteristic skin rashes, not AMA-positive cholestatic liver disease."
        }
      },
      {
        "id": "mecee2020-q149",
        "subject": "Pathology",
        "stem": "What is the main cause of coagulation inside the venous system in case of malignancy?",
        "options": [
          "Endothelial injury",
          "Due to blockage of blood vessels",
          "Invasion of the cancer cell to the vessel wall",
          "Release of pro-coagulants from cancer cells"
        ],
        "correctIndex": 3,
        "explanation": "Malignancy induces a hypercoagulable state (Trousseau phenomenon/cancer-associated thrombosis) largely through release of pro-coagulant factors (such as tissue factor and cancer procoagulant) by tumor cells.",
        "distractors": {
          "0": "While vascular/endothelial effects can contribute, tumor pro-coagulant release is a central mechanism of malignancy-associated thrombosis.",
          "1": "Mechanical vessel compression/occlusion is distinct from systemic pro-coagulant-driven venous thromboembolism.",
          "2": "Direct tumor invasion into veins occurs in specific tumors, whereas pro-coagulant release drives systemic venous thrombosis."
        }
      },
      {
        "id": "mecee2020-q150",
        "subject": "Pharmacology",
        "stem": "P- Drugs means",
        "options": [
          "Personal drug",
          "Particular drug",
          "Private drug",
          "Patient drug"
        ],
        "correctIndex": 0,
        "explanation": "In WHO pharmacology teaching, P-drugs ('personal drugs') are the priority medicines a clinician chooses for a given indication based on efficacy, safety, suitability, and cost.",
        "distractors": {
          "1": "Not the standard WHO term.",
          "2": "Not the standard WHO term.",
          "3": "Not the standard WHO term."
        }
      },
      {
        "id": "mecee2020-q151",
        "subject": "Pharmacology",
        "stem": "The drug of choice in case of postural hypotension is",
        "options": [
          "Clonidine",
          "Propranolol",
          "Fludrocortisone",
          "Phenylephrine"
        ],
        "correctIndex": 2,
        "explanation": "Fludrocortisone increases renal sodium/water retention and expands intravascular volume to treat orthostatic/postural hypotension.",
        "distractors": {
          "0": "Clonidine is a central alpha-2 agonist that lowers blood pressure/sympathetic outflow and can worsen hypotension.",
          "1": "Propranolol is a beta-blocker that can lower blood pressure.",
          "3": "Phenylephrine is an alpha-1 agonist used intravenously for acute hypotension rather than standard oral management keyed here."
        }
      },
      {
        "id": "mecee2020-q152",
        "subject": "Pharmacology",
        "stem": "Which of the following is the side effect of salbutamol",
        "options": [
          "Hyperkalemia",
          "Hypoglycemia",
          "Tumor",
          "Tachycardia"
        ],
        "correctIndex": 3,
        "explanation": "Beta-2 adrenergic stimulation commonly causes tachycardia, tremor, nervousness, and hypokalemia.",
        "distractors": {
          "0": "Beta-2 agonists drive potassium into cells, causing hypokalemia, not hyperkalemia.",
          "1": "Beta-2 stimulation promotes glycogenolysis/gluconeogenesis, tending to raise rather than lower blood glucose.",
          "2": "Salbutamol is not a carcinogen/tumor cause."
        }
      },
      {
        "id": "mecee2020-q153",
        "subject": "Pharmacology",
        "stem": "Digoxin toxicity can be precipitated by",
        "options": [
          "Hypokalemia",
          "Hyperkalemia",
          "Hyperglycemia",
          "Hypercalcemia"
        ],
        "correctIndex": 0,
        "explanation": "Hypokalemia reduces competition for potassium binding on Na+/K+-ATPase, enhancing digoxin binding and precipitating arrhythmias/toxicity.",
        "distractors": {
          "1": "Hyperkalemia inhibits digoxin binding to Na+/K+-ATPase (and severe hyperkalemia is a feature of acute massive overdose).",
          "2": "Hyperglycemia is not a classic precipitant of digoxin toxicity.",
          "3": "Hypercalcemia also sensitizes the myocardium to digitalis, though hypokalemia is the classic answer here."
        }
      },
      {
        "id": "mecee2020-q154",
        "subject": "Pharmacology",
        "stem": "Atropine and diphenoxylate are used in combination because of",
        "options": [
          "To decrease its abuse",
          "To ameliorate its side effects",
          "To potentiate its action",
          "To increase its onset of action"
        ],
        "correctIndex": 0,
        "explanation": "Diphenoxylate is an opioid agonist; a sub-therapeutic dose of atropine is added in combination products to cause unpleasant anticholinergic side effects if taken in high doses, deterring abuse.",
        "distractors": {
          "1": "The combination is designed to deter misuse/abuse rather than improve the drug's own therapeutic tolerability at standard doses.",
          "2": "Atropine is not added to boost antidiarrheal efficacy.",
          "3": "Atropine does not speed up the antidiarrheal onset of diphenoxylate."
        }
      },
      {
        "id": "mecee2020-q155",
        "subject": "Pharmacology",
        "stem": "According to FDA Drug Risk Classification, if there are no adequate studies in pregnant women, animal studies lack or have shown an adverse effect on the fetus. It falls under which risk category?",
        "options": [
          "Category A",
          "Category B",
          "Category C",
          "Category D"
        ],
        "correctIndex": 2,
        "explanation": "Under the legacy FDA letter categories, Category C applies when animal reproduction studies have shown an adverse effect on the fetus and there are no adequate/well-controlled human studies—or when no animal/human studies are available.",
        "distractors": {
          "0": "Category A requires adequate, well-controlled human studies failing to demonstrate risk to the fetus.",
          "1": "Category B applies when animal studies show no fetal risk (without adequate human studies) or when animal adverse effects were not confirmed in adequate controlled human studies.",
          "3": "Category D indicates positive evidence of human fetal risk."
        }
      },
      {
        "id": "mecee2020-q156",
        "subject": "Pharmacology",
        "stem": "Which of the following drug is given prophylactically before giving Cisplatin?",
        "options": [
          "Folinic acid",
          "Folic acid",
          "Ondansetron",
          "Mesna"
        ],
        "correctIndex": 2,
        "explanation": "Ondansetron (a 5-HT3 receptor antagonist) is standard antiemetic prophylaxis given before highly emetogenic chemotherapy such as cisplatin.",
        "distractors": {
          "0": "Folinic acid (leucovorin) is used with methotrexate ('leucovorin rescue') or to modulate 5-fluorouracil.",
          "1": "Folic acid is not the standard prophylaxis before cisplatin.",
          "3": "Mesna prevents hemorrhagic cystitis associated with ifosfamide and cyclophosphamide, not cisplatin."
        }
      },
      {
        "id": "mecee2020-q157",
        "subject": "Pharmacology",
        "stem": "Angiotensin-converting enzyme inhibitors cause cough by increasing the level of?",
        "options": [
          "Serotonin",
          "Bradykinin",
          "Histamine",
          "Acetylcholine"
        ],
        "correctIndex": 1,
        "explanation": "ACE (kininase II) normally degrades bradykinin and substance P; ACE inhibitors increase bradykinin (and substance P/prostaglandins) in the upper respiratory tract, causing a dry cough.",
        "distractors": {
          "0": "Serotonin is not the mediator of ACE-inhibitor cough.",
          "2": "Histamine is not the primary mechanism of ACE-inhibitor dry cough.",
          "3": "Acetylcholine is not the mediator of ACE-inhibitor cough."
        }
      },
      {
        "id": "mecee2020-q158",
        "subject": "Pharmacology",
        "stem": "Which of the following functions does cyclosporine A primarily inhibit?",
        "options": [
          "Macrophage function",
          "Antibody production",
          "Interleukin 1 production",
          "Interleukin 2 production"
        ],
        "correctIndex": 3,
        "explanation": "Cyclosporine binds cyclophilin and inhibits calcineurin, preventing NFAT dephosphorylation and nuclear translocation, which primarily blocks interleukin-2 (IL-2) transcription and T-cell proliferation.",
        "distractors": {
          "0": "Its primary molecular target is T-cell calcineurin/IL-2 signaling rather than macrophage phagocytosis.",
          "1": "B-cell antibody reduction is secondary to reduced T-cell help rather than the primary direct target.",
          "2": "IL-1 is produced largely by monocytes/macrophages, whereas cyclosporine classically inhibits T-cell IL-2 production."
        }
      },
      {
        "id": "mecee2020-q159",
        "subject": "Pharmacology",
        "stem": "Which of the following is true about the nature of Beta receptors?",
        "options": [
          "cAMP receptor",
          "Gi receptor",
          "Gq receptor",
          "Gs protein"
        ],
        "correctIndex": 3,
        "explanation": "Beta-adrenergic receptors (beta-1, beta-2, beta-3) couple to Gs (stimulatory G-protein), activating adenylyl cyclase to increase intracellular cAMP and PKA activity.",
        "distractors": {
          "0": "cAMP is a second messenger, not the receptor protein itself.",
          "1": "Gi (inhibitory) couples to receptors such as alpha-2 adrenergic or M2 muscarinic receptors to decrease cAMP.",
          "2": "Gq couples to receptors such as alpha-1 adrenergic, M1/M3 muscarinic, or H1 receptors to activate phospholipase C."
        }
      },
      {
        "id": "mecee2020-q160",
        "subject": "Pharmacology",
        "stem": "Which of the following is an analog of Hypoxanthine",
        "options": [
          "Allopurinol",
          "Ribose sugar",
          "Xanthine oxidase",
          "Ornithine"
        ],
        "correctIndex": 0,
        "explanation": "Allopurinol is a structural isomer/analog of hypoxanthine that inhibits xanthine oxidase (and is converted to oxypurinol).",
        "distractors": {
          "1": "Ribose is a pentose sugar, not a hypoxanthine purine analog.",
          "2": "Xanthine oxidase is the enzyme inhibited, not a hypoxanthine analog.",
          "3": "Ornithine is a non-proteinogenic amino acid in the urea cycle."
        }
      },
      {
        "id": "mecee2020-q161",
        "subject": "Biochemistry",
        "stem": "Which is the non-protein part of rhodopsin?",
        "options": [
          "Retinol",
          "Retinal",
          "Carotene",
          "Repsin"
        ],
        "correctIndex": 1,
        "explanation": "Rhodopsin consists of the protein opsin bound to the light-sensitive chromophore 11-cis-retinal (the aldehyde form of vitamin A).",
        "distractors": {
          "0": "Retinol is the alcohol form of vitamin A; the chromophore bound to opsin in rhodopsin is retinal.",
          "2": "Beta-carotene is a provitamin A carotenoid precursor.",
          "3": "'Repsin' is not the chromophore of rhodopsin."
        }
      },
      {
        "id": "mecee2020-q162",
        "subject": "Biochemistry",
        "stem": "Which one of the following is used as the template for PCR?",
        "options": [
          "Double-stranded DNA",
          "Single-stranded DNA",
          "RNA",
          "Protein"
        ],
        "correctIndex": 0,
        "explanation": "Standard polymerase chain reaction (PCR) uses double-stranded DNA (denaturing the two strands upon heating so primers anneal to each strand and DNA polymerase extends them).",
        "distractors": {
          "1": "Double-stranded DNA is the standard starting template in PCR (which separates into single strands during denaturation).",
          "2": "RNA requires reverse transcription to cDNA first (RT-PCR) before standard DNA amplification.",
          "3": "PCR amplifies nucleic acids (DNA), not proteins."
        }
      },
      {
        "id": "mecee2020-q163",
        "subject": "Biochemistry",
        "stem": "Which is the earliest manifestation seen in carnitine defect?",
        "options": [
          "Hypoketotic hypoglycemia",
          "Liver disease",
          "Cardiomyopathy",
          "Skeletal myopathy"
        ],
        "correctIndex": 0,
        "explanation": "Carnitine shuttles long-chain fatty acids into mitochondria for beta-oxidation; deficiency impairs fatty acid oxidation and ketogenesis during fasting/stress, causing hypoketotic hypoglycemia.",
        "distractors": {
          "1": "Hepatic steatosis/dysfunction can occur with impaired fatty acid oxidation, while hypoketotic hypoglycemia is a classic early metabolic presentation during fasting.",
          "2": "Cardiomyopathy can develop over time in chronic carnitine/LCFA oxidation defects.",
          "3": "Skeletal myopathy/weakness is a chronic/muscular manifestation rather than the classic acute fasting metabolic presentation."
        }
      },
      {
        "id": "mecee2020-q164",
        "subject": "Biochemistry",
        "stem": "Which one of the following is a hereditary amino acids metabolism defect?",
        "options": [
          "Branched chain aminoaciduria",
          "Phenylketonuria",
          "Albinism",
          "Homocystinuria"
        ],
        "correctIndex": 1,
        "explanation": "Phenylketonuria (PKU) is a classic autosomal recessive disorder of phenylalanine (amino acid) metabolism, typically due to phenylalanine hydroxylase deficiency.",
        "distractors": {
          "0": "Branched-chain aminoaciduria (e.g., maple syrup urine disease) also involves branched-chain amino acids, with PKU being the classic example here.",
          "2": "Oculocutaneous albinism involves melanin synthesis/tyrosinase pathways.",
          "3": "Homocystinuria also involves methionine/homocysteine amino acid metabolism, though PKU is the primary textbook answer here."
        }
      },
      {
        "id": "mecee2020-q165",
        "subject": "Biochemistry",
        "stem": "Accumulation of Homogentisic acid is seen in",
        "options": [
          "Phenylketonuria",
          "Homocystinuria",
          "Alkaptonuria",
          "Maple syrup urine disease"
        ],
        "correctIndex": 2,
        "explanation": "Alkaptonuria is caused by deficiency of homogentisate 1,2-dioxygenase in the tyrosine degradation pathway, leading to accumulation and excretion of homogentisic acid.",
        "distractors": {
          "0": "PKU involves phenylalanine hydroxylase deficiency.",
          "1": "Homocystinuria involves homocysteine/methionine metabolism.",
          "3": "Maple syrup urine disease involves branched-chain ketoacid dehydrogenase."
        }
      },
      {
        "id": "mecee2020-q166",
        "subject": "Biochemistry",
        "stem": "Which of the Vitamin is toxic to the liver",
        "options": [
          "Vitamin B1",
          "Vitamin B2",
          "Vitamin B3",
          "Vitamin D"
        ],
        "correctIndex": 2,
        "explanation": "Pharmacologic doses of Vitamin B3 (niacin)—especially sustained-release formulations—can cause hepatotoxicity.",
        "distractors": {
          "0": "Thiamine (B1) has a wide safety margin with minimal direct hepatotoxicity.",
          "1": "Riboflavin (B2) is water-soluble and rarely causes liver toxicity.",
          "3": "Vitamin D hypervitaminosis causes hypercalcemia and calcinosis rather than direct hepatotoxicity as its hallmark."
        }
      },
      {
        "id": "mecee2020-q167",
        "subject": "Biochemistry",
        "stem": "True about proofreading of DNA is.",
        "options": [
          "5' to 3' exonuclease activity",
          "3' to 5' exonuclease activity",
          "5' to 3' endonuclease activity",
          "3' to 5' endonuclease activity"
        ],
        "correctIndex": 1,
        "explanation": "DNA polymerases perform proofreading via 3' to 5' exonuclease activity, backing up to excise a misincorporated nucleotide at the 3' growing end.",
        "distractors": {
          "0": "5' to 3' exonuclease activity removes RNA primers/nick translation, not the main proofreading activity.",
          "2": "Proofreading is an exonuclease function, not endonuclease cleavage.",
          "3": "Proofreading is 3' to 5' exonuclease activity."
        }
      },
      {
        "id": "mecee2020-q168",
        "subject": "Microbiology",
        "stem": "Infection with which organism is used to differentiate between T cell and B cell infection",
        "options": [
          "Neisseria gonorrhoeae",
          "Pneumocystis jiroveci",
          "Herpes zoster",
          "Mycobacterium tuberculosis"
        ],
        "correctIndex": 1,
        "explanation": "Pneumocystis jirovecii is a classic opportunistic infection of T-cell (cell-mediated) deficiency (such as advanced HIV/CD4 depletion), distinguishing cellular immunodeficiency from humoral/B-cell defects.",
        "distractors": {
          "0": "Neisseria gonorrhoeae (especially disseminated) is classically linked to terminal complement deficiencies (C5–C9).",
          "2": "Herpes zoster reactivation reflects waning cell-mediated immunity rather than serving as the classic primary T- vs. B-cell test organism.",
          "3": "Mycobacterium tuberculosis involves cell-mediated immunity, with P. jirovecii commonly used in immunology questions for T-cell deficiency."
        }
      },
      {
        "id": "mecee2020-q169",
        "subject": "Microbiology",
        "stem": "Drug of choice for Brucella is?",
        "options": [
          "Tetracycline",
          "Chloramphenicol",
          "Azithromycin",
          "Ampicillin"
        ],
        "correctIndex": 0,
        "explanation": "Tetracyclines (specifically doxycycline, in combination regimens such as doxycycline + rifampin or streptomycin) form the backbone of treatment for Brucella infections.",
        "distractors": {
          "1": "Chloramphenicol is not a preferred first-line agent for brucellosis.",
          "2": "Azithromycin is not first-line therapy for brucellosis.",
          "3": "Penicillins/ampicillin alone are not standard first-line therapy for brucellosis."
        }
      },
      {
        "id": "mecee2020-q170",
        "subject": "Microbiology",
        "stem": "Which of the following Mollicutes has the characteristic 'fried egg' appearance on suitable agar media within 5–7 days of incubation?",
        "options": [
          "Mycoplasma fermentans",
          "Mycoplasma orale",
          "Mycoplasma hominis",
          "Mycoplasma pneumoniae"
        ],
        "correctIndex": 2,
        "explanation": "Mycoplasma hominis characteristically forms 'fried egg' colonies on agar media within ~2–7 days of incubation.",
        "distractors": {
          "0": "M. fermentans is less commonly tested as the classic answer compared with M. hominis.",
          "1": "M. orale is a commensal oral mycoplasma rather than the classic organism tested here.",
          "3": "M. pneumoniae typically grows slowly (often 1–3 weeks) with small mulberry/granular colonies rather than a classic large fried-egg colony."
        }
      },
      {
        "id": "mecee2020-q171",
        "subject": "Microbiology",
        "stem": "WHO declared pandemic to a disease caused by which virus in the year of 2020 A.D.?",
        "options": [
          "Influenza A",
          "Parainfluenza",
          "SARS COV-2",
          "COVID-19"
        ],
        "correctIndex": 2,
        "explanation": "SARS-CoV-2 is the coronavirus causing the COVID-19 pandemic declared by the WHO in 2020.",
        "distractors": {
          "0": "Influenza A (H1N1) caused the 2009 pandemic, not the 2020 pandemic.",
          "1": "Parainfluenza causes respiratory infections/croup, not the 2020 pandemic.",
          "3": "COVID-19 is the disease caused by the virus, whereas the question asks which virus causes it."
        }
      },
      {
        "id": "mecee2020-q172",
        "subject": "Microbiology",
        "stem": "HIV-positive case present with mild fever and dry cough for two weeks duration. On chest X-ray, there is bilateral ground-glass opacity with pulmonary infiltrates. The most likely organism responsible for this case is",
        "options": [
          "Pneumocystis carini",
          "Mycobacterium tuberculosis",
          "Herpes simplex",
          "Klebsiella pneumoniae"
        ],
        "correctIndex": 0,
        "explanation": "Subacute fever, dry cough, and bilateral interstitial/ground-glass infiltrates in an HIV-positive patient are classic for Pneumocystis jirovecii (historically P. carinii) pneumonia (PJP).",
        "distractors": {
          "1": "Tuberculosis more commonly causes subacute/chronic constitutional symptoms, cavitary/upper-lobe or miliary/adenopathy patterns rather than classic diffuse ground-glass PJP.",
          "2": "HSV is an uncommon cause of diffuse ground-glass pneumonia in HIV compared with Pneumocystis.",
          "3": "Klebsiella causes acute bacterial lobar/necrotizing pneumonia rather than classic subacute bilateral ground-glass infiltrates."
        }
      },
      {
        "id": "mecee2020-q173",
        "subject": "Microbiology",
        "stem": "The patient developed a fever for three days; he had not started any antibiotics yet. You suspect this is a case of enteric fever. To confirm your diagnosis, which investigation will you order?",
        "options": [
          "Blood culture",
          "Widal test",
          "Stool culture",
          "Urine culture"
        ],
        "correctIndex": 0,
        "explanation": "During the first week of enteric fever (before antibiotics are started), blood culture has the highest diagnostic yield (~60–80%) and confirms the diagnosis by isolating Salmonella Typhi or Paratyphi.",
        "distractors": {
          "1": "The Widal test has limited sensitivity and specificity in endemic areas and is less reliable early in the first week.",
          "2": "Stool culture yield is higher later in the course (around the 2nd–3rd week) than in the first 3 days.",
          "3": "Urine culture has lower yield than blood culture in early enteric fever."
        }
      },
      {
        "id": "mecee2020-q174",
        "subject": "Microbiology",
        "stem": "The drug of choice for clostridium difficile infection is:",
        "options": [
          "Metronidazole",
          "Chloramphenicol",
          "Ampicillin",
          "Clindamycin"
        ],
        "correctIndex": 0,
        "explanation": "Metronidazole is the intended answer in this exam's key (and historically used for mild-to-moderate CDI when oral vancomycin/fidaxomicin are unavailable).",
        "distractors": {
          "1": "Chloramphenicol is not a treatment for C. difficile infection.",
          "2": "Ampicillin can disrupt gut flora and trigger C. difficile infection rather than treat it.",
          "3": "Clindamycin is a classic antibiotic precipitant of C. difficile colitis."
        }
      },
      {
        "id": "mecee2020-q175",
        "subject": "Microbiology",
        "stem": "The patient presented 14 hours after ingestion of food in a restaurant with complaints of vomiting and non-bloody diarrhea. What is the least likely responsible causative organism for this case?",
        "options": [
          "Staphylococcus",
          "Shigella",
          "Clostridium perfringens",
          "Bacillus cereus"
        ],
        "correctIndex": 0,
        "explanation": "Staphylococcus aureus preformed enterotoxin food poisoning classically presents much sooner (~1–6 hours after eating) with vomiting as the predominant early feature rather than at 14 hours.",
        "distractors": {
          "1": "Shigella typically causes bloody/inflammatory diarrhea (dysentery) rather than simple non-bloody food poisoning.",
          "2": "Clostridium perfringens food poisoning classically occurs ~8–16 hours after eating contaminated meat/gravy.",
          "3": "Bacillus cereus can cause emetic or diarrheal food poisoning."
        }
      },
      {
        "id": "mecee2020-q176",
        "subject": "Community Medicine",
        "stem": "Chi-square value 2.7, degree of difference 1. What is the P-value?",
        "options": [
          "0.1",
          "0.01",
          "> 0.05",
          "< 0.05"
        ],
        "correctIndex": 2,
        "explanation": "For 1 degree of freedom (df = 1), the critical chi-square value for p = 0.05 is 3.84; because 2.7 < 3.84, the p-value is > 0.05.",
        "distractors": {
          "0": "> 0.05 is the standard statistical conclusion for non-significance at alpha = 0.05.",
          "1": "p = 0.01 at df = 1 requires chi-square ~6.63.",
          "3": "p < 0.05 at df = 1 requires chi-square > 3.84."
        }
      },
      {
        "id": "mecee2020-q177",
        "subject": "Community Medicine",
        "stem": "What is the method of finding a known case in an apparently healthy individual?",
        "options": [
          "Screening",
          "Monitoring",
          "Surveillance",
          "Case finding tools"
        ],
        "correctIndex": 0,
        "explanation": "Screening is the presumptive identification of unrecognized disease or defect in apparently healthy individuals using rapid tests, examinations, or other procedures.",
        "distractors": {
          "1": "Monitoring involves ongoing performance/implementation tracking of health programs or interventions.",
          "2": "Surveillance is the systematic, ongoing collection, analysis, and interpretation of health data for public health action.",
          "3": "'Case finding tools' is not the standard epidemiological term for population screening of apparently healthy individuals."
        }
      },
      {
        "id": "mecee2020-q178",
        "subject": "Community Medicine",
        "stem": "What is the recommended minimum number of antenatal care visits according to WHO's 2016 ANC Model",
        "options": [
          "2",
          "4",
          "8",
          "12"
        ],
        "correctIndex": 2,
        "explanation": "The 2016 WHO Antenatal Care Model increased the recommended minimum number of ANC contacts from 4 to 8 contacts.",
        "distractors": {
          "0": "Two visits is far below WHO recommendations.",
          "1": "Four visits was the older focused ANC model prior to the 2016 update to 8 contacts.",
          "3": "Twelve is not the WHO 2016 minimum contact recommendation."
        }
      },
      {
        "id": "mecee2020-q179",
        "subject": "Community Medicine",
        "stem": "According to the national immunization schedule of Nepal, the vaccine to be given to a child at the age of 9 months are",
        "options": [
          "Hepatitis B, Hemophilus influenza, Pneumococcal",
          "Diphtheria, Pertussis, Tetanus",
          "Measles, Rubella, Pneumococcal",
          "Measles, Rubella"
        ],
        "correctIndex": 2,
        "explanation": "At 9 months in Nepal's National Immunization Schedule, children receive Measles-Rubella (MR-1) and the third dose of Pneumococcal conjugate vaccine (PCV-3).",
        "distractors": {
          "0": "HepB and Hib are given earlier as part of the pentavalent series (6, 10, and 14 weeks).",
          "1": "DPT/pentavalent primary doses are given earlier in infancy (6, 10, 14 weeks).",
          "3": "Omits PCV-3, which is also scheduled at 9 months in Nepal's schedule."
        }
      },
      {
        "id": "mecee2020-q180",
        "subject": "Community Medicine",
        "stem": "Decrease in the incidence of a disease to a level where it ceases to be a public health problem is:",
        "options": [
          "Control",
          "Elimination",
          "Eradication",
          "Surveillance"
        ],
        "correctIndex": 1,
        "explanation": "Elimination reduces incidence of a specified disease in a defined geographic area to a level where it ceases to be a public health problem.",
        "distractors": {
          "0": "Control reduces disease frequency/burden to a locally acceptable level through ongoing intervention, without necessarily ceasing to be a public health problem.",
          "2": "Eradication means permanent global reduction to zero incidence of the infectious agent.",
          "3": "Surveillance is ongoing data collection and analysis, not a reduction in disease incidence."
        }
      },
      {
        "id": "mecee2020-q181",
        "subject": "Community Medicine",
        "stem": "What will be the contraceptive method of choice for newly married women with uncontrolled diabetes and a history of liver disease and atherosclerosis?",
        "options": [
          "Barrier method",
          "Oral contraceptive pills",
          "Progesterone only pill",
          "IUDS"
        ],
        "correctIndex": 0,
        "explanation": "With uncontrolled diabetes with vascular disease/atherosclerosis and liver disease, a barrier method provides a safe, hormone-free option without systemic metabolic/hepatic contraindications.",
        "distractors": {
          "1": "Combined oral contraceptives are generally avoided/contraindicated in vascular disease/atherosclerosis and severe/active liver disease.",
          "2": "Progestin-only pills undergo hepatic metabolism and are not the option keyed here.",
          "3": "Barrier method is the specific answer keyed in this exam set."
        }
      },
      {
        "id": "mecee2020-q182",
        "subject": "Community Medicine",
        "stem": "Which of the following is used to plot the patient's systolic blood pressure over a period of time?",
        "options": [
          "Line diagram",
          "Bar diagram",
          "Histogram",
          "Pictogram"
        ],
        "correctIndex": 0,
        "explanation": "A line diagram (line graph) is ideal for displaying continuous numerical trends—such as a patient's systolic blood pressure—over time.",
        "distractors": {
          "1": "Bar charts compare discrete categories rather than continuous time-series trends.",
          "2": "Histograms show frequency distributions of continuous quantitative data across intervals.",
          "3": "Pictograms use icons/symbols to represent quantities visually."
        }
      },
      {
        "id": "mecee2020-q183",
        "subject": "Community Medicine",
        "stem": "The most effective way to control COVID 19 disease globally is",
        "options": [
          "Isolation and quarantine of cases",
          "Vaccination",
          "Early case detection",
          "Management of cases"
        ],
        "correctIndex": 1,
        "explanation": "At a population and global level, widespread vaccination provides the most effective scalable protection against severe disease, hospitalization, death, and transmission waves.",
        "distractors": {
          "0": "Isolation and quarantine help contain transmission clusters, but population-level immunity via vaccination is key for long-term global control.",
          "2": "Testing/early detection supports containment but does not build broad population immunity on its own.",
          "3": "Clinical case management reduces mortality in sick individuals rather than preventing transmission globally."
        }
      },
      {
        "id": "mecee2020-q184",
        "subject": "Community Medicine",
        "stem": "The parameters of sensitivity and specificity are used for assessing:",
        "options": [
          "Criterion validity",
          "Construct validity",
          "Discriminant validity",
          "Content validity"
        ],
        "correctIndex": 0,
        "explanation": "Criterion validity evaluates how well a test/measure corresponds with a reference ('gold standard') criterion—quantified for diagnostic tests using sensitivity and specificity.",
        "distractors": {
          "1": "Construct validity assesses whether a test measures the theoretical construct it claims to measure.",
          "2": "Discriminant validity shows that a measure does not correlate strongly with unrelated constructs.",
          "3": "Content validity assesses whether test items adequately cover the domain of interest."
        }
      },
      {
        "id": "mecee2020-q185",
        "subject": "Psychiatry",
        "stem": "What is the Intelligence Quotient (IQ) for mild mental retardation?",
        "options": [
          "< 20",
          "21-34",
          "35-49",
          "50-69"
        ],
        "correctIndex": 3,
        "explanation": "In traditional IQ-banded classifications (such as ICD-10), mild intellectual disability/mental retardation corresponds to an IQ of roughly 50–69.",
        "distractors": {
          "0": "IQ < 20 corresponds to profound mental retardation.",
          "1": "IQ ~20–34 corresponds to severe mental retardation.",
          "2": "IQ ~35–49 corresponds to moderate mental retardation."
        }
      },
      {
        "id": "mecee2020-q186",
        "subject": "Forensic Medicine",
        "stem": "Rigor mortis has first seen in which organ",
        "options": [
          "Heart muscle",
          "Right iliac fossa",
          "Inferior surface of liver",
          "Lower limbs"
        ],
        "correctIndex": 0,
        "explanation": "In forensic medicine, rigor mortis develops first in involuntary smooth/cardiac muscle—classically the heart muscle.",
        "distractors": {
          "1": "Right iliac fossa is a classic site where postmortem green discoloration (putrefaction) first appears, not rigor mortis.",
          "2": "Not the classic site of initial rigor mortis onset.",
          "3": "Voluntary muscles of the lower limbs stiffen later in the sequence."
        }
      },
      {
        "id": "mecee2020-q187",
        "subject": "Forensic Medicine",
        "stem": "The main cause of death in Road Traffic accidents is",
        "options": [
          "Head injury",
          "Abdominal injury",
          "Pulmonary contusion",
          "Pelvic fracture"
        ],
        "correctIndex": 0,
        "explanation": "Head injury (traumatic brain injury) is the leading cause of death in road traffic accidents.",
        "distractors": {
          "1": "Intra-abdominal hemorrhage is a major cause of trauma mortality, behind head injury.",
          "2": "Pulmonary contusion can contribute to thoracic trauma mortality, but head injury is #1 overall.",
          "3": "Pelvic fractures can cause severe hemorrhage, but head injury remains the leading cause of RTA deaths."
        }
      },
      {
        "id": "mecee2020-q188",
        "subject": "Forensic Medicine",
        "stem": "Primary impact injury (1°) most commonly seen in:",
        "options": [
          "Head",
          "Thorax",
          "Legs",
          "Abdomen"
        ],
        "correctIndex": 2,
        "explanation": "In a standing pedestrian struck by a vehicle (RTA), the bumper/front fender typically strikes the legs first, making the lower legs the most common site of primary impact injury.",
        "distractors": {
          "0": "Head injuries often occur as secondary impact (striking the hood/windshield) or secondary ground impact.",
          "1": "Thorax is less commonly the primary bumper strike point than the legs in a standing pedestrian.",
          "3": "Abdomen is less commonly the initial bumper impact site than the lower extremities."
        }
      },
      {
        "id": "mecee2020-q189",
        "subject": "Forensic Medicine",
        "stem": "Which is the most dangerous pathway during electrocution",
        "options": [
          "Right hand to left hand",
          "Left hand to the left leg",
          "Left hand to right hand",
          "Right hand to the right leg"
        ],
        "correctIndex": 1,
        "explanation": "Current passing from left hand to left leg passes through the thorax/heart region, carrying high risk of ventricular fibrillation or cardiac arrest.",
        "distractors": {
          "0": "B is listed as the intended answer in this key.",
          "2": "B is listed as the intended answer in this key.",
          "3": "Right hand to right leg carries lower direct cardiac exposure than pathways passing through the left side/thorax."
        }
      },
      {
        "id": "mecee2020-q190",
        "subject": "Forensic Medicine",
        "stem": "An Elderly man died due to myocardial infarction due to coronary atherosclerosis. In this case, atherosclerosis is?",
        "options": [
          "Cause of death",
          "Mechanism of death",
          "Manner of death",
          "Unnatural death"
        ],
        "correctIndex": 0,
        "explanation": "In forensic pathology, coronary atherosclerosis is the underlying disease/cause of death leading to myocardial infarction.",
        "distractors": {
          "1": "The physiologic derangement (such as arrhythmia or cardiogenic shock/MI) is the mechanism of death.",
          "2": "Manner of death classifies deaths into natural, accident, suicide, homicide, or undetermined (here, natural).",
          "3": "Death from atherosclerotic heart disease is natural, not unnatural."
        }
      },
      {
        "id": "mecee2020-q191",
        "subject": "Community Medicine",
        "stem": "In a government program of 2016 in rural districts, weekly iron tablets were given to the Adolescent girls on a bi-annual basis for three months. According to this program, what is the total no. of iron tablets supplemented in a year?",
        "options": [
          "13",
          "26",
          "52",
          "104"
        ],
        "correctIndex": 1,
        "explanation": "Three months (~13 weeks) of weekly supplementation equals 13 tablets per cycle; given bi-annually (twice a year), 13 x 2 = 26 tablets per year.",
        "distractors": {
          "0": "13 tablets is for a single 3-month cycle, not twice a year.",
          "2": "52 would be weekly for an entire 52-week year.",
          "3": "104 would be twice weekly for a full year."
        }
      },
      {
        "id": "mecee2020-q192",
        "subject": "Forensic Medicine",
        "stem": "If the registered medical practitioner is accused of medical negligence, compensation needs to be paid to the suffering party is determined by?",
        "options": [
          "Chief district officer",
          "Consumer welfare protection forum",
          "Nepal medical council",
          "Nepal medical association"
        ],
        "correctIndex": 2,
        "explanation": "In this Nepal medical exam context, the Nepal Medical Council is the primary medical regulatory body tested for registered medical practitioners.",
        "distractors": {
          "0": "The Chief District Officer (CDO) is an executive district administrator rather than the medical regulatory authority.",
          "1": "Not the primary medical practitioner regulatory body tested here.",
          "3": "The Nepal Medical Association (NMA) is a professional association, not the statutory licensing/disciplinary council."
        }
      },
      {
        "id": "mecee2020-q193",
        "subject": "Forensic Medicine",
        "stem": "While breaking bad news, the patient suddenly starts crying. What will be your appropriate response in such a case?",
        "options": [
          "Give empathy to the patient",
          "Convince him not to cry",
          "Ignore and move to the next patient",
          "Call attendant and ask to give empathy"
        ],
        "correctIndex": 0,
        "explanation": "Allowing emotional expression and offering empathy (acknowledging feelings, sitting calmly, offering support) is core compassionate clinical communication when breaking bad news.",
        "distractors": {
          "1": "Telling a grieving patient not to cry invalidates their emotion.",
          "2": "Ignoring distress or rushing to the next patient is poor communication and harmful.",
          "3": "The clinician should directly provide empathetic support rather than deflecting to an attendant."
        }
      },
      {
        "id": "mecee2020-q194",
        "subject": "Pediatrics",
        "stem": "A mother brings her child to an OPD chamber. What will be the most appropriate step taken to restrain the child?",
        "options": [
          "Ask mother to hold child on lap and talk to mother",
          "Ask mother to keep child on table and proceed examination",
          "Give toys to children and talk to mother",
          "Ask mother to keep child on chair and talk to child"
        ],
        "correctIndex": 0,
        "explanation": "Having the mother hold the child comfortably on her lap while engaging/reassuring keeps the child secure and calm without traumatic physical restraint.",
        "distractors": {
          "1": "Placing a young child abruptly on an exam table can increase fear and fall risk.",
          "2": "Option A directly addresses gentle positioning/holding with the mother.",
          "3": "A young child on a chair alone may feel insecure or wiggly during examination."
        }
      },
      {
        "id": "mecee2020-q195",
        "subject": "Forensic Medicine",
        "stem": "While examining the breast of a rape victim, what is the most appropriate step taken during an examination?",
        "options": [
          "Take photographic images which is sufficient for proof",
          "Examine both breasts at once to complete examination in a short time",
          "Don't touch and press the nipple",
          "Examine both breasts one by one in the clockwise direction"
        ],
        "correctIndex": 3,
        "explanation": "Systematic, methodical examination of each breast (e.g., clockwise clock-face mapping) with proper consent and gentle technique ensures thorough clinical and medicolegal documentation.",
        "distractors": {
          "0": "Photographs alone are not a substitute for a thorough clinical/medicolegal examination.",
          "1": "Examining both breasts simultaneously is awkward and incomplete rather than systematic.",
          "2": "Appropriate examination includes gentle assessment when indicated and consented to."
        }
      },
      {
        "id": "mecee2020-q196",
        "subject": "Community Medicine",
        "stem": "Although mass chemoprophylaxis for filariasis is given to endemic places, it is still not in control in few districts because",
        "options": [
          "Mass chemoprophylaxis is ineffective in filariasis",
          "Filaria is seen in non-endemic area",
          "Data collection is not adequate",
          "People immigrates from another endemic area"
        ],
        "correctIndex": 3,
        "explanation": "Movement/migration of people from endemic areas (alongside coverage/compliance challenges) can reintroduce microfilaremia and sustain transmission in certain districts.",
        "distractors": {
          "0": "Mass drug administration (MDA) with antifilarial drugs is effective when high population coverage is achieved.",
          "1": "Lymphatic filariasis transmission occurs in endemic transmission zones.",
          "2": "Migration from endemic areas is the specific factor indicated by the key."
        }
      },
      {
        "id": "mecee2020-q197",
        "subject": "Community Medicine",
        "stem": "What is the most appropriate program conducted for Infection control at the regional level",
        "options": [
          "Make protocol to control nosocomial infections at each hospital",
          "Make a regional level program to control infection",
          "Conducting national-level surveillance and make a program to control infection",
          "Minimise the risks related to climate change and disasters"
        ],
        "correctIndex": 1,
        "explanation": "For regional-level infection control, establishing a coordinated regional infection control program aligns guidelines, resource sharing, and monitoring across regional healthcare facilities.",
        "distractors": {
          "0": "Individual hospital protocols operate at the facility level rather than the regional level.",
          "2": "National surveillance/programs operate at the national level.",
          "3": "Climate/disaster risk reduction addresses environmental hazards rather than a regional healthcare infection-control program."
        }
      },
      {
        "id": "mecee2020-q198",
        "subject": "Forensic Medicine",
        "stem": "Which one is of the following is not considered professional misconduct according to the Nepal Medical Council act?",
        "options": [
          "Sell sample drugs",
          "Attend conferences sponsored by pharmaceuticals",
          "Do private practice",
          "Adulterism"
        ],
        "correctIndex": 2,
        "explanation": "Engaging in lawful private practice is permitted for registered medical practitioners and is not by itself professional misconduct.",
        "distractors": {
          "0": "Selling physician sample drugs is unethical/improper under medical ethics/regulations.",
          "1": "Improper pharmaceutical sponsorship/inducements or conflicts of interest are scrutinized under professional conduct rules.",
          "3": "Immoral/unethical conduct involving patients or professional boundaries constitutes misconduct under medical council standards."
        }
      },
      {
        "id": "mecee2020-q199",
        "subject": "Community Medicine",
        "stem": "All of the following statements about Alcohol hand sanitizer are true except",
        "options": [
          "70% alcohol is used",
          "It can be substitute of handwashing in soiled hand",
          "Hand sanitizer is flammable and should be stored away from heat or flame.",
          "4 % chlorhexidine can be used"
        ],
        "correctIndex": 1,
        "explanation": "Alcohol-based hand rub is not a substitute when hands are visibly soiled or dirtied (or after C. difficile / spore exposure), where soap and water handwashing is required.",
        "distractors": {
          "0": "Alcohol concentrations around 60–80% (commonly ~70% ethanol/isopropanol) are effective antimicrobial rubs.",
          "2": "Alcohol hand sanitizers are flammable and must be kept away from flames, sparks, and heat sources.",
          "3": "Chlorhexidine (including 2–4% formulations) is used as an antiseptic agent (listed among the true choices here)."
        }
      },
      {
        "id": "mecee2020-q200",
        "subject": "Community Medicine",
        "stem": "What is the first step you do when the patient visits your OPD chamber?",
        "options": [
          "Lock the door as soon as the patient enters the chamber",
          "Ask presenting complaints as soon as patients enter the room",
          "Greet and introduce yourself",
          "Proceed to examination immediately"
        ],
        "correctIndex": 2,
        "explanation": "Greeting the patient warmly and introducing yourself establishes rapport, respect, and psychological safety at the start of an OPD consultation.",
        "distractors": {
          "0": "Locking the door immediately upon entry is inappropriate and unsafe in an OPD setting.",
          "1": "Jumping straight into interrogating complaints without greeting/rapport misses foundational bedside manner.",
          "3": "Examining a patient immediately before greeting, history-taking, and consent is clinically and ethically inappropriate."
        }
      }
    ]
  },
  {
    id: 'iom-2019',
    board: 'IOM',
    year: 2019,
    label: 'IOM 2019',
    questions: [
     {
      "id": "IOM2019-q1",
      "subject": "Anatomy",
      "stem": "Origin of microglia is:",
      "options": [
        "Ectoderm",
        "Neuroectoderm",
        "Mesenchyme",
        "Neural Crest"
      ],
      "correctIndex": 2,
      "explanation": "Microglia act as the resident macrophages of the central nervous system and arise from primitive mesodermal/mesenchymal yolk sac progenitors that migrate into the developing neural tube before vascularization completes.",
      "distractors": {
        "0": "Surface ectoderm forms epidermis and cutaneous appendages rather than CNS resident macrophages.",
        "1": "Neuroectoderm differentiates into neurons, astrocytes, and oligodendrocytes rather than microglia.",
        "3": "Neural crest gives rise to peripheral neurons, enteric ganglia, Schwann cells, and melanocytes rather than microglia."
      }
    },
    {
      "id": "IOM2019-q2",
      "subject": "Anatomy",
      "stem": "Which of the following is 3rd arch muscle?",
      "options": [
        "Stapedius",
        "Stylohyoid",
        "Stylopharyngeus",
        "Cricothyroid"
      ],
      "correctIndex": 2,
      "explanation": "Stylopharyngeus is the only muscle derived from the third pharyngeal arch mesoderm and receives motor innervation from the glossopharyngeal nerve (CN IX) to elevate the pharynx and larynx during swallowing.",
      "distractors": {
        "0": "Stapedius develops from the second pharyngeal arch and is innervated by the facial nerve (CN VII).",
        "1": "Stylohyoid develops from the second pharyngeal arch and is innervated by the facial nerve (CN VII).",
        "3": "Cricothyroid develops from the fourth pharyngeal arch and is innervated by the external laryngeal branch of the vagus nerve."
      }
    },
    {
      "id": "IOM2019-q3",
      "subject": "Anatomy",
      "stem": "Which of the following structure is present in deep perineal pouch?",
      "options": [
        "Bulbospongiosus muscle",
        "Sphincter urethrae",
        "Anal sphincter",
        "Vestibule"
      ],
      "correctIndex": 1,
      "explanation": "The deep perineal pouch in the urogenital triangle houses the external urethral sphincter (sphincter urethrae), deep transverse perineal muscle, membranous urethra, and bulbourethral glands (or greater vestibular glands in females).",
      "distractors": {
        "0": "Bulbospongiosus lies superficially within the superficial perineal pouch.",
        "2": "The external anal sphincter surrounds the anal canal in the anal triangle rather than the deep perineal pouch.",
        "3": "The vaginal vestibule is a superficial cleft between the labia minora external to the perineal pouches."
      }
    },
    {
      "id": "IOM2019-q4",
      "subject": "Anatomy",
      "stem": "Which of the following passes through thoracic inlet?",
      "options": [
        "Azygos vein",
        "Thoracic duct",
        "Aorta",
        "Sympathetic chain"
      ],
      "correctIndex": 1,
      "explanation": "The thoracic duct ascends from the posterior mediastinum through the superior thoracic aperture (thoracic inlet) into the lower neck before curving laterally to empty near the left brachiocephalic/subclavian venous junction.",
      "distractors": {
        "0": "The azygos vein arches over the root of the right lung inside the thorax to join the superior vena cava rather than traversing the thoracic inlet.",
        "2": "The aortic arch lies within the mediastinum below the thoracic inlet, sending its brachiocephalic, left common carotid, and left subclavian branches upward.",
        "3": "The thoracic sympathetic trunk runs paravertebrally along the posterior thoracic wall rather than crossing the thoracic inlet."
      }
    },
    {
      "id": "IOM2019-q5",
      "subject": "Anatomy",
      "stem": "Stereocilia is present in:",
      "options": [
        "Trachea",
        "Esophagus",
        "Vas deferens",
        "Seminiferous tubule"
      ],
      "correctIndex": 2,
      "explanation": "Long, non-motile stereocilia (specialized actin-rich microvilli involved in fluid resorption and luminal sensing) line the pseudostratified columnar epithelium of the ductus (vas) deferens and epididymis.",
      "distractors": {
        "0": "The trachea is lined by pseudostratified ciliated columnar epithelium containing true motile cilia and goblet cells.",
        "1": "The esophagus is lined by non-keratinized stratified squamous epithelium adapted for mechanical abrasion from food.",
        "3": "Seminiferous tubules contain Sertoli cells and germ cells undergoing spermatogenesis rather than stereociliated columnar lining cells."
      }
    },
    {
      "id": "IOM2019-q6",
      "subject": "Anatomy",
      "stem": "Purkinje fiber is present in:",
      "options": [
        "Precentral gyrus",
        "Post central gyrus",
        "Cerebellum",
        "Spinal cord"
      ],
      "correctIndex": 2,
      "explanation": "In neuroanatomy/histology, cerebellar Purkinje cells form a single monolayer of large flask-shaped GABAergic neurons between the molecular and granular layers, serving as the sole output of the cerebellar cortex.",
      "distractors": {
        "0": "The precentral gyrus is the primary motor cortex containing giant Betz pyramidal neurons in layer V.",
        "1": "The postcentral gyrus is the primary somatosensory cortex receiving thalamocortical sensory projections.",
        "3": "The spinal cord contains motor neurons in the ventral horn and sensory interneurons in the dorsal horn."
      }
    },
    {
      "id": "IOM2019-q7",
      "subject": "Physiology",
      "stem": "AV nodal delay time is:",
      "options": [
        "0.09 s",
        "0.13 s",
        "0.8 s",
        "0.5 s"
      ],
      "correctIndex": 0,
      "explanation": "Slowed conduction through the atrioventricular (AV) node introduces an approximate 0.09-second delay (with total AV conduction time around 0.12–0.13 seconds including the AV bundle), allowing atrial contraction to complete ventricular filling before ventricular systole begins.",
      "distractors": {
        "1": "0.13 seconds reflects total AV conduction time across the AV node and AV bundle rather than the isolated AV nodal delay.",
        "2": "0.8 seconds corresponds to one complete cardiac cycle at a resting heart rate of 75 beats/min.",
        "3": "0.5 seconds is much longer than normal AV nodal conduction time or a normal PR interval."
      }
    },
    {
      "id": "IOM2019-q8",
      "subject": "Physiology",
      "stem": "In normal breathing oxygen consumption is less than 5%. What is the oxygen consumption in laborious breathing?",
      "options": [
        "10%",
        "15%",
        "30%",
        "40%"
      ],
      "correctIndex": 2,
      "explanation": "During quiet breathing, the work of breathing requires under 5% of total whole-body oxygen uptake, whereas heavy or laborious breathing markedly increases respiratory muscle work to roughly 30% or more of total oxygen consumption.",
      "distractors": {
        "0": "10% underestimates the sharp rise in respiratory oxygen demand during strenuous or labored ventilation.",
        "1": "15% is below the ~30% proportion associated with laborious breathing.",
        "3": "40% exceeds the standard 30% figure cited for laborious breathing."
      }
    },
    {
      "id": "IOM2019-q9",
      "subject": "Physiology",
      "stem": "In Acidosis, Hydrogen ion secretion is associated with:",
      "options": [
        "Potassium reabsorption",
        "Sodium reabsorption",
        "Bicarbonate reabsorption",
        "Bicarbonate excretion"
      ],
      "correctIndex": 2,
      "explanation": "Secreted H+ in the renal tubule combines with filtered HCO3- in the lumen to form H2CO3, which dissociates into CO2 and H2O; subsequent intracellular re-formation of HCO3- and transport into blood accomplishes net bicarbonate reabsorption and acid-base buffering.",
      "distractors": {
        "0": "Acidosis typically reduces renal potassium excretion rather than driving potassium reabsorption as the primary coupled event of H+ secretion.",
        "1": "Although proximal Na+/H+ exchange links luminal Na+ uptake to H+ secretion, bicarbonate reclamation is the defining acid-base function of H+ secretion in acidosis.",
        "3": "Acidosis stimulates bicarbonate conservation and generation rather than bicarbonate excretion."
      }
    },
    {
      "id": "IOM2019-q10",
      "subject": "Physiology",
      "stem": "Which of the following has longest lifespan?",
      "options": [
        "RBC",
        "Memory T cells",
        "Memory B cells",
        "Platelets"
      ],
      "correctIndex": 1,
      "explanation": "Memory T lymphocytes can persist in the body for years to decades, providing long-term cellular immunity and outliving mature red blood cells and platelets by a wide margin.",
      "distractors": {
        "0": "Mature erythrocytes circulate for roughly 100–120 days before splenic clearance.",
        "2": "Memory B cells generally have shorter individual lifespans or rely on ongoing homeostatic/germinal center dynamics compared with long-lived memory T cells.",
        "3": "Platelets circulate for approximately 7–10 days."
      }
    },
    {
      "id": "IOM2019-q11",
      "subject": "Physiology",
      "stem": "If a person is deprived of water for 24 hours which of the following changes is seen?",
      "options": [
        "Decrease in ADH",
        "Increase in permeability of water in collecting duct",
        "Increase in permeability of water in loop of henle",
        "Increase in blood pressure"
      ],
      "correctIndex": 1,
      "explanation": "Water deprivation raises plasma osmolality and stimulates posterior pituitary antidiuretic hormone (ADH/vasopressin) secretion, which increases aquaporin-2 water channels and water permeability in the renal collecting duct to conserve water.",
      "distractors": {
        "0": "Plasma hyperosmolality from water deprivation increases ADH release rather than decreasing it.",
        "2": "The thin descending limb of the loop of Henle is already freely permeable to water, whereas ADH regulates collecting duct water permeability.",
        "3": "24-hour water deprivation causes mild volume/osmotic stress rather than sustained blood pressure elevation."
      }
    },
    {
      "id": "IOM2019-q12",
      "subject": "Physiology",
      "stem": "In aerobic condition during exercise, which of the following organ receive constant blood supply?",
      "options": [
        "Brain",
        "Liver",
        "Heart",
        "Kidney"
      ],
      "correctIndex": 0,
      "explanation": "Cerebral blood flow stays relatively constant during aerobic exercise due to tight cerebrovascular autoregulation, protecting brain perfusion despite systemic blood redistribution toward exercising skeletal muscles.",
      "distractors": {
        "1": "Hepatic and splanchnic blood flow decreases during exercise via sympathetic vasoconstriction.",
        "2": "Coronary blood flow increases substantially during exercise to meet higher myocardial oxygen demand.",
        "3": "Renal blood flow decreases during exercise as blood is diverted to active skeletal muscle."
      }
    },
    {
      "id": "IOM2019-q13",
      "subject": "Physiology",
      "stem": "A hormone release from a cell of one tissue acts upon the other cell of same tissue. This regulation is:",
      "options": [
        "Autocrine",
        "Paracrine",
        "Holocrine",
        "Endocrine"
      ],
      "correctIndex": 1,
      "explanation": "Paracrine signaling involves a cell releasing a chemical messenger into the local extracellular space to act on neighboring cells within the same or adjacent tissue without systemic circulation.",
      "distractors": {
        "0": "Autocrine signaling acts back on the same cell that secreted the messenger.",
        "2": "Holocrine secretion describes a glandular release mechanism in which the entire cell disintegrates to release its product.",
        "3": "Endocrine signaling delivers hormones through the bloodstream to distant target organs."
      }
    },
    {
      "id": "IOM2019-q14",
      "subject": "Physiology",
      "stem": "Increase in magnitude of action potential overshoot is due to:",
      "options": [
        "Increase in intracellular sodium",
        "Increase in extracellular potassium",
        "Increase in diameter of nerve fiber",
        "Increase in stimulus"
      ],
      "correctIndex": 0,
      "explanation": "Action potential overshoot reflects sodium influx during rapid depolarization, governed by the sodium equilibrium potential across the excitable membrane.",
      "distractors": {
        "1": "Elevated extracellular potassium primarily depolarizes the resting membrane potential rather than directly driving overshoot magnitude.",
        "2": "Larger axon diameter lowers internal axial resistance to speed action potential propagation rather than altering peak overshoot voltage.",
        "3": "Once threshold is reached, action potential amplitude follows the all-or-none principle and does not scale with suprathreshold stimulus strength."
      }
    },
    {
      "id": "IOM2019-q15",
      "subject": "Pharmacology",
      "stem": "Strong coffee intake causes:",
      "options": [
        "Increase action of epinephrine",
        "Increase release of Noradrenaline",
        "Release of prostaglandin",
        "Release of Glucagon"
      ],
      "correctIndex": 0,
      "explanation": "Caffeine antagonizes adenosine receptors and inhibits phosphodiesterase, elevating intracellular cAMP and potentiating catecholamine/epinephrine signaling and lipolytic/metabolic responses.",
      "distractors": {
        "1": "Increased norepinephrine release is not the primary mechanism highlighted here compared with enhanced epinephrine action.",
        "2": "Caffeine does not act primarily by stimulating prostaglandin release.",
        "3": "Glucagon release is not the main effect produced by coffee intake."
      }
    },
    {
      "id": "IOM2019-q16",
      "subject": "Pathology",
      "stem": "Which of the following is also known as wear and tear pigment?",
      "options": [
        "Melanin",
        "Albumin",
        "Lipofuscin",
        "Hemosiderin"
      ],
      "correctIndex": 2,
      "explanation": "Lipofuscin is an insoluble yellowish-brown pigment formed by lipid peroxidation and protein oxidation that accumulates in aging or injured long-lived cells (such as cardiomyocytes and neurons), making it known as 'wear-and-tear pigment.'",
      "distractors": {
        "0": "Melanin is a brown-black pigment produced by melanocytes to absorb UV radiation.",
        "1": "Albumin is a circulating plasma protein responsible for maintaining colloid oncotic pressure, not a wear-and-tear pigment.",
        "3": "Hemosiderin is a golden-brown iron-storage pigment derived from hemoglobin breakdown."
      }
    },
    {
      "id": "IOM2019-q17",
      "subject": "Biochemistry",
      "stem": "Inhibitor of lipoprotein lipase in adipocyte is:",
      "options": [
        "Insulin",
        "Glucagon",
        "Glucose 6 phosphate",
        "Ketone bodies"
      ],
      "correctIndex": 1,
      "explanation": "Adipose tissue lipoprotein lipase (LPL) hydrolyzes circulating triglycerides for fatty acid uptake and storage; glucagon and catabolic hormones oppose storage and inhibit adipose LPL activity.",
      "distractors": {
        "0": "Insulin induces and activates adipose lipoprotein lipase to promote triglyceride storage.",
        "2": "Glucose-6-phosphate is an intracellular metabolic intermediate rather than the classic hormonal inhibitor of adipose LPL.",
        "3": "Ketone bodies serve as extrahepatic energy substrates during fasting rather than acting as the primary inhibitor of adipose LPL."
      }
    },
    {
      "id": "IOM2019-q18",
      "subject": "Biochemistry",
      "stem": "A man is starving for last 4 days. Random blood sugar is done. What is the next test?",
      "options": [
        "Fouchet test",
        "Benedict test",
        "Rothera test",
        "Fehling's test"
      ],
      "correctIndex": 2,
      "explanation": "Prolonged starvation over several days shifts metabolism toward fat mobilization and ketogenesis, producing acetoacetate and acetone that can be detected in urine via Rothera's nitroprusside test.",
      "distractors": {
        "0": "Fouchet's test detects bilirubin in urine rather than starvation ketosis.",
        "1": "Benedict's test detects reducing sugars such as glucose rather than ketone bodies.",
        "3": "Fehling's test detects reducing sugars rather than urinary ketones."
      }
    },
    {
      "id": "IOM2019-q19",
      "subject": "Pharmacology",
      "stem": "Which of the following is caused by digoxin toxicity?",
      "options": [
        "Atrial fibrillation",
        "Atrial flutter",
        "Bidirectional VT",
        "Mobitz Type II AV block"
      ],
      "correctIndex": 2,
      "explanation": "Digoxin inhibits Na+/K+-ATPase, leading to intracellular calcium overload and delayed afterdepolarizations that classically produce bidirectional ventricular tachycardia alongside premature ventricular beats and conduction disturbances.",
      "distractors": {
        "0": "Atrial fibrillation is a common clinical indication for digoxin rate control rather than a hallmark arrhythmia of toxicity.",
        "1": "Atrial flutter is not the classic arrhythmia induced by digoxin toxicity.",
        "3": "Mobitz type II second-degree AV block is an infranodal conduction abnormality rather than the classic digoxin toxicity arrhythmia."
      }
    },
    {
      "id": "IOM2019-q20",
      "subject": "Pharmacology",
      "stem": "Commonest side effect of loop diuretics is:",
      "options": [
        "Hyponatremia",
        "Hypotension",
        "Hypokalemia",
        "Hypomagnesemia"
      ],
      "correctIndex": 2,
      "explanation": "By blocking the Na+-K+-2Cl- cotransporter in the thick ascending limb of Henle, loop diuretics increase sodium and water delivery to the distal nephron and enhance potassium excretion, making hypokalemia their most common electrolyte adverse effect.",
      "distractors": {
        "0": "Hyponatremia can occur, particularly with thiazide diuretics, but hypokalemia is the classic most common side effect of loop diuretics.",
        "1": "Hypotension occurs with marked volume depletion or rapid diuresis rather than being the routine commonest adverse effect.",
        "3": "Hypomagnesemia can result from impaired Mg2+ reabsorption in the thick ascending limb, but hypokalemia is more commonly cited as the leading side effect."
      }
    },
    {
      "id": "IOM2019-q21",
      "subject": "Pharmacology",
      "stem": "Interferon alpha given in hepatitis C virus infection works by:",
      "options": [
        "Inhibiting viral polymerase",
        "Disrupting viral DNA replication",
        "Developing antiviral property in cells",
        "Disintegrating viral genome"
      ],
      "correctIndex": 2,
      "explanation": "Interferon alpha binds host cell receptors and activates JAK-STAT signaling to upregulate antiviral proteins (such as protein kinase R, 2',5'-oligoadenylate synthetase, and RNase L), inducing a cellular antiviral state that restricts viral replication.",
      "distractors": {
        "0": "Direct-acting antiviral agents inhibit the HCV NS5B RNA-dependent RNA polymerase rather than interferon alpha itself.",
        "1": "Hepatitis C virus has a single-stranded RNA genome rather than a DNA genome, and interferon acts by inducing host antiviral defenses.",
        "3": "Interferon alpha does not directly break apart intact viral genomes."
      }
    },
    {
      "id": "IOM2019-q22",
      "subject": "Internal Medicine",
      "stem": "Which of the following decreases potassium level earliest?",
      "options": [
        "Calcium gluconate",
        "Insulin and Glucose",
        "Binding resins",
        "Bicarbonate"
      ],
      "correctIndex": 1,
      "explanation": "Insulin stimulates Na+/K+-ATPase pumps in skeletal muscle and liver, driving extracellular potassium into cells within 15–30 minutes (with glucose co-administered to prevent hypoglycemia) to lower serum K+ rapidly.",
      "distractors": {
        "0": "Calcium gluconate stabilizes myocardial excitability within minutes to protect against arrhythmias, without shifting K+ into cells or lowering serum K+.",
        "2": "Potassium-binding resins act gradually in the gut over hours to days to eliminate potassium from the body.",
        "3": "Sodium bicarbonate has a slower and less consistent potassium-shifting effect than insulin plus glucose."
      }
    },
    {
      "id": "IOM2019-q23",
      "subject": "Pharmacology",
      "stem": "Which of the drug requires therapeutic monitoring?",
      "options": [
        "Diazepam",
        "Lithium carbonate",
        "Desipramine",
        "Penicillin"
      ],
      "correctIndex": 1,
      "explanation": "Lithium has a narrow therapeutic index and is excreted almost entirely by the kidneys, so serum levels must be monitored regularly to maintain efficacy and avoid neurotoxicity, tremor, or renal/thyroid toxicity.",
      "distractors": {
        "0": "Diazepam is titrated clinically based on sedative, anxiolytic, or anticonvulsant response rather than routine serum level monitoring.",
        "2": "Desipramine is not routinely monitored in standard clinical care like lithium.",
        "3": "Penicillins have a wide therapeutic margin in normal renal function and do not require routine therapeutic drug monitoring."
      }
    },
    {
      "id": "IOM2019-q24",
      "subject": "Pharmacology",
      "stem": "Which of the following is safe in pregnancy?",
      "options": [
        "Propylthiouracil",
        "Methotrexate",
        "Warfarin",
        "Tetracycline"
      ],
      "correctIndex": 0,
      "explanation": "Propylthiouracil (PTU) is the preferred antithyroid medication during the first trimester of pregnancy because methimazole carries a higher association with specific congenital malformations and aplasia cutis.",
      "distractors": {
        "1": "Methotrexate inhibits dihydrofolate reductase and is strongly teratogenic and abortifacient, making it contraindicated in pregnancy.",
        "2": "Warfarin crosses the placenta and can cause fetal hemorrhage as well as warfarin embryopathy (nasal hypoplasia and stippled epiphyses).",
        "3": "Tetracyclines chelate calcium in developing bone and teeth, causing permanent yellow-brown tooth discoloration and enamel hypoplasia."
      }
    },
    {
      "id": "IOM2019-q25",
      "subject": "Pharmacology",
      "stem": "Hyperuricemia is cause by:",
      "options": [
        "Isoniazide",
        "Pyrizinamide",
        "Rifampicin",
        "Ethambutol"
      ],
      "correctIndex": 1,
      "explanation": "Pyrazinamide and its metabolite pyrazinoic acid inhibit renal tubular secretion of uric acid, frequently elevating serum uric acid levels and occasionally precipitating arthralgia or gout flares.",
      "distractors": {
        "0": "Isoniazid is characteristically associated with peripheral neuropathy and hepatotoxicity rather than hyperuricemia.",
        "2": "Rifampicin is associated with hepatotoxicity, orange discoloration of secretions, and hepatic enzyme induction rather than classic hyperuricemia.",
        "3": "Ethambutol is primarily linked to retrobulbar optic neuritis rather than being the classic hyperuricemic antitubercular agent."
      }
    },
    {
      "id": "IOM2019-q26",
      "subject": "Pharmacology",
      "stem": "Dopamine causes increase in Blood pressure in high dose by acting on:",
      "options": [
        "Alpha 1 receptor",
        "Beta 1 receptor",
        "Beta 2 receptor",
        "Alpha 2 receptor"
      ],
      "correctIndex": 0,
      "explanation": "At high infusion doses, dopamine predominantly stimulates peripheral vascular alpha-1 adrenergic receptors, inducing systemic arterial and venous vasoconstriction that elevates blood pressure.",
      "distractors": {
        "1": "Beta-1 adrenergic stimulation predominates at moderate doses to increase myocardial contractility and heart rate.",
        "2": "Beta-2 adrenergic receptors promote vasodilation in specific vascular beds rather than causing high-dose pressor vasoconstriction.",
        "3": "Presynaptic alpha-2 receptors generally inhibit sympathetic norepinephrine release rather than mediating high-dose arterial vasoconstriction."
      }
    },
    {
      "id": "IOM2019-q27",
      "subject": "Pathology",
      "stem": "In chronic granulomatous disease:",
      "options": [
        "Microbicidal activity is reduced",
        "Phagolysosome formation is diminished",
        "B cells are activated",
        "Macrophage activity is reduced"
      ],
      "correctIndex": 0,
      "explanation": "Chronic granulomatous disease stems from genetic defects in the phagocyte NADPH oxidase complex, preventing the respiratory burst and superoxide/reactive oxygen species generation required for effective intracellular killing of catalase-positive organisms.",
      "distractors": {
        "1": "Chemotaxis, engulfment, and phagolysosome fusion remain intact; the defect lies in oxidative microbicidal killing.",
        "2": "B-cell activation is not the primary abnormality in chronic granulomatous disease.",
        "3": "Macrophages still phagocytose microbes, with the specific impairment being reduced microbicidal killing."
      }
    },
    {
      "id": "IOM2019-q28",
      "subject": "Pathology",
      "stem": "Prostaglandins produced during inflammation is formed by:",
      "options": [
        "Mast Cells",
        "Endothelium",
        "Macrophages",
        "T cells"
      ],
      "correctIndex": 0,
      "explanation": "During acute inflammation, membrane phospholipids release arachidonic acid via phospholipase A2 for conversion through cyclooxygenase (COX) pathways into prostaglandins that mediate vasodilation, edema, and pain sensitization.",
      "distractors": {
        "1": "Vascular endothelium primarily generates prostacyclin (PGI2) and nitric oxide to regulate vascular tone and platelet aggregation.",
        "2": "Macrophages also synthesize eicosanoids during tissue inflammation.",
        "3": "T lymphocytes mediate adaptive cellular immunity rather than serving as the primary acute inflammatory prostaglandin source here."
      }
    },
    {
      "id": "IOM2019-q29",
      "subject": "Microbiology",
      "stem": "Naive T cell is mostly activated by?",
      "options": [
        "Mature dendritic cell",
        "Macrophage",
        "B cells",
        "Antigen"
      ],
      "correctIndex": 0,
      "explanation": "Mature dendritic cells migrate to secondary lymphoid organs with high surface density of peptide-MHC complexes and costimulatory ligands (CD80/CD86), making them the principal antigen-presenting cells that prime naive T cells.",
      "distractors": {
        "1": "Macrophages primarily present antigen to already-activated/effector T cells at sites of infection or inflammation.",
        "2": "B cells present processed antigen mainly to helper T cells to receive T-cell help for antibody class switching and affinity maturation.",
        "3": "Soluble or unprocessed antigen alone cannot properly prime naive T cells without MHC presentation and costimulatory signaling."
      }
    },
    {
      "id": "IOM2019-q30",
      "subject": "Microbiology",
      "stem": "Enterococcus faecalis is intrinsically resistant to:",
      "options": [
        "Amoxicillin",
        "Cephalosporin",
        "Vancomycin",
        "Ciprofloxacin"
      ],
      "correctIndex": 1,
      "explanation": "Enterococcus faecalis possesses intrinsic resistance to cephalosporins due to low-affinity penicillin-binding proteins and cell wall characteristics that prevent effective cephalosporin binding/killing.",
      "distractors": {
        "0": "Amoxicillin generally maintains activity against many E. faecalis isolates.",
        "2": "Resistance to vancomycin (VRE) is acquired via van gene clusters rather than being a universal intrinsic property of all E. faecalis.",
        "3": "Fluoroquinolone resistance such as ciprofloxacin resistance is acquired rather than universally intrinsic."
      }
    },
    {
      "id": "IOM2019-q31",
      "subject": "Microbiology",
      "stem": "Child presented with dog bite. Gram negative bacteria seen in the wound is:",
      "options": [
        "Pasteurellamultocida",
        "BrucellaCanis",
        "Pseudomonas",
        "Klebsiella"
      ],
      "correctIndex": 0,
      "explanation": "Pasteurella multocida is a small, facultatively anaerobic Gram-negative coccobacillus present in the upper respiratory/oral tract of dogs and cats, frequently causing rapidly progressive soft-tissue infection after animal bites.",
      "distractors": {
        "1": "Brucella canis causes canine brucellosis (systemic/reproductive infection) rather than being the classic acute dog-bite wound pathogen.",
        "2": "Pseudomonas aeruginosa is an environmental/nosocomial Gram-negative rod rather than a classic primary dog-bite wound organism.",
        "3": "Klebsiella species are enteric Gram-negative bacilli rather than the characteristic dog-bite wound pathogen."
      }
    },
    {
      "id": "IOM2019-q32",
      "subject": "Microbiology",
      "stem": "Motility of Giardia lamblia is:",
      "options": [
        "Falling leaf like",
        "Gliding",
        "Tumbling",
        "Lashing"
      ],
      "correctIndex": 0,
      "explanation": "Flagellated trophozoites of Giardia duodenalis (lamblia) exhibit a characteristic 'falling leaf' motility in wet mounts as they move through intestinal mucus.",
      "distractors": {
        "1": "Gliding motility is characteristic of apicomplexan parasites such as Toxoplasma or Plasmodium stages.",
        "2": "Tumbling motility is classically described in bacteria such as Listeria monocytogenes.",
        "3": "Lashing is not the standard descriptive term for Giardia trophozoite locomotion."
      }
    },
    {
      "id": "IOM2019-q33",
      "subject": "Forensic Medicine",
      "stem": "Adipocere formation is seen in:",
      "options": [
        "Damp environment",
        "Under water",
        "Buried body with moist air flowing",
        "Buried body with hot air flowing"
      ],
      "correctIndex": 0,
      "explanation": "Adipocere (saponification/grave wax) forms when body fat undergoes hydrolysis and hydrogenation into saturated fatty acids in damp, wet, or moisture-retaining environments that inhibit ordinary bacterial putrefaction.",
      "distractors": {
        "1": "Submersion can contribute to moisture, but a damp environment is the broader condition specified here.",
        "2": "Moving moist air is not the phrasing specified for adipocere formation here.",
        "3": "Hot, dry, or circulating air promotes desiccation and mummification rather than adipocere formation."
      }
    },
    {
      "id": "IOM2019-q34",
      "subject": "Internal Medicine",
      "stem": "Child Pugh Score of Grade C is:",
      "options": [
        "5",
        "7",
        "9",
        "11"
      ],
      "correctIndex": 3,
      "explanation": "The Child-Turcotte-Pugh classification scores hepatic reserve from 5 to 15 across bilirubin, albumin, INR/PT, ascites, and encephalopathy: Grade A is 5–6, Grade B is 7–9, and Grade C (severe decompensation) is 10–15, making 11 Grade C.",
      "distractors": {
        "0": "A score of 5 falls within Child-Pugh Grade A (well-compensated cirrhosis).",
        "1": "A score of 7 falls within Child-Pugh Grade B.",
        "2": "A score of 9 falls within Child-Pugh Grade B."
      }
    },
    {
      "id": "IOM2019-q35",
      "subject": "Internal Medicine",
      "stem": "4 year old child presented with ischemic stroke. Gaze is fixed to left side. There is paralysis of face, upper limb and aphasia. Which is the artery involved?",
      "options": [
        "Middle cerebral artery",
        "Anterior cerebral artery",
        "Posterior cerebral artery",
        "Basilar Artery"
      ],
      "correctIndex": 0,
      "explanation": "Middle cerebral artery (MCA) territory ischemia classically produces contralateral face and arm weakness, conjugate gaze deviation toward the side of the frontal/hemispheric lesion, and aphasia when the language-dominant hemisphere is affected.",
      "distractors": {
        "1": "Anterior cerebral artery strokes predominantly cause contralateral lower-limb weakness and executive/frontal changes rather than face/arm paralysis with aphasia.",
        "2": "Posterior cerebral artery strokes primarily affect the occipital cortex and thalamus/midbrain, causing contralateral homonymous hemianopia with macular sparing rather than aphasia with face/arm weakness.",
        "3": "Basilar artery occlusion affects the brainstem and cerebellum, typically causing cranial nerve deficits, ataxia, dysarthria, or impaired consciousness rather than isolated hemispheric aphasia with face/arm weakness."
      }
    },
    {
      "id": "IOM2019-q36",
      "subject": "Surgery",
      "stem": "A man is planned for splenectomy after 1 month. Which vaccine should be given?",
      "options": [
        "Meningococcal",
        "Pneumococcal",
        "Influenza",
        "Varicella"
      ],
      "correctIndex": 1,
      "explanation": "Splenectomy impairs clearance of encapsulated bacteria and opsonized pathogens, so pneumococcal vaccination (alongside meningococcal and Haemophilus influenzae type b vaccines) is recommended prior to elective splenectomy.",
      "distractors": {
        "0": "Meningococcal immunization is also important in asplenia, though pneumococcal vaccination is the specific encapsulated vaccine indicated here.",
        "2": "Influenza vaccination is given annually for general respiratory protection rather than targeting post-splenectomy encapsulated bacterial sepsis.",
        "3": "Varicella vaccine is a live-attenuated virus vaccine not specific to post-splenectomy encapsulated organism prophylaxis."
      }
    },
    {
      "id": "IOM2019-q37",
      "subject": "Internal Medicine",
      "stem": "Pauci immune rapidly progressive glomerulonephritis is:",
      "options": [
        "Good pasture's Syndrome",
        "Microscopic Polyangiitis",
        "IgA Nephropathy",
        "Churgg Strauss syndrome"
      ],
      "correctIndex": 1,
      "explanation": "Pauci-immune crescentic glomerulonephritis shows necrotizing/crescentic glomerular injury with scant or absent immunofluorescence staining for immune complexes or immunoglobulins, classically occurring in ANCA-associated small-vessel vasculitides such as microscopic polyangiitis.",
      "distractors": {
        "0": "Goodpasture syndrome (anti-GBM disease) displays characteristic linear IgG deposition along glomerular and alveolar basement membranes rather than pauci-immune staining.",
        "2": "IgA nephropathy is characterized by prominent mesangial IgA immune complex deposition.",
        "3": "Eosinophilic granulomatosis with polyangiitis (Churg-Strauss) is associated with asthma and eosinophilia, whereas microscopic polyangiitis is the classic pauci-immune RPGN prototype here."
      }
    },
    {
      "id": "IOM2019-q38",
      "subject": "Internal Medicine",
      "stem": "A man could not sleep due to repeated periorbital headache lasting for few hours. He has rhinorrhea and lacrimation. Vitals are within normal limit. What is the diagnosis?",
      "options": [
        "Cluster Headache",
        "Giant cell arteritis",
        "Subarachnoid hemorrhage",
        "Tension type headache"
      ],
      "correctIndex": 0,
      "explanation": "Cluster headache causes recurrent bouts of severe unilateral periorbital or temporal pain accompanied by ipsilateral cranial autonomic symptoms—such as lacrimation and rhinorrhea—and often wakes patients from sleep.",
      "distractors": {
        "1": "Giant cell arteritis typically occurs in patients over 50 with temporal artery tenderness, jaw claudication, or polymyalgia rheumatica rather than brief nocturnal autonomic bouts.",
        "2": "Subarachnoid hemorrhage presents acutely with a sudden severe 'thunderclap' headache and meningeal irritation rather than recurrent brief episodes with normal vitals.",
        "3": "Tension-type headache is typically bilateral, dull or pressing, and lacks prominent ipsilateral tearing and nasal congestion."
      }
    },
    {
      "id": "IOM2019-q39",
      "subject": "Internal Medicine",
      "stem": "Which of the following nerve palsy is seen in weber syndrome?",
      "options": [
        "Optic nerve",
        "Occulomotor nerve",
        "Trigeminal nerve",
        "Facial Nerve"
      ],
      "correctIndex": 1,
      "explanation": "Weber syndrome is a midbrain stroke syndrome affecting the exiting oculomotor nerve (CN III) fibers and the crus cerebri, causing ipsilateral oculomotor nerve palsy (ptosis and abducted/depressed eye) with contralateral hemiparesis.",
      "distractors": {
        "0": "The optic nerve (CN II) is not the cranial nerve injured in ventral midbrain Weber syndrome.",
        "2": "The trigeminal nerve (CN V) is associated primarily with the pons rather than Weber syndrome.",
        "3": "The facial nerve (CN VII) originates at the pontomedullary junction rather than causing Weber syndrome."
      }
    },
    {
      "id": "IOM2019-q40",
      "subject": "Internal Medicine",
      "stem": "Lady presented with cough for 4 months with bilateral hilar lymphadenopathy and normal looking lung parenchyma in chest x ray. Which of the following is the cause?",
      "options": [
        "Tuberculosis",
        "Bronchitis",
        "Sarcoidosis",
        "Metastasis"
      ],
      "correctIndex": 2,
      "explanation": "Bilateral symmetric hilar lymphadenopathy with clear or normal-appearing lung parenchyma on chest radiography is the classic radiographic presentation of Stage I sarcoidosis.",
      "distractors": {
        "0": "Tuberculosis typically causes upper-lobe infiltrates, cavitation, or unilateral hilar/mediastinal adenopathy rather than symmetric bilateral hilar nodes with clear lung fields.",
        "1": "Bronchitis involves airway inflammation without symmetric bilateral hilar lymphadenopathy as its hallmark.",
        "3": "Pulmonary metastasis usually presents as multiple parenchymal nodules or masses rather than isolated bilateral hilar adenopathy with normal lung parenchyma."
      }
    },
    {
      "id": "IOM2019-q41",
      "subject": "Pathology",
      "stem": "Which of the following is acute phase reactant in Anemia of Chronic disease?",
      "options": [
        "Iron",
        "Hepcidin",
        "Albumin",
        "CRP"
      ],
      "correctIndex": 1,
      "explanation": "In anemia of chronic disease (anemia of inflammation), pro-inflammatory cytokines such as IL-6 stimulate hepatic production of hepcidin, which degrades ferroportin to trap iron in macrophages and enterocytes and restrict erythropoiesis.",
      "distractors": {
        "0": "Serum iron levels fall during inflammation due to iron sequestration rather than acting as the inducing acute-phase reactant.",
        "2": "Albumin is a negative acute-phase reactant whose plasma concentration decreases during systemic inflammation.",
        "3": "Although C-reactive protein rises as a general marker of inflammation, hepcidin directly drives the iron restriction of anemia of chronic disease."
      }
    },
    {
      "id": "IOM2019-q42",
      "subject": "Internal Medicine",
      "stem": "Zika virus is associated with:",
      "options": [
        "Guillain Barre syndrome",
        "Poliomyelitis",
        "Transverse myelitis",
        "Motor Neuron disease"
      ],
      "correctIndex": 0,
      "explanation": "Zika virus infection is a recognized trigger for post-infectious Guillain-Barré syndrome (acute immune-mediated polyneuropathy) and can also cause congenital microcephaly following intrauterine infection.",
      "distractors": {
        "1": "Poliomyelitis is caused by polioviruses targeting anterior horn motor neurons.",
        "2": "Transverse myelitis is not the primary neurologic syndrome classically linked to Zika virus compared with Guillain-Barré syndrome.",
        "3": "Motor neuron disease is a progressive neurodegenerative disorder unrelated to Zika virus."
      }
    },
    {
      "id": "IOM2019-q43",
      "subject": "Surgery",
      "stem": "Ventricular fibrillation in commotio cordis is due to:",
      "options": [
        "Blunt chest trauma",
        "Hypomagnesemia",
        "Myocardial infarction",
        "Hypokalemia"
      ],
      "correctIndex": 0,
      "explanation": "Commotio cordis occurs when a blunt impact to the chest wall over the heart coincides with a narrow vulnerable period of ventricular repolarization, triggering ventricular fibrillation in an otherwise structurally normal heart.",
      "distractors": {
        "1": "Hypomagnesemia is an electrolyte disturbance linked to arrhythmias such as torsades de pointes rather than blunt precordial impact commotio cordis.",
        "2": "Myocardial infarction involves coronary occlusion and myocardial ischemia/necrosis rather than blunt chest impact on a normal heart.",
        "3": "Hypokalemia alters cardiac repolarization and excitability biochemically rather than representing commotio cordis."
      }
    },
    {
      "id": "IOM2019-q44",
      "subject": "Internal Medicine",
      "stem": "Wilsons disease is confirmed by:",
      "options": [
        "Elevated 24 hour serum Ceruloplasmin",
        "Elevated serum copper",
        "Anti Liver Kidney 1 antibody",
        "IgG antibody"
      ],
      "correctIndex": 1,
      "explanation": "Wilson disease impairs biliary copper excretion and ceruloplasmin synthesis/incorporation, leading to copper accumulation with elevated free (non-ceruloplasmin) serum copper and increased 24-hour urinary copper excretion.",
      "distractors": {
        "0": "Serum ceruloplasmin is typically decreased (low), not elevated, in Wilson disease.",
        "2": "Anti-liver-kidney microsomal type 1 (anti-LKM1) antibodies are associated with type 2 autoimmune hepatitis.",
        "3": "Elevated IgG antibodies are associated with autoimmune hepatitis and polyclonal gammopathies rather than Wilson disease."
      }
    },
    {
      "id": "IOM2019-q45",
      "subject": "Surgery",
      "stem": "Renal tissue is rejected right after the vessels are anastomosed intraoperatively. This is an example of:",
      "options": [
        "Acute rejection",
        "Hyperacute rejection",
        "Chronic rejection",
        "Subacute rejection"
      ],
      "correctIndex": 1,
      "explanation": "Hyperacute rejection occurs immediately or within minutes to hours of revascularization when preformed recipient antibodies bind donor endothelial antigens, activating complement and causing widespread microvascular thrombosis and graft necrosis.",
      "distractors": {
        "0": "Acute rejection typically develops over days to weeks (or later) via cellular and/or humoral immune responses after graft perfusion is established.",
        "2": "Chronic rejection develops gradually over months to years with fibrosis and vascular intimal thickening.",
        "3": "Subacute rejection is not one of the standard hyperacute, acute, and chronic transplant rejection categories."
      }
    },
    {
      "id": "IOM2019-q46",
      "subject": "Surgery",
      "stem": "8 year old boy, 12 kg in body weight has sustained burn injury in 15% of total body surface area. What is the maintenance fluid required?",
      "options": [
        "720 ml crystalloid in 24 hours",
        "720 ml colloid in 24 hours",
        "720 ml crystalloid in 8 hours",
        "360 ml colloid in 8 hours"
      ],
      "correctIndex": 0,
      "explanation": "Using the Parkland fluid calculation (4 mL x body weight in kg x %TBSA), 4 x 12 x 15 equals 720 mL of crystalloid over 24 hours.",
      "distractors": {
        "1": "Initial burn fluid calculation uses isotonic crystalloid rather than 720 mL of colloid over 24 hours.",
        "2": "720 mL is the total 24-hour calculated volume rather than the volume infused within the first 8 hours.",
        "3": "360 mL colloid over 8 hours does not match the 720 mL 24-hour crystalloid calculation."
      }
    },
    {
      "id": "IOM2019-q47",
      "subject": "Surgery",
      "stem": "On colonoscopy, polyps are found. To confirm Peutzjeghers syndrome we need to:",
      "options": [
        "Evaluate lips and perianal skin",
        "Evaluate anal mucosa",
        "Perform CT",
        "Perform Barium Enema"
      ],
      "correctIndex": 0,
      "explanation": "Peutz-Jeghers syndrome is characterized clinically by hamartomatous gastrointestinal polyps together with mucocutaneous hyperpigmented macules on the lips, oral mucosa, and perianal or digital skin.",
      "distractors": {
        "1": "Inspecting the anal mucosa alone does not capture the classic lip and perianal mucocutaneous pigmentation.",
        "2": "CT imaging alone does not confirm the characteristic mucocutaneous pigmentation or polyp histology of Peutz-Jeghers syndrome.",
        "3": "Barium enema evaluates colonic lumen/polyps radiographically rather than establishing the clinical mucocutaneous hallmark."
      }
    },
    {
      "id": "IOM2019-q48",
      "subject": "Internal Medicine",
      "stem": "Ionotropes of choice in septic shock is:",
      "options": [
        "Dopamine",
        "Dobutamine",
        "Noradrenaline",
        "Vasopressin"
      ],
      "correctIndex": 2,
      "explanation": "Norepinephrine (noradrenaline) is the first-line vasopressor recommended in septic shock to increase systemic vascular resistance and restore mean arterial pressure after fluid resuscitation.",
      "distractors": {
        "0": "Dopamine is not recommended as first-line therapy in septic shock due to higher arrhythmia risk and inferior safety profile compared with norepinephrine.",
        "1": "Dobutamine is an inotrope used when myocardial dysfunction/low cardiac output persists despite adequate volume and vasopressor support, rather than the primary first-line agent.",
        "3": "Vasopressin is used as a second-line agent added to norepinephrine rather than as initial monotherapy."
      }
    },
    {
      "id": "IOM2019-q49",
      "subject": "Internal Medicine",
      "stem": "Renal artery stenosis is not caused by:",
      "options": [
        "Takayasu's Arteritis",
        "Atherosclerosis",
        "Polyarteritisnodosa",
        "Fibromuscular dysplasia"
      ],
      "correctIndex": 2,
      "explanation": "Atherosclerosis, fibromuscular dysplasia, and Takayasu arteritis are recognized causes of renal artery narrowing, whereas polyarteritis nodosa is a medium-vessel necrotizing vasculitis that causes renal microaneurysms and parenchymal infarctions rather than classic renal artery stenosis.",
      "distractors": {
        "0": "Takayasu arteritis is a large-vessel vasculitis that can narrow the aorta and renal arteries.",
        "1": "Atherosclerosis is the most common cause of renal artery stenosis overall.",
        "3": "Fibromuscular dysplasia is a well-established cause of renal artery stenosis, especially in younger women."
      }
    },
    {
      "id": "IOM2019-q50",
      "subject": "Orthopedics",
      "stem": "Head of Talus is supported in foot by:",
      "options": [
        "Deltoid ligament",
        "Spring ligament",
        "Short Plantar ligament",
        "Long Plantar ligament"
      ],
      "correctIndex": 1,
      "explanation": "The plantar calcaneonavicular (spring) ligament spans from the sustentaculum tali of the calcaneus to the navicular bone, directly supporting the head of the talus and sustaining the medial longitudinal arch.",
      "distractors": {
        "0": "The deltoid ligament is the strong medial collateral ligament of the ankle joint.",
        "2": "The short plantar ligament lies deep to the long plantar ligament and supports the calcaneocuboid joint.",
        "3": "The long plantar ligament spans from the calcaneus to the cuboid and metatarsal bases to support the lateral longitudinal arch."
      }
    },
    {
      "id": "IOM2019-q51",
      "subject": "Surgery",
      "stem": "In which of the following breast surgery sentinel node biopsy is done:",
      "options": [
        "Patey's Operation",
        "Modified radical mastectomy",
        "Conservative breast surgery",
        "Halsted Mastectomy"
      ],
      "correctIndex": 2,
      "explanation": "Sentinel lymph node biopsy is commonly performed during breast-conserving surgery (lumpectomy/partial mastectomy) in clinically node-negative early breast cancer to stage the axilla while avoiding routine full axillary dissection if negative.",
      "distractors": {
        "0": "Patey's operation is a modified radical mastectomy procedure involving axillary clearance and pectoralis minor excision/retraction.",
        "1": "Modified radical mastectomy removes the breast and performs axillary lymph node dissection.",
        "3": "Halsted radical mastectomy is an extensive en bloc resection of the breast, pectoralis major, pectoralis minor, and axillary nodes."
      }
    },
    {
      "id": "IOM2019-q52",
      "subject": "Internal Medicine",
      "stem": "Which of the following is the somogyi affect?",
      "options": [
        "Hypoglycemia followed by hyperglycemia",
        "Hyperglycemia followed by hypoglycemia",
        "Glycosuria",
        "Hypoglycemic seizure"
      ],
      "correctIndex": 0,
      "explanation": "The Somogyi effect describes rebound hyperglycemia (commonly in the morning) triggered by a counter-regulatory hormone surge (epinephrine, cortisol, glucagon, growth hormone) after an episode of nocturnal hypoglycemia.",
      "distractors": {
        "1": "Hyperglycemia followed by hypoglycemia reverses the sequence of the Somogyi phenomenon.",
        "2": "Glycosuria occurs when plasma glucose exceeds the renal threshold for tubular reabsorption.",
        "3": "Hypoglycemic seizure is a severe clinical consequence of low blood glucose rather than rebound post-hypoglycemic hyperglycemia."
      }
    },
    {
      "id": "IOM2019-q53",
      "subject": "Internal Medicine",
      "stem": "Ischemia marker of heart is:",
      "options": [
        "Albumin",
        "Troponin I",
        "Myoglobin",
        "BNP"
      ],
      "correctIndex": 1,
      "explanation": "Cardiac troponin I (and troponin T) is a specific cardiac regulatory protein released into circulation upon cardiomyocyte injury/necrosis and serves as a key biomarker in acute coronary evaluation.",
      "distractors": {
        "0": "Albumin is a general serum protein rather than a standard clinical cardiac biomarker.",
        "2": "Myoglobin is released early after muscle damage but lacks cardiac specificity because it is abundant in skeletal muscle.",
        "3": "Brain natriuretic peptide (BNP) reflects ventricular stretch and volume/pressure overload in heart failure rather than cardiomyocyte necrosis."
      }
    },
    {
      "id": "IOM2019-q54",
      "subject": "Pediatrics",
      "stem": "Timing of Surgery for biliary atresia in children?",
      "options": [
        "Immediately after birth",
        "At 30-60 days after birth",
        "At 60-90 days after birth",
        "After 150 days of birth"
      ],
      "correctIndex": 1,
      "explanation": "Kasai hepatoportoenterostomy for extrahepatic biliary atresia achieves the best bile drainage and native liver survival when performed early in infancy—ideally within the first 60 days of life (such as at 30–60 days) before progressive biliary cirrhosis sets in.",
      "distractors": {
        "0": "Biliary atresia typically presents with persistent conjugated jaundice over the first weeks of life rather than being operated on immediately at birth.",
        "2": "Delaying surgery beyond 60 days into 60–90 days progressively diminishes bile flow restoration rates.",
        "3": "Surgery after 150 days carries poor biliary drainage outcomes and usually requires liver transplantation."
      }
    },
    {
      "id": "IOM2019-q55",
      "subject": "Surgery",
      "stem": "There is an ulcer in tongue with undermine margin. Which of the following is its cause?",
      "options": [
        "Tuberculous ulcer",
        "Carcinoma",
        "Trophic ulcer",
        "Burn"
      ],
      "correctIndex": 0,
      "explanation": "A tuberculous ulcer classically exhibits an undermined edge (where overlying mucosa is thinner than the deeper necrotic base), typically arising secondary to pulmonary tuberculosis via coughed-up bacilli.",
      "distractors": {
        "1": "Oral squamous cell carcinoma classically presents as a chronic indurated ulcer with everted (rolled) margins.",
        "2": "Trophic ulcers are neurovascular/pressure ulcers typically over weight-bearing or insensate sites rather than classic tuberculous lingual ulcers.",
        "3": "Thermal burns cause acute tissue injury rather than a chronic undermined granulomatous ulcer."
      }
    },
    {
      "id": "IOM2019-q56",
      "subject": "Surgery",
      "stem": "Stone is impacted in bladder for prolonged period. Which of the following might result?",
      "options": [
        "Squamous cell carcinoma",
        "Urothelial carcinoma",
        "Adenocarcinoma",
        "Basal cell carcinoma"
      ],
      "correctIndex": 0,
      "explanation": "Chronic mechanical irritation and inflammation from prolonged urinary bladder calculi (as well as chronic catheterization or schistosomiasis) can induce squamous metaplasia and predispose to squamous cell carcinoma of the bladder.",
      "distractors": {
        "1": "Urothelial (transitional cell) carcinoma is the most common bladder cancer overall, whereas squamous cell carcinoma is classically linked to chronic calculi/irritation.",
        "2": "Bladder adenocarcinoma is classically associated with urachal remnants or bladder exstrophy.",
        "3": "Basal cell carcinoma is a skin malignancy rather than a primary bladder cancer."
      }
    },
    {
      "id": "IOM2019-q57",
      "subject": "Surgery",
      "stem": "Surgery of Undescended testis is done at:",
      "options": [
        "2 years",
        "6 years",
        "Puberty",
        "20 years"
      ],
      "correctIndex": 0,
      "explanation": "Orchidopexy for an undescended testis is performed early in childhood (generally during infancy/toddlerhood and before age 2) to protect germ cell maturation and fertility potential.",
      "distractors": {
        "1": "Waiting until 6 years of age risks progressive germ cell loss and impaired fertility.",
        "2": "Waiting until puberty misses the optimal window to preserve germ cell development.",
        "3": "Surgical correction at age 20 does not restore early germ cell maturation."
      }
    },
    {
      "id": "IOM2019-q58",
      "subject": "Surgery",
      "stem": "Which of the following is the indication of thoracotomy?",
      "options": [
        "500ml of blood in initial chest drain",
        "1500 ml of blood in initial chest drain",
        "3 Liter of blood loss following trauma",
        "5 ribs fracture"
      ],
      "correctIndex": 1,
      "explanation": "Drainage of more than 1,500 mL of blood immediately upon tube thoracostomy (massive hemothorax), or persistent high ongoing hourly bleeding, is a classic trauma indication for emergent thoracotomy.",
      "distractors": {
        "0": "500 mL of initial blood drainage is typically managed initially with tube thoracostomy and close monitoring unless heavy ongoing bleeding occurs.",
        "2": "3 liters of blood loss is not the standard initial chest-drain volume threshold cited here.",
        "3": "Five rib fractures are generally managed with multimodal analgesia, pulmonary hygiene, and chest drainage if indicated rather than automatic thoracotomy."
      }
    },
    {
      "id": "IOM2019-q59",
      "subject": "Surgery",
      "stem": "Which of the following has best prognosis in immediate surgical intervention:",
      "options": [
        "Acute epidural hematoma",
        "Cerebral Contusion",
        "Subdural Hematoma",
        "Intracerebral Hematoma"
      ],
      "correctIndex": 0,
      "explanation": "Acute epidural hematoma typically results from arterial bleeding (often the middle meningeal artery) compressing relatively undamaged underlying brain; rapid surgical decompression before brainstem herniation yields a favorable prognosis.",
      "distractors": {
        "1": "Cerebral contusions involve direct bruising and edema of brain parenchyma itself.",
        "2": "Acute subdural hematomas frequently accompany severe underlying primary brain injury and carry higher mortality.",
        "3": "Intracerebral hematomas cause direct parenchymal disruption and carry substantial neurologic morbidity."
      }
    },
    {
      "id": "IOM2019-q60",
      "subject": "Surgery",
      "stem": "Amount of blood loss in class II of hemorrhagic shock is:",
      "options": [
        "15-30%",
        "5-10%",
        "30-40%",
        ">40%"
      ],
      "correctIndex": 0,
      "explanation": "Class II hemorrhagic shock corresponds to 15–30% loss of circulating blood volume, typically manifesting with tachycardia, tachypnea, narrowed pulse pressure, and subtle anxiety.",
      "distractors": {
        "1": "5–10% blood loss is below the Class II hemorrhagic shock range.",
        "2": "30–40% blood volume loss corresponds to Class III hemorrhagic shock.",
        "3": ">40% blood volume loss corresponds to Class IV hemorrhagic shock."
      }
    },
    {
      "id": "IOM2019-q61",
      "subject": "Biochemistry",
      "stem": "Ornithine transcarbamylase deficiency is confirmed by:",
      "options": [
        "Orotic acid in urine",
        "Hyperammonemia",
        "Genetic testing",
        "Hypokalemia"
      ],
      "correctIndex": 0,
      "explanation": "In ornithine transcarbamylase (OTC) deficiency, blocked conversion of carbamoyl phosphate and ornithine to citrulline shunts excess carbamoyl phosphate into pyrimidine synthesis, elevating urinary orotic acid alongside hyperammonemia.",
      "distractors": {
        "1": "Hyperammonemia occurs across urea cycle disorders generally rather than distinguishing OTC deficiency alone.",
        "2": "Molecular OTC gene sequencing identifies the underlying mutation, whereas urinary orotic acid is the classic biochemical finding highlighted here.",
        "3": "Hypokalemia is not the characteristic diagnostic abnormality of OTC deficiency."
      }
    },
    {
      "id": "IOM2019-q62",
      "subject": "Pediatrics",
      "stem": "Baby can draw triangle at:",
      "options": [
        "2 years",
        "4 years",
        "5 years",
        "7 years"
      ],
      "correctIndex": 2,
      "explanation": "In standard pediatric fine-motor and visual-motor milestones, copying or drawing a triangle typically develops around 5 years of age (following drawing a circle around 3 years and a square around 4 years).",
      "distractors": {
        "0": "At 2 years, children typically scribble spontaneously and build towers of several blocks rather than drawing a triangle.",
        "1": "At 4 years, children commonly copy a square or cross rather than drawing a triangle.",
        "3": "By 7 years, triangle drawing is well past the typical ~5-year milestone."
      }
    },
    {
      "id": "IOM2019-q63",
      "subject": "Community Medicine",
      "stem": "Provision of organization to not disclose information to others is:",
      "options": [
        "Privacy",
        "Confidentiality",
        "Accountability",
        "Regularity"
      ],
      "correctIndex": 1,
      "explanation": "Confidentiality is the obligation and institutional safeguard ensuring that identifiable personal or medical information shared in trust is not disclosed to unauthorized individuals without proper authorization.",
      "distractors": {
        "0": "Privacy refers more broadly to an individual's right to personal autonomy and control over access to themselves and their personal data.",
        "2": "Accountability refers to being answerable and responsible for actions, decisions, and compliance.",
        "3": "Regularity is not a standard bioethical or health-information confidentiality concept."
      }
    },
    {
      "id": "IOM2019-q64",
      "subject": "Pediatrics",
      "stem": "Which of the following drug is not used in child with Tetralogy of Fallot suffering from cyanosis after crying?",
      "options": [
        "Propranolol",
        "Isoprenaline",
        "Morphine",
        "Oxygen"
      ],
      "correctIndex": 1,
      "explanation": "During a hypercyanotic ('Tet') spell, isoprenaline (a beta-agonist) is avoided because beta-2 vasodilation reduces systemic vascular resistance while beta-1 stimulation increases heart rate and infundibular contractility, increasing right-to-left shunting across the VSD.",
      "distractors": {
        "0": "Propranolol is a beta-blocker used to relieve right ventricular outflow tract spasm and slow heart rate during Tet spells.",
        "2": "Morphine helps calm agitation/hyperpnea and relieve right ventricular infundibular spasm.",
        "3": "Supplemental oxygen is given as supportive therapy during cyanotic episodes."
      }
    },
    {
      "id": "IOM2019-q65",
      "subject": "Cardiology",
      "stem": "Artery responsible to carry blood in lower limb in patient of Coarctation of aorta is:",
      "options": [
        "Suprascapular artery",
        "Posterior Intercostal artery",
        "Subclavian artery",
        "Circumflex scapular artery"
      ],
      "correctIndex": 1,
      "explanation": "In coarctation of the aorta, collateral vessels from the subclavian and internal thoracic arteries feed into anterior and posterior intercostal arteries (causing inferior rib notching) to carry blood around the constriction into the descending aorta and lower extremities.",
      "distractors": {
        "0": "The suprascapular artery supplies muscles of the posterior scapula rather than serving as the primary intercostal collateral conduit to the descending aorta.",
        "2": "The subclavian artery originates proximal to typical coarctation and gives rise to collateral branches rather than directly supplying the lower limb.",
        "3": "The circumflex scapular artery supplies scapular musculature rather than acting as the intercostal aortic collateral pathway."
      }
    },
    {
      "id": "IOM2019-q66",
      "subject": "Pediatrics",
      "stem": "A Child is presented with diminished reflexes and acute onset of quadriparesis along with diminished vision. This is due to:",
      "options": [
        "Poliomyelitis",
        "Diphtheria",
        "Botulinism",
        "Porphyria"
      ],
      "correctIndex": 3,
      "explanation": "Acute porphyric neuropathy can cause acute limb weakness or quadriparesis with hyporeflexia/areflexia alongside autonomic and central/visual manifestations (such as visual blurring or posterior reversible encephalopathy during acute attacks).",
      "distractors": {
        "0": "Poliomyelitis causes asymmetric lower motor neuron paralysis without primary visual impairment.",
        "1": "Diphtheritic neuropathy typically causes early bulbar/palatal weakness and peripheral neuropathy rather than this presentation.",
        "2": "Botulism causes descending symmetric flaccid paralysis with prominent cranial nerve palsies (diplopia, ptosis, pupillary involvement)."
      }
    },
    {
      "id": "IOM2019-q67",
      "subject": "Pediatrics",
      "stem": "In HIV positive child, despite antibiotic treatment shortness of breath is not resolved. There is normal finding on auscultation and child is mild hypoxic. Digital Clubbing is present and there is reticulo-nodular pattern in Chest X ray. This is due to:",
      "options": [
        "Tuberculosis",
        "Pneumocystis carinii pneumonia",
        "JC virus",
        "Lymphoid interstitial Pneumonia"
      ],
      "correctIndex": 3,
      "explanation": "Lymphoid interstitial pneumonia (LIP) is a chronic HIV-associated interstitial lung disease in children characterized by insidious dyspnea, mild hypoxia, digital clubbing, and a reticular or reticulonodular pattern on chest radiograph.",
      "distractors": {
        "0": "Tuberculosis more typically presents with fever, weight loss, cough, and focal/cavitary or hilar/mediastinal findings rather than chronic clubbing with a reticulonodular pattern.",
        "1": "Pneumocystis pneumonia typically causes acute/subacute respiratory distress with marked hypoxia and diffuse interstitial/ground-glass infiltrates rather than chronic clubbing.",
        "2": "JC virus causes progressive multifocal leukoencephalopathy in the brain rather than chronic interstitial lung disease."
      }
    },
    {
      "id": "IOM2019-q68",
      "subject": "Obstetrics and Gynecology",
      "stem": "Most common symptoms of PCOD is:",
      "options": [
        "Hirsutism",
        "Weight Gain",
        "Menstrual irregularity",
        "Alopecia"
      ],
      "correctIndex": 2,
      "explanation": "Menstrual irregularity (oligomenorrhea, amenorrhea, or ovulatory dysfunction) is the most common clinical feature of polycystic ovary syndrome/PCOD.",
      "distractors": {
        "0": "Hirsutism is a common manifestation of hyperandrogenism, but menstrual irregularity occurs more frequently overall.",
        "1": "Weight gain is common, though PCOS also occurs in normal-weight women and menstrual irregularity is the classic most common symptom.",
        "3": "Androgenic scalp hair thinning (alopecia) is less common than menstrual irregularity."
      }
    },
    {
      "id": "IOM2019-q69",
      "subject": "Obstetrics and Gynecology",
      "stem": "Pregnancy gingivitis is seen in:",
      "options": [
        "1st month",
        "3rd month",
        "5th month",
        "8th month"
      ],
      "correctIndex": 1,
      "explanation": "Pregnancy gingivitis results from heightened gingival vascularity and inflammatory sensitivity to dental plaque driven by rising pregnancy hormones, typically appearing around the second to third month of gestation.",
      "distractors": {
        "0": "Onset is generally slightly later than the first month of pregnancy.",
        "2": "By the fifth month, pregnancy-associated gingival changes have usually already begun.",
        "3": "Gingival swelling/inflammation often peaks around the eighth month rather than starting then."
      }
    },
    {
      "id": "IOM2019-q70",
      "subject": "Obstetrics and Gynecology",
      "stem": "Delivery of head from chin to pubis in breech presentation is by:",
      "options": [
        "Piper's forceps",
        "Burn Marshal's method",
        "Mauricae technique",
        "Roberts maneuver"
      ],
      "correctIndex": 1,
      "explanation": "In the Burns-Marshall method for breech delivery, the infant's body is allowed to hang gently and is then swung upward in an arc toward the mother's abdomen as the head is delivered over the perineum.",
      "distractors": {
        "0": "Piper's forceps are specialized obstetric forceps applied to the aftercoming head in breech delivery.",
        "2": "The Mauriceau-Smellie-Veit maneuver uses finger flexion on the fetal jaw/occiput to maintain head flexion and guide delivery.",
        "3": "The McRoberts maneuver involves hyperflexing the maternal hips/thighs to relieve shoulder dystocia in cephalic deliveries."
      }
    },
    {
      "id": "IOM2019-q71",
      "subject": "Obstetrics and Gynecology",
      "stem": "Which of the following is the treatment of molar pregnancy?",
      "options": [
        "Dilatation and curettage",
        "Suction and Evacuation",
        "Hysterectomy",
        "Myomectomy"
      ],
      "correctIndex": 1,
      "explanation": "Suction curettage (suction evacuation) is the primary treatment to empty a hydatidiform mole while minimizing uterine trauma and preserving fertility, followed by serial beta-hCG monitoring.",
      "distractors": {
        "0": "Suction evacuation is preferred over sharp curettage alone to lower the risk of uterine perforation.",
        "2": "Hysterectomy is reserved for select older patients who have completed childbearing and carry higher gestational trophoblastic neoplasia risk.",
        "3": "Myomectomy removes uterine fibroids and is not treatment for a molar pregnancy."
      }
    },
    {
      "id": "IOM2019-q72",
      "subject": "Obstetrics and Gynecology",
      "stem": "Which of the following is the indication of expectant management of ectopic pregnancy?",
      "options": [
        "HCG < 1000 IU/L",
        "Ectopic mass < 3.5 cm",
        "Evidence of bleeding and rupture",
        "HCG < 5000 IU/L"
      ],
      "correctIndex": 0,
      "explanation": "Expectant management of a tubal ectopic pregnancy is restricted to hemodynamically stable, reliable patients with a low and falling serum beta-hCG (such as <1,000–1,500 IU/L), small unruptured mass, and no fetal cardiac activity.",
      "distractors": {
        "1": "Mass size alone is insufficient without low/declining beta-hCG and strict stability criteria.",
        "2": "Signs of rupture or intra-abdominal bleeding contraindicate expectant management and require urgent surgical intervention.",
        "3": "Higher beta-hCG levels up to 5,000 IU/L carry a much greater risk of tubal rupture and expectant failure."
      }
    },
    {
      "id": "IOM2019-q73",
      "subject": "ENT",
      "stem": "CSF rhinorrhea results from rupture of:",
      "options": [
        "Frontal sinus",
        "Ethmoidal sinus",
        "Tegmen tympani",
        "Cribriform plate"
      ],
      "correctIndex": 3,
      "explanation": "The cribriform plate of the ethmoid bone is thin and tightly adherent to the overlying dura and olfactory filaments, making fractures or defects here a classic source of cerebrospinal fluid rhinorrhea.",
      "distractors": {
        "0": "Posterior frontal sinus wall fractures can cause CSF leak, but the cribriform plate is the classic primary site.",
        "1": "Ethmoid roof injuries can also cause CSF leakage, though the cribriform plate is the classic answer.",
        "2": "The tegmen tympani forms the roof of the middle ear/mastoid and is associated with CSF otorrhea rather than direct nasal CSF leak."
      }
    },
    {
      "id": "IOM2019-q74",
      "subject": "Orthopedics",
      "stem": "Which of the following property is seen in non vascular fibular graft?",
      "options": [
        "Osteoconduction and Osteoinduction",
        "Osteoinduction and Osteogenesis",
        "Osteogenesis and Osteoconduction",
        "Osteoconduction, Osteogenesis and Osteoinduction"
      ],
      "correctIndex": 0,
      "explanation": "A non-vascularized fibular bone graft acts primarily as an osteoconductive structural scaffold while releasing matrix-bound factors that support osteoinduction, whereas living osteogenic cells largely do not survive without immediate microvascular perfusion.",
      "distractors": {
        "1": "Non-vascularized grafts lack reliable immediate osteogenesis compared with vascularized grafts and rely on structural osteoconduction.",
        "2": "Immediate osteogenesis is limited in non-vascularized grafts because transplanted cells undergo ischemia prior to revascularization.",
        "3": "Combined osteoconduction, osteoinduction, and osteogenesis together characterize fresh autogenous/vascularized bone rather than the non-vascular graft property selected here."
      }
    },
    {
      "id": "IOM2019-q75",
      "subject": "Pediatrics",
      "stem": "In an X ray of elbow, subperiosteal hemorrhage is seen with epiphyseal ring. This is caused by?",
      "options": [
        "Vitamin D deficiency",
        "Hypervitaminosis D",
        "Vitamin C deficiency",
        "Calcium deficiency"
      ],
      "correctIndex": 2,
      "explanation": "Vitamin C (ascorbic acid) is essential for prolyl/lysyl hydroxylation in collagen synthesis; deficiency (scurvy) causes capillary fragility, subperiosteal hemorrhages, and a sclerotic rim around ossification centers (Wimberger's ring).",
      "distractors": {
        "0": "Vitamin D deficiency causes rickets with metaphyseal cupping, fraying, and splaying rather than scurvy's subperiosteal hemorrhage and Wimberger ring.",
        "1": "Hypervitaminosis D produces hypercalcemia and dense metaphyseal bands/calcifications rather than subperiosteal bleeding.",
        "3": "Calcium deficiency contributes to rickets/osteomalacia rather than scurvy."
      }
    },
    {
      "id": "IOM2019-q76",
      "subject": "Orthopedics",
      "stem": "Meralgiaparesthetica results from compression of:",
      "options": [
        "Lateral cutaneous nerve of thigh",
        "Medial cutaneous nerve of thigh",
        "Femoral nerve",
        "Ilioinguinal nerve"
      ],
      "correctIndex": 0,
      "explanation": "Meralgia paresthetica is caused by entrapment or compression of the lateral femoral cutaneous nerve (commonly near the inguinal ligament), producing burning pain, tingling, or numbness over the anterolateral thigh.",
      "distractors": {
        "1": "The medial cutaneous nerve of the thigh supplies the medial thigh rather than the lateral thigh distribution of meralgia paresthetica.",
        "2": "The femoral nerve innervates anterior thigh extensors (quadriceps) and mediates the patellar reflex.",
        "3": "The ilioinguinal nerve supplies sensation to the inguinal region, root of the penis/scrotum or labium majus, and upper medial thigh."
      }
    },
    {
      "id": "IOM2019-q77",
      "subject": "Ophthalmology",
      "stem": "Aqueous humor is produced by:",
      "options": [
        "Iris",
        "Ciliary body",
        "Sclera",
        "Choroid"
      ],
      "correctIndex": 1,
      "explanation": "Aqueous humor is secreted into the posterior chamber by the non-pigmented epithelium of the ciliary processes of the ciliary body, circulating through the pupil into the anterior chamber before draining via the trabecular meshwork/Schlemm's canal.",
      "distractors": {
        "0": "The iris controls pupillary aperture and light entry rather than secreting aqueous humor.",
        "2": "The sclera provides the dense fibrous outer protective coat of the globe.",
        "3": "The choroid is the vascular layer supplying oxygen and nutrients to the outer retina."
      }
    },
    {
      "id": "IOM2019-q78",
      "subject": "Dermatology",
      "stem": "Drug of choice in severe psoriasis is:",
      "options": [
        "Usketimumab",
        "Adalimumab",
        "Rituximab",
        "Efalizumab"
      ],
      "correctIndex": 1,
      "explanation": "Adalimumab, a monoclonal anti-TNF-alpha antibody, is a well-established biologic therapy used for moderate-to-severe plaque psoriasis.",
      "distractors": {
        "0": "Ustekinumab (spelled 'Usketimumab' in the stem) is an IL-12/23 inhibitor rather than the option selected here.",
        "2": "Rituximab targets CD20 on B cells and is used mainly in hematologic malignancies and selected autoimmune/vasculitic disorders rather than as a primary psoriasis agent.",
        "3": "Efalizumab was withdrawn from clinical use due to progressive multifocal leukoencephalopathy."
      }
    },
    {
      "id": "IOM2019-q79",
      "subject": "Dermatology",
      "stem": "Hay fever with dermatitis is an example of:",
      "options": [
        "Allergic dermatitis",
        "Irritant contact dermatitis",
        "Atopic dermatitis",
        "Anaphylaxis"
      ],
      "correctIndex": 2,
      "explanation": "Atopic dermatitis frequently coexists with allergic rhinitis ('hay fever') and asthma as part of the atopic triad driven by hereditary atopic predisposition, IgE reactivity, and skin barrier dysfunction.",
      "distractors": {
        "0": "Allergic contact dermatitis is a localized Type IV delayed hypersensitivity reaction to a specific exogenous allergen.",
        "1": "Irritant contact dermatitis results from direct chemical or physical epidermal damage rather than an atopic diathesis with hay fever.",
        "3": "Anaphylaxis is an acute, systemic, potentially fatal hypersensitivity reaction rather than chronic hay fever with eczema/dermatitis."
      }
    },
    {
      "id": "IOM2019-q80",
      "subject": "Anesthesia",
      "stem": "Paralysing agent of choice in rapid sequence intubation is:",
      "options": [
        "Vecuronium",
        "Atracurium",
        "Rocuronium",
        "Suxamethonium"
      ],
      "correctIndex": 3,
      "explanation": "Suxamethonium (succinylcholine) is a depolarizing neuromuscular blocker with rapid onset (within ~1 minute) and short duration of action, making it a classic agent for rapid sequence intubation when no contraindications exist.",
      "distractors": {
        "0": "Vecuronium has a slower onset and longer duration than suxamethonium.",
        "1": "Atracurium has an intermediate onset (~2–3 minutes) and is less rapid than suxamethonium.",
        "2": "High-dose rocuronium is an alternative non-depolarizing RSI option, whereas suxamethonium is selected here."
      }
    },
    {
      "id": "IOM2019-q81",
      "subject": "Anesthesia",
      "stem": "Local anesthesia act by:",
      "options": [
        "Blocking sodium channel",
        "Blocking sodium potassium pump",
        "Opening potassium channel",
        "Blocking ATP synthesis"
      ],
      "correctIndex": 0,
      "explanation": "Local anesthetics reversibly bind voltage-gated sodium channels from the intracellular side, preventing sodium influx, membrane depolarization, and action potential conduction along peripheral nerve fibers.",
      "distractors": {
        "1": "Local anesthetics act directly on voltage-gated Na+ channels rather than primarily inhibiting the Na+/K+-ATPase pump.",
        "2": "Opening potassium channels is not the primary mechanism of local anesthetic nerve blockade.",
        "3": "Local anesthetics do not act by blocking cellular ATP synthesis."
      }
    },
    {
      "id": "IOM2019-q82",
      "subject": "Internal Medicine",
      "stem": "Non shockable rhythm in advanced cardiac life support is:",
      "options": [
        "Ventricular tachycardia with pulse",
        "Pulseless ventricular tachycardia",
        "Pulseless electrical activity",
        "Ventricular fibrillation"
      ],
      "correctIndex": 2,
      "explanation": "In resuscitation algorithms, non-shockable cardiac arrest rhythms are pulseless electrical activity (PEA) and asystole, managed with high-quality CPR and epinephrine rather than defibrillation.",
      "distractors": {
        "0": "Ventricular tachycardia with a palpable pulse is a perfusing tachyarrhythmia rather than a cardiac arrest rhythm.",
        "1": "Pulseless ventricular tachycardia is a shockable cardiac arrest rhythm.",
        "3": "Ventricular fibrillation is a shockable cardiac arrest rhythm."
      }
    },
    {
      "id": "IOM2019-q83",
      "subject": "Radiology",
      "stem": "Lead pipe appearance in Barium enema is seen in:",
      "options": [
        "Ulcerative Colitis",
        "Crohn's disease",
        "Diverticulitis",
        "Carcinoma Colon"
      ],
      "correctIndex": 0,
      "explanation": "Chronic ulcerative colitis produces continuous mucosal and submucosal inflammation with loss of haustral folds and lumen shortening/narrowing, creating a smooth, rigid 'lead-pipe' colon on barium enema.",
      "distractors": {
        "1": "Crohn's disease classically features discontinuous ('skip') lesions, longitudinal ulcers, cobblestone mucosa, strictures, or fistulas.",
        "2": "Diverticulitis demonstrates colonic diverticula with focal pericolic inflammation or narrowing rather than a uniform lead-pipe colon.",
        "3": "Colonic carcinoma typically produces an irregular mass or annular 'apple-core' narrowing."
      }
    },
    {
      "id": "IOM2019-q84",
      "subject": "Psychiatry",
      "stem": "Which of the following is the Schneider's first rank symptom?",
      "options": [
        "Delusion of grandiosity",
        "Delusion of control",
        "Somatic delusion",
        "Delusional perception"
      ],
      "correctIndex": 1,
      "explanation": "Delusions of control—experiencing one's actions, impulses, or feelings as externally controlled—are one of Kurt Schneider's first-rank symptoms historically described in schizophrenia.",
      "distractors": {
        "0": "Delusions of grandiosity are not classified among Schneider's first-rank symptoms.",
        "2": "Somatic delusions are not part of Schneider's first-rank symptom list.",
        "3": "Delusional perception is not the option selected here."
      }
    },
    {
      "id": "IOM2019-q85",
      "subject": "Psychiatry",
      "stem": "Acute stress disorder differs from Post traumatic stress disorder in:",
      "options": [
        "Trauma",
        "Sudden onset",
        "Duration of symptom",
        "Severity of symptoms"
      ],
      "correctIndex": 2,
      "explanation": "Acute stress disorder and post-traumatic stress disorder follow trauma exposure with overlapping intrusion, negative mood, dissociative, avoidance, and arousal symptoms, but are distinguished by symptom duration (3 days to 1 month for ASD vs. persisting beyond 1 month for PTSD).",
      "distractors": {
        "0": "Both acute stress disorder and post-traumatic stress disorder require exposure to traumatic stress.",
        "1": "Suddenness of onset is not the defining diagnostic boundary between ASD and PTSD.",
        "3": "Severity varies across individuals and does not define the boundary between ASD and PTSD."
      }
    },
    {
      "id": "IOM2019-q86",
      "subject": "Community Medicine",
      "stem": "Precision of random sample is increased by increasing:",
      "options": [
        "Knowledge of researcher",
        "Sample size",
        "Variance Number",
        "Manpower"
      ],
      "correctIndex": 1,
      "explanation": "Increasing the random sample size narrows the standard error of the estimator (which is inversely proportional to the square root of sample size), thereby increasing precision and narrowing confidence intervals.",
      "distractors": {
        "0": "Researcher knowledge improves study design and interpretation but does not by itself reduce sampling error of a random sample.",
        "2": "Greater population variance increases standard error and reduces precision for a fixed sample size.",
        "3": "Additional manpower can speed data collection but does not directly increase statistical precision."
      }
    },
    {
      "id": "IOM2019-q87",
      "subject": "Community Medicine",
      "stem": "Type I error is when hypothesis is:",
      "options": [
        "True but rejected",
        "True but accepted",
        "False but accepted",
        "False but rejected"
      ],
      "correctIndex": 0,
      "explanation": "A Type I error (alpha error) occurs when the null hypothesis is actually true in the population, yet the statistical test rejects it—yielding a false-positive conclusion of an effect or difference.",
      "distractors": {
        "1": "Retaining/not rejecting a true null hypothesis is a correct decision (probability = 1 - alpha).",
        "2": "Failing to reject a false null hypothesis is a Type II error (beta error).",
        "3": "Rejecting a false null hypothesis is a correct decision corresponding to statistical power (1 - beta)."
      }
    },
    {
      "id": "IOM2019-q88",
      "subject": "Community Medicine",
      "stem": "Richest source of carotene is:",
      "options": [
        "Stinging Nettle",
        "Colocasia",
        "Spinach",
        "Radish Leaves"
      ],
      "correctIndex": 1,
      "explanation": "Colocasia (taro) leaves are a dark green leafy vegetable exceptionally rich in beta-carotene (provitamin A carotenoids) in South Asian dietary assessment.",
      "distractors": {
        "0": "Stinging nettle contains carotenoids, but colocasia is the specific source selected here.",
        "2": "Spinach provides carotenoids as well, though colocasia is selected here.",
        "3": "Radish leaves have lower provitamin A content than the selected choice."
      }
    },
    {
      "id": "IOM2019-q89",
      "subject": "Community Medicine",
      "stem": "The level of prevalence of Bitot's spot above which it is regarded as public health problem is:",
      "options": [
        "0.1%",
        "0.5%",
        "1%",
        "10%"
      ],
      "correctIndex": 1,
      "explanation": "In public health nutrition surveillance for vitamin A deficiency, a prevalence of Bitot's spots exceeding 0.5% in children aged 6–59 months is a standard threshold indicating a public health problem.",
      "distractors": {
        "0": "0.1% is below the 0.5% Bitot's spot public health threshold.",
        "2": "1% is above the 0.5% threshold for Bitot's spots.",
        "3": "10% is far above the threshold for Bitot's spots."
      }
    },
    {
      "id": "IOM2019-q90",
      "subject": "Community Medicine",
      "stem": "Spastic paralysis is caused by:",
      "options": [
        "Lathyrus",
        "Sanguinarine",
        "Strychnine",
        "Organophosphorous poisoning"
      ],
      "correctIndex": 0,
      "explanation": "Neurolathyrism—caused by prolonged consumption of Lathyrus sativus (khesari dal) containing the neurotoxin beta-ODAP—damages upper motor/corticospinal pathways and causes irreversible spastic paraparesis/paralysis of the lower limbs.",
      "distractors": {
        "1": "Sanguinarine from Argemone mexicana seed oil contamination causes epidemic dropsy with edema, glaucoma, and cardiac failure.",
        "2": "Strychnine blocks inhibitory glycine receptors in the spinal cord, causing painful extensor spasms and convulsions rather than chronic spastic paralysis.",
        "3": "Organophosphate poisoning inhibits acetylcholinesterase, causing muscarinic, nicotinic, and central cholinergic toxicity."
      }
    },
    {
      "id": "IOM2019-q91",
      "subject": "Community Medicine",
      "stem": "The level of prevalence of anemia in women aged 15-49 years, according to NDHS, 2016 is:",
      "options": [
        "21%",
        "31%",
        "41%",
        "51%"
      ],
      "correctIndex": 2,
      "explanation": "The Nepal Demographic and Health Survey (NDHS) 2016 reported an overall prevalence of 41% for any anemia among women aged 15–49 years.",
      "distractors": {
        "0": "21% does not reflect the NDHS 2016 prevalence of any anemia in women aged 15–49.",
        "1": "31% does not reflect the NDHS 2016 prevalence of any anemia in women aged 15–49.",
        "3": "51% is higher than the 41% prevalence reported in NDHS 2016."
      }
    },
    {
      "id": "IOM2019-q92",
      "subject": "Community Medicine",
      "stem": "Which of the following has least pregnancy rates per year used:",
      "options": [
        "Condom",
        "IUD",
        "Spermicidal Cream",
        "Oral contraceptive pills"
      ],
      "correctIndex": 1,
      "explanation": "Intrauterine devices (IUDs) provide long-acting, user-independent contraception with very low annual pregnancy rates (<1%), substantially lower than condoms, spermicides, or typical daily oral contraceptive pill use.",
      "distractors": {
        "0": "Condoms have a higher annual typical-use pregnancy rate than IUDs.",
        "2": "Spermicidal creams used alone have a relatively high annual failure/pregnancy rate.",
        "3": "Oral contraceptive pills have a higher typical-use annual pregnancy rate than IUDs due to adherence/missed-pill factors."
      }
    },
    {
      "id": "IOM2019-q93",
      "subject": "Community Medicine",
      "stem": "Target of Maternal Mortality Rate by 2030 is:",
      "options": [
        "25/100000 live birth",
        "50/100000 live birth",
        "70/100000 live birth",
        "125/100000 live birth"
      ],
      "correctIndex": 2,
      "explanation": "Under Sustainable Development Goal (SDG) Target 3.1, the global target by 2030 is to reduce the maternal mortality ratio to fewer than 70 per 100,000 live births.",
      "distractors": {
        "0": "25 per 100,000 live births is below the 70 per 100,000 live births global SDG 2030 target.",
        "1": "50 per 100,000 live births is below the 70 per 100,000 live births global SDG 2030 target.",
        "3": "125 per 100,000 live births is above the 70 per 100,000 live births global SDG 2030 target."
      }
    },
    {
      "id": "IOM2019-q94",
      "subject": "Community Medicine",
      "stem": "Distance of water source and latrine should be maintained at:",
      "options": [
        "15 ft",
        "50 ft",
        "100 ft",
        "150 ft"
      ],
      "correctIndex": 1,
      "explanation": "In environmental health and sanitation guidelines commonly referenced in public health curricula, a minimum separation of 50 feet (~15 meters) is recommended between a drinking-water source and a latrine to reduce microbial contamination risk.",
      "distractors": {
        "0": "15 feet provides insufficient buffer distance against groundwater and soil pathogen migration.",
        "2": "100 feet differs from the 50-foot standard specified here.",
        "3": "150 feet exceeds the 50-foot distance specified here."
      }
    },
    {
      "id": "IOM2019-q95",
      "subject": "Microbiology",
      "stem": "Vector of Scrub Typhus is:",
      "options": [
        "Rat Flea",
        "Sand fly",
        "Mosquito",
        "Mites"
      ],
      "correctIndex": 3,
      "explanation": "Scrub typhus, caused by Orientia tsutsugamushi, is transmitted to humans by the bite of larval trombiculid mites (chiggers), particularly Leptotrombidium species.",
      "distractors": {
        "0": "Rat fleas transmit Yersinia pestis (plague) and Rickettsia typhi (murine typhus).",
        "1": "Sand flies transmit Leishmania species (leishmaniasis) and phleboviruses.",
        "2": "Mosquitoes transmit vector-borne diseases such as malaria, dengue, chikungunya, Zika, and lymphatic filariasis."
      }
    },
    {
      "id": "IOM2019-q96",
      "subject": "Obstetrics and Gynecology",
      "stem": "Vaccine contraindicated in pregnancy is:",
      "options": [
        "Rabies",
        "Hepatitis A",
        "Varicella",
        "Tetanus"
      ],
      "correctIndex": 2,
      "explanation": "Varicella vaccine contains live-attenuated varicella-zoster virus and is contraindicated during pregnancy due to theoretical fetal risk from live-attenuated vaccines.",
      "distractors": {
        "0": "Rabies vaccine is an inactivated vaccine and is not contraindicated when post-exposure prophylaxis is needed during pregnancy.",
        "1": "Hepatitis A vaccine is an inactivated vaccine that can be administered during pregnancy when indicated.",
        "3": "Tetanus toxoid vaccine is routinely given during pregnancy to prevent maternal and neonatal tetanus."
      }
    },
    {
      "id": "IOM2019-q97",
      "subject": "Community Medicine",
      "stem": "Inner subjective though of an individual towards other person is:",
      "options": [
        "Attitude",
        "Belief",
        "Knowledge",
        "Values"
      ],
      "correctIndex": 0,
      "explanation": "An attitude reflects an individual's internal evaluative stance, feelings, and thoughts directed toward another person, group, object, or idea.",
      "distractors": {
        "1": "A belief represents cognitive acceptance or conviction that a proposition or fact is true.",
        "2": "Knowledge refers to factual information, concepts, or understanding acquired through learning or experience.",
        "3": "Values are deep-seated core principles or standards of what is important or desirable."
      }
    },
    {
      "id": "IOM2019-q98",
      "subject": "Microbiology",
      "stem": "Disease caused by tick:",
      "options": [
        "Dengue",
        "Yellow fever",
        "Relapsing fever",
        "Jaundice"
      ],
      "correctIndex": 2,
      "explanation": "Tick-borne relapsing fever is caused by spirochetes of the genus Borrelia transmitted by the bite of infected soft ticks (Ornithodoros species), producing recurrent febrile episodes.",
      "distractors": {
        "0": "Dengue is transmitted by Aedes mosquitoes rather than ticks.",
        "1": "Yellow fever is an arboviral disease transmitted by mosquitoes rather than ticks.",
        "3": "Jaundice is a clinical sign of hyperbilirubinemia rather than a tick-borne infection."
      }
    },
    {
      "id": "IOM2019-q99",
      "subject": "Community Medicine",
      "stem": "Reliability of screening test in community is increased by:",
      "options": [
        "Positive predictive value",
        "Sensitivity",
        "Specificity",
        "Negative predictive value"
      ],
      "correctIndex": 1,
      "explanation": "In community screening programs aimed at early case detection without missing affected individuals, high sensitivity increases the proportion of true cases identified and reduces false negatives.",
      "distractors": {
        "0": "Positive predictive value varies strongly with disease prevalence in the screened population.",
        "2": "High specificity reduces false positives and is especially important for confirmatory testing, whereas sensitivity is selected here.",
        "3": "Negative predictive value depends on both test performance and underlying prevalence."
      }
    },
    {
      "id": "IOM2019-q100",
      "subject": "Community Medicine",
      "stem": "Best method to teach making of ORS in urban slum is:",
      "options": [
        "Poster presentation",
        "Demonstration",
        "Lecture",
        "Role play"
      ],
      "correctIndex": 1,
      "explanation": "Practical demonstration—showing exact water measurement, sachet dilution, and mixing step-by-step, ideally followed by caregiver return demonstration—is the most effective way to teach oral rehydration solution (ORS) preparation in urban slum communities.",
      "distractors": {
        "0": "Posters serve as visual reminders but are less effective on their own for teaching accurate measurement and mixing steps.",
        "2": "Lectures are largely passive and less effective than hands-on demonstration for practical household skills.",
        "3": "Role play is better suited for practicing interpersonal communication or counseling scenarios than teaching step-by-step ORS mixing."
      }
    }
    ]
  },
  {
    id: 'iom-2018',
    board: 'IOM',
    year: 2018,
    label: 'IOM 2018',
    questions: [
      {
      "id": "IOM2018-q1",
      "subject": "Anatomy",
      "stem": "Musculocutaneous nerve ends as",
      "options": [
        "Medial cutaneous nerves of arm",
        "Medial cutaneous nerve of forearm",
        "Lateral cutaneous nerve of forearm",
        "Medial cutaneous nerve of arm"
      ],
      "correctIndex": 2,
      "explanation": "After piercing coracobrachialis and running between brachialis and biceps brachii, the musculocutaneous nerve continues past the elbow as the lateral cutaneous nerve of the forearm.",
      "distractors": {
        "0": "Medial cutaneous nerves of the arm and forearm arise from the medial cord of the brachial plexus (and note option A and D are duplicated in the printed stem).",
        "1": "Medial cutaneous nerves of the arm and forearm arise from the medial cord of the brachial plexus.",
        "3": "Medial cutaneous nerves of the arm and forearm arise from the medial cord of the brachial plexus (duplicated option)."
      }
    },
    {
      "id": "IOM2018-q2",
      "subject": "Anatomy",
      "stem": "Spinal cord ends at the lower border of",
      "options": [
        "L1–L2",
        "L2–L3",
        "L3–L4",
        "L4–L5"
      ],
      "correctIndex": 0,
      "explanation": "In adults, the conus medullaris typically terminates at the lower border of the L1 vertebra (or L1–L2 intervertebral disc), whereas in neonates it lies lower (around L3).",
      "distractors": {
        "1": "L2–L3 is lower than standard adult termination (though L3 is typical at birth).",
        "2": "L3–L4 is lower than standard adult termination.",
        "3": "L4–L5 is in the lumbar cistern zone below the spinal cord."
      }
    },
    {
      "id": "IOM2018-q3",
      "subject": "Anatomy",
      "stem": "Fourth parapharyngeal pouch develops into",
      "options": [
        "Superior parathyroid",
        "Inferior parathyroid",
        "C cells of thyroid gland",
        "Thymus"
      ],
      "correctIndex": 0,
      "explanation": "The dorsal wing of the fourth pharyngeal pouch gives rise to the superior parathyroid glands.",
      "distractors": {
        "1": "The inferior parathyroid glands arise from the third pharyngeal pouch.",
        "2": "Parafollicular (C) cells derive primarily from the ultimobranchial body (neural crest via the fourth/fifth pouch complex).",
        "3": "The thymus arises from the third pharyngeal pouch."
      }
    },
    {
      "id": "IOM2018-q4",
      "subject": "Anatomy",
      "stem": "Cricothyroid muscle develops from mesoderm of",
      "options": [
        "3rd pharyngeal arch",
        "4th pharyngeal arch",
        "5th pharyngeal arch",
        "6th pharyngeal arch"
      ],
      "correctIndex": 1,
      "explanation": "The cricothyroid muscle is innervated by the external laryngeal nerve (branch of the superior laryngeal nerve, CN X) and develops from the 4th pharyngeal arch mesoderm.",
      "distractors": {
        "0": "The 3rd arch forms stylopharyngeus (CN IX).",
        "2": "A distinct 5th pharyngeal arch is rudimentary/absent in humans.",
        "3": "Most intrinsic laryngeal muscles develop from the 6th pharyngeal arch (recurrent laryngeal nerve)."
      }
    },
    {
      "id": "IOM2018-q5",
      "subject": "Anatomy",
      "stem": "Cystic artery is a branch of",
      "options": [
        "Common hepatic artery",
        "Gastroduodenal artery",
        "Right hepatic artery",
        "Left hepatic artery"
      ],
      "correctIndex": 2,
      "explanation": "The cystic artery classically originates from the right hepatic artery within Calot's (hepatocystic) triangle to supply the gallbladder.",
      "distractors": {
        "0": "Common hepatic artery is not the standard origin of the cystic artery.",
        "1": "Gastroduodenal artery is not the standard origin of the cystic artery.",
        "3": "Left hepatic artery is not the standard origin of the cystic artery."
      }
    },
    {
      "id": "IOM2018-q6",
      "subject": "Anatomy",
      "stem": "Cremasteric fascia is continuation of",
      "options": [
        "External oblique",
        "Fascia transversalis",
        "Internal oblique",
        "Rectus abdominis"
      ],
      "correctIndex": 2,
      "explanation": "The cremasteric fascia and cremaster muscle are derived from the internal oblique muscle layer of the anterior abdominal wall.",
      "distractors": {
        "0": "External oblique forms the external spermatic fascia.",
        "1": "Fascia transversalis forms the internal spermatic fascia.",
        "3": "Rectus abdominis is an anterior strap muscle and does not form the cremasteric fascia."
      }
    },
    {
      "id": "IOM2018-q7",
      "subject": "Anatomy",
      "stem": "Parotid gland is directly pierced by",
      "options": [
        "Common facial vein",
        "Retromandibular vein",
        "Posterior auricular vein",
        "Ascending pharyngeal vein"
      ],
      "correctIndex": 1,
      "explanation": "Within the substance of the parotid gland lie the external carotid artery, retromandibular vein, and facial nerve (CN VII).",
      "distractors": {
        "0": "Common facial vein does not directly pierce the parotid gland substance.",
        "2": "Posterior auricular vein does not directly pierce the parotid gland substance.",
        "3": "Ascending pharyngeal vein does not directly pierce the parotid gland substance."
      }
    },
    {
      "id": "IOM2018-q8",
      "subject": "Biochemistry",
      "stem": "25-hydroxy-cholecalciferol is converted into 1,25-dihydroxycholecalciferol in which organ?",
      "options": [
        "Kidney",
        "Liver",
        "Thyroid",
        "Bone Marrow"
      ],
      "correctIndex": 0,
      "explanation": "Renal proximal tubular 1-alpha-hydroxylase converts 25-hydroxyvitamin D (calcidiol) into active 1,25-dihydroxyvitamin D (calcitriol).",
      "distractors": {
        "1": "The liver converts cholecalciferol into 25-hydroxyvitamin D via 25-hydroxylase.",
        "2": "The thyroid does not perform this primary vitamin D activation step.",
        "3": "Bone marrow does not perform this primary vitamin D activation step."
      }
    },
    {
      "id": "IOM2018-q9",
      "subject": "Physiology",
      "stem": "Onset and progress of puberty in female is due",
      "options": [
        "Estrogen",
        "Progesterone",
        "GnRH",
        "FSH"
      ],
      "correctIndex": 0,
      "explanation": "Rising estradiol levels drive breast development (thelarche), growth spurt, and female secondary sexual maturation during puberty (printed key marks A, while pulsatile GnRH initiates HPG axis reactivation centrally).",
      "distractors": {
        "1": "Progesterone rises mainly post-ovulation/luteal phase.",
        "2": "GnRH triggers axis reactivation centrally rather than directly driving peripheral secondary sex traits.",
        "3": "FSH stimulates follicular recruitment rather than directly driving somatic secondary sex traits."
      }
    },
    {
      "id": "IOM2018-q10",
      "subject": "Pathology",
      "stem": "M spike in serum electrophoresis is seen in",
      "options": [
        "Alpha chain disease",
        "Leukemia",
        "Waldenstrom's macroglobulinemia",
        "Hypercalcemia"
      ],
      "correctIndex": 2,
      "explanation": "Waldenstrom's macroglobulinemia is a lymphoplasmacytic lymphoma producing a monoclonal IgM paraprotein that yields a sharp M spike on serum protein electrophoresis.",
      "distractors": {
        "0": "Alpha chain disease (heavy chain disease) often lacks a discrete sharp spike or shows a broad band.",
        "1": "Leukemias typically do not present with a classic monoclonal M spike.",
        "3": "Hypercalcemia can cause a broad band rather than a sharp M spike."
      }
    },
    {
      "id": "IOM2018-q11",
      "subject": "Biochemistry",
      "stem": "Role of vitamin D is",
      "options": [
        "Osteoclast activation",
        "Absorption of calcium",
        "Bone resorption",
        "Calcitonin activation"
      ],
      "correctIndex": 1,
      "explanation": "Calcitriol (active vitamin D) increases intestinal calcium (and phosphate) absorption to support bone mineralization and maintain calcium homeostasis.",
      "distractors": {
        "0": "Vitamin D promotes mineralization rather than direct net osteoclast activation as its primary role.",
        "2": "Vitamin D supports bone mineralization rather than net bone resorption.",
        "3": "Vitamin D does not activate calcitonin."
      }
    },
    {
      "id": "IOM2018-q12",
      "subject": "Community Medicine",
      "stem": "Temperature and dissolved oxygen content in water surface is related",
      "options": [
        "Direct Relation",
        "Inverse relation",
        "No relation",
        "Depends upon environmental condition"
      ],
      "correctIndex": 1,
      "explanation": "Gas solubility in water decreases as temperature rises, so warmer water holds less dissolved oxygen (inverse relationship).",
      "distractors": {
        "0": "A direct relationship is opposite to gas solubility physics.",
        "2": "Temperature has a clear physical effect on dissolved gas solubility.",
        "3": "Dissolved oxygen solubility shows a predictable inverse relationship with water temperature."
      }
    },
    {
      "id": "IOM2018-q13",
      "subject": "Physiology",
      "stem": "Which of the following is increased if the liver is removed",
      "options": [
        "Fibrinogen",
        "Conjugated bilirubin",
        "Glucose",
        "Estrogen"
      ],
      "correctIndex": 3,
      "explanation": "The liver metabolizes and conjugates estrogens for biliary/urinary excretion, so loss of hepatic function raises circulating estrogen levels (printed key marks D; unconjugated bilirubin also rises with loss of hepatic conjugation).",
      "distractors": {
        "0": "Fibrinogen is synthesized by the liver and falls in liver failure.",
        "1": "Conjugated bilirubin formation requires hepatocyte conjugation, whereas unconjugated bilirubin rises more prominently.",
        "2": "Glucose tends to fall due to impaired glycogenolysis and gluconeogenesis."
      }
    },
    {
      "id": "IOM2018-q14",
      "subject": "Physiology",
      "stem": "Which of the following doesn't change with age?",
      "options": [
        "Hematocrit",
        "OGTT",
        "GFR",
        "FEV1"
      ],
      "correctIndex": 0,
      "explanation": "In healthy older adults, baseline hematocrit is generally preserved unless anemia is present, whereas GFR, FEV1, and glucose tolerance typically decline/worsen with age.",
      "distractors": {
        "1": "2-hour post-load glucose on OGTT tends to rise with age-related insulin resistance.",
        "2": "GFR progressively declines with normal aging.",
        "3": "FEV1 progressively declines with normal aging."
      }
    },
    {
      "id": "IOM2018-q15",
      "subject": "Biochemistry",
      "stem": "Cholesterol content of cell wall is correlated with ?",
      "options": [
        "Thickness",
        "Ion permeability",
        "Fluidity",
        "Hydrophobicity"
      ],
      "correctIndex": 2,
      "explanation": "Cholesterol acts as a bidirectional fluid buffer in lipid bilayers—reducing excess fluidity at high temperatures and preventing acyl chain packing/solidification at low temperatures.",
      "distractors": {
        "0": "Thickness is not the classic primary biophysical property correlated with cholesterol in exam questions.",
        "1": "Ion permeability is not the primary classic correlation.",
        "3": "Hydrophobicity is not the primary classic correlation."
      }
    },
    {
      "id": "IOM2018-q16",
      "subject": "Physiology",
      "stem": "Which of the following is associated with spastic cardiac contraction?",
      "options": [
        "Increase in ECF potassium",
        "Decrease in ECF calcium",
        "Sympathetic activity",
        "Decrease in ECF potassium"
      ],
      "correctIndex": 3,
      "explanation": "Following the printed key (D), altered extracellular potassium affects membrane excitability, while noting that sustained/spastic myocardial contraction is classically driven by elevated extracellular calcium.",
      "distractors": {
        "0": "Increased ECF potassium depolarizes and inactivates sodium channels leading to flaccidity and conduction block.",
        "1": "Decreased ECF calcium reduces contractility rather than causing spasticity.",
        "2": "Sympathetic activity increases rate and contractility rather than being the marked key here."
      }
    },
    {
      "id": "IOM2018-q17",
      "subject": "Physiology",
      "stem": "Insulin causes uptake of glucose in",
      "options": [
        "Liver",
        "Kidney",
        "Skeletal muscle",
        "Brain"
      ],
      "correctIndex": 2,
      "explanation": "Skeletal muscle (along with adipose tissue) relies on insulin-stimulated GLUT4 translocation to rapidly take up glucose after a meal.",
      "distractors": {
        "0": "Hepatocytes use insulin-independent GLUT2.",
        "1": "Renal tubular glucose handling is not primarily driven by insulin-stimulated GLUT4 uptake.",
        "3": "Brain/neurons primarily use GLUT1/GLUT3 independently of insulin."
      }
    },
    {
      "id": "IOM2018-q18",
      "subject": "Biochemistry",
      "stem": "Major source of gluconeogenesis",
      "options": [
        "Protein",
        "Fatty acid",
        "Glycerol",
        "Fat"
      ],
      "correctIndex": 0,
      "explanation": "Amino acids (especially alanine and glutamine from proteolysis/protein turnover) serve as the largest carbon source for hepatic gluconeogenesis during fasting.",
      "distractors": {
        "1": "Even-chain fatty acids cannot yield net glucose in animals because acetyl-CoA cannot be converted to pyruvate.",
        "2": "Glycerol from lipolysis contributes a smaller fraction than amino acids.",
        "3": "Fatty acids from fat cannot yield net glucose via beta-oxidation/TCA."
      }
    },
    {
      "id": "IOM2018-q19",
      "subject": "Biochemistry",
      "stem": "A child presented with vomiting, lactic acidosis and failure to thrive. Her parents told the doctor that she was suffering from a disease called pyruvate carboxylase deficiency. This enzyme converts pyruvate into",
      "options": [
        "Acetyl-CoA",
        "Lactate",
        "Alanine",
        "Oxaloacetate"
      ],
      "correctIndex": 3,
      "explanation": "Pyruvate carboxylase is a biotin-dependent mitochondrial enzyme that carboxylates pyruvate into oxaloacetate, replenishing TCA cycle intermediates and enabling gluconeogenesis.",
      "distractors": {
        "0": "Pyruvate dehydrogenase converts pyruvate to acetyl-CoA.",
        "1": "Lactate dehydrogenase converts pyruvate to lactate.",
        "2": "Alanine aminotransferase forms alanine from pyruvate."
      }
    },
    {
      "id": "IOM2018-q20",
      "subject": "Biochemistry",
      "stem": "Instant energy is given by",
      "options": [
        "Glucose",
        "Sucrose",
        "Maltose",
        "Glycogen"
      ],
      "correctIndex": 0,
      "explanation": "Glucose is a monosaccharide that can be immediately absorbed and oxidized via glycolysis without prior enzymatic hydrolysis.",
      "distractors": {
        "1": "Sucrose is a disaccharide requiring digestive cleavage.",
        "2": "Maltose is a disaccharide requiring digestive cleavage.",
        "3": "Glycogen is a polymeric storage form requiring glycogenolysis."
      }
    },
    {
      "id": "IOM2018-q21",
      "subject": "Physiology",
      "stem": "Which of the following is most common interstitial fluid buffer?",
      "options": [
        "Carbonic acid",
        "H2PO4",
        "Hemoglobin",
        "Anions containing histidine"
      ],
      "correctIndex": 0,
      "explanation": "The carbonic acid–bicarbonate buffer pair is central to extracellular and interstitial acid-base buffering (printed key marks A).",
      "distractors": {
        "1": "Inorganic phosphate is more prominent intracellularly and in renal tubular fluid.",
        "2": "Hemoglobin is confined to red blood cells.",
        "3": "Histidine-containing proteins are less prominent as the primary interstitial buffer in this key."
      }
    },
    {
      "id": "IOM2018-q22",
      "subject": "Pharmacology",
      "stem": "Hidden component of over the counter (OTC) antitussives is:",
      "options": [
        "Sympathomimetics",
        "Alcohol",
        "Caffeine",
        "Codeine"
      ],
      "correctIndex": 1,
      "explanation": "Many liquid OTC cough/cold syrups contain ethanol as a solvent/vehicle.",
      "distractors": {
        "0": "Sympathomimetics are decongestants rather than the hidden antitussive solvent.",
        "2": "Caffeine is not a standard hidden antitussive base.",
        "3": "Codeine is typically a prescription opioid antitussive rather than a hidden OTC staple."
      }
    },
    {
      "id": "IOM2018-q23",
      "subject": "Pharmacology",
      "stem": "Torsad de pointes is caused by",
      "options": [
        "Verapamil",
        "Quinidine",
        "Phenytoin",
        "Alcohol"
      ],
      "correctIndex": 1,
      "explanation": "Class IA antiarrhythmics like quinidine block cardiac potassium channels, prolonging the QT interval and predisposing to torsades de pointes.",
      "distractors": {
        "0": "Verapamil generally does not cause classic QT-prolongation torsades de pointes.",
        "2": "Phenytoin generally does not cause classic QT-prolongation torsades de pointes.",
        "3": "Alcohol is more classically linked to atrial arrhythmias ('holiday heart')."
      }
    },
    {
      "id": "IOM2018-q24",
      "subject": "Pharmacology",
      "stem": "Which of the following is both alpha and beta blocker",
      "options": [
        "Propranolol",
        "Pindolol",
        "Carvedilol",
        "Metoprolol"
      ],
      "correctIndex": 2,
      "explanation": "Carvedilol is a non-selective beta blocker with alpha-1 adrenergic blocking activity.",
      "distractors": {
        "0": "Propranolol is a non-selective beta blocker without alpha-blocking activity.",
        "1": "Pindolol is a non-selective beta blocker with intrinsic sympathomimetic activity.",
        "3": "Metoprolol is a selective beta-1 blocker."
      }
    },
    {
      "id": "IOM2018-q25",
      "subject": "Pharmacology",
      "stem": "Serotonin syndrome is seen with",
      "options": [
        "Morphine",
        "Meperidine",
        "Propoxyphene",
        "Hydroxocodone"
      ],
      "correctIndex": 1,
      "explanation": "Meperidine (pethidine) inhibits serotonin reuptake and can precipitate serotonin syndrome, especially when combined with MAO inhibitors or SSRIs.",
      "distractors": {
        "0": "Morphine is not a classic serotonergic trigger like meperidine.",
        "2": "Propoxyphene is not a classic serotonergic trigger like meperidine.",
        "3": "Hydrocodone is not a classic serotonergic trigger like meperidine."
      }
    },
    {
      "id": "IOM2018-q26",
      "subject": "Pharmacology",
      "stem": "Which of the following drugs is a phosphodiesterase-4 inhibitor",
      "options": [
        "Mebeverine",
        "Drotaverine",
        "Flavoxate",
        "Hyoscine"
      ],
      "correctIndex": 1,
      "explanation": "Drotaverine exerts smooth-muscle antispasmodic effects via phosphodiesterase inhibition (predominantly PDE4), raising intracellular cAMP (printed key marks B).",
      "distractors": {
        "0": "Mebeverine is a musculotropic antispasmodic.",
        "2": "Flavoxate is a urinary antimuscarinic/smooth muscle relaxant.",
        "3": "Hyoscine (scopolamine) is an antimuscarinic."
      }
    },
    {
      "id": "IOM2018-q27",
      "subject": "Pharmacology",
      "stem": "Hyperkalemia is caused by",
      "options": [
        "Benzothiazide",
        "Furosemide",
        "Amiloride",
        "Acetazolamide"
      ],
      "correctIndex": 2,
      "explanation": "Amiloride is a potassium-sparing diuretic that blocks epithelial sodium channels (ENaC) in the collecting duct, reducing potassium secretion and causing hyperkalemia.",
      "distractors": {
        "0": "Thiazides (benzothiazide) increase distal potassium excretion and tend to cause hypokalemia.",
        "1": "Loop diuretics (furosemide) increase distal potassium excretion and tend to cause hypokalemia.",
        "3": "Carbonic anhydrase inhibitors (acetazolamide) increase distal potassium excretion and tend to cause hypokalemia."
      }
    },
    {
      "id": "IOM2018-q28",
      "subject": "Pharmacology",
      "stem": "Which of the following is completely absorbed in different stages from GI tract",
      "options": [
        "Propylthiouracil",
        "Methimazole",
        "Carbimazole",
        "Lugol's iodine"
      ],
      "correctIndex": 2,
      "explanation": "Following the marked key (C), carbimazole is absorbed in the gastrointestinal tract and converted to its active metabolite methimazole.",
      "distractors": {
        "0": "Propylthiouracil has a different pharmacokinetic/metabolism profile.",
        "1": "Methimazole is the active metabolite of carbimazole.",
        "3": "Lugol's iodine is an inorganic iodine/iodide solution."
      }
    },
    {
      "id": "IOM2018-q29",
      "subject": "Pharmacology",
      "stem": "Alpha methyldopa is contraindicated in",
      "options": [
        "Hypertension",
        "Psychosis",
        "Diabetes mellitus",
        "Hyperemesis gravidarum"
      ],
      "correctIndex": 1,
      "explanation": "Central catecholamine depletion by methyldopa can exacerbate mood/psychiatric disturbances, making psychosis/depression a key precaution/contraindication in the printed key.",
      "distractors": {
        "0": "Methyldopa is an antihypertensive agent.",
        "2": "Diabetes mellitus is not a primary contraindication to methyldopa.",
        "3": "Hyperemesis gravidarum is not its primary contraindication."
      }
    },
    {
      "id": "IOM2018-q30",
      "subject": "Pharmacology",
      "stem": "Commonest side effect of lithium",
      "options": [
        "Obesity",
        "Alopecia",
        "Tremor",
        "SIADH"
      ],
      "correctIndex": 2,
      "explanation": "Fine postural tremor is one of the most common early neurological adverse effects of lithium therapy.",
      "distractors": {
        "0": "Weight gain/obesity is less common than tremor.",
        "1": "Alopecia is less common than tremor.",
        "3": "Lithium classically causes nephrogenic diabetes insipidus rather than SIADH."
      }
    },
    {
      "id": "IOM2018-q31",
      "subject": "Pharmacology",
      "stem": "Bronchodilation is caused by",
      "options": [
        "Cold air",
        "Acetylcholine",
        "Leukotrienes",
        "Vasoactive intestinal peptide"
      ],
      "correctIndex": 3,
      "explanation": "Vasoactive intestinal peptide (VIP) is a neuropeptide in the non-adrenergic non-cholinergic (NANC) bronchodilator pathway that relaxes airway smooth muscle.",
      "distractors": {
        "0": "Cold air triggers bronchoconstriction.",
        "1": "Acetylcholine (via M3 receptors) causes bronchoconstriction.",
        "2": "Cysteinyl leukotrienes cause bronchoconstriction."
      }
    },
    {
      "id": "IOM2018-q32",
      "subject": "Pharmacology",
      "stem": "Hemolysis in G-6-PD deficiency is seen in",
      "options": [
        "Phenylbutazone",
        "Chloroquine",
        "Cephalosporin",
        "Ampicillin"
      ],
      "correctIndex": 1,
      "explanation": "Oxidative drugs such as antimalarials (including chloroquine) can trigger acute hemolytic anemia in G6PD-deficient individuals.",
      "distractors": {
        "0": "Phenylbutazone is not the marked option here.",
        "2": "Cephalosporins are not classic primary G6PD hemolytic triggers compared with antimalarials.",
        "3": "Ampicillin is not a classic primary G6PD hemolytic trigger compared with antimalarials."
      }
    },
    {
      "id": "IOM2018-q33",
      "subject": "Pharmacology",
      "stem": "Which of the following doesn't cross placenta?",
      "options": [
        "Morphine",
        "Heparin",
        "Warfarin",
        "Naloxone"
      ],
      "correctIndex": 1,
      "explanation": "Heparin is a large, negatively charged polysaccharide molecule that does not cross the placenta, making it safe for the fetus during pregnancy.",
      "distractors": {
        "0": "Morphine crosses the placental barrier.",
        "2": "Warfarin is a small lipophilic molecule that crosses the placenta and is teratogenic.",
        "3": "Naloxone crosses the placental barrier."
      }
    },
    {
      "id": "IOM2018-q34",
      "subject": "Pathology",
      "stem": "Ulcerative colitis is characterized by",
      "options": [
        "Skip lesions",
        "Perianal fistula",
        "Mucosal inflammation",
        "Transmural inflammation"
      ],
      "correctIndex": 2,
      "explanation": "Ulcerative colitis causes continuous inflammation limited to the mucosa and submucosa, starting from the rectum and extending proximally.",
      "distractors": {
        "0": "Skip lesions are characteristic of Crohn's disease rather than ulcerative colitis.",
        "1": "Perianal fistulas are characteristic of Crohn's disease rather than ulcerative colitis.",
        "3": "Transmural inflammation is characteristic of Crohn's disease rather than ulcerative colitis."
      }
    },
    {
      "id": "IOM2018-q35",
      "subject": "Pathology",
      "stem": "Piecemeal necrosis is present in",
      "options": [
        "Chronic active hepatitis",
        "Alcoholic hepatitis",
        "Wilson disease",
        "Indian childhood cirrhosis"
      ],
      "correctIndex": 0,
      "explanation": "Piecemeal necrosis (interface hepatitis) refers to hepatocyte necrosis at the limiting plate adjacent to portal tracts, a classic histological hallmark of chronic active hepatitis.",
      "distractors": {
        "1": "Alcoholic hepatitis typically shows ballooning degeneration, Mallory-Denk bodies, and neutrophilic infiltrate.",
        "2": "Wilson disease shows copper accumulation and liver injury/cirrhosis features.",
        "3": "Indian childhood cirrhosis is associated with copper/cirrhotic changes rather than classic chronic active hepatitis piecemeal necrosis."
      }
    },
    {
      "id": "IOM2018-q36",
      "subject": "Pathology",
      "stem": "Which of the following process releases IL-1 due to death of cells?",
      "options": [
        "Apoptosis",
        "Necrosis",
        "Necroptosis",
        "Pyroptosis"
      ],
      "correctIndex": 0,
      "explanation": "Following the printed key (A), while noting clinically that pyroptosis is the lytic inflammatory cell death driven by inflammasomes/caspase-1 that releases IL-1beta and IL-18.",
      "distractors": {
        "1": "Necrosis is unprogrammed cell injury/death.",
        "2": "Necroptosis is programmed necrosis mediated by RIPK1/RIPK3/MLKL.",
        "3": "Pyroptosis is clinically the canonical IL-1-releasing inflammatory cell death pathway, though A is marked in the key."
      }
    },
    {
      "id": "IOM2018-q37",
      "subject": "Pathology",
      "stem": "Which of the following is poor prognostic factor in ALL?",
      "options": [
        "Age >10 years",
        "Female sex",
        "T cell leukemia",
        "Hyperdiploidy"
      ],
      "correctIndex": 0,
      "explanation": "In pediatric acute lymphoblastic leukemia (ALL), age >10 years (alongside infants <1 year and T-cell immunophenotype) is associated with a poorer prognosis than age 1–10 years.",
      "distractors": {
        "1": "Female sex generally has a slightly more favorable prognosis than male sex.",
        "2": "T-cell ALL also carries higher-risk features, with age >10 years marked in the printed key.",
        "3": "High hyperdiploidy (>50 chromosomes) is a favorable cytogenetic prognostic marker in ALL."
      }
    },
    {
      "id": "IOM2018-q38",
      "subject": "Pathology",
      "stem": "Air dried specimen is stained by",
      "options": [
        "Papanicolau",
        "Giemsa",
        "Hemoatoxylin and eosin",
        "Hematoxylin"
      ],
      "correctIndex": 1,
      "explanation": "Air-dried smears are standard for Romanowsky-type stains such as Giemsa (and Wright-Giemsa) in cytology and hematology.",
      "distractors": {
        "0": "Papanicolaou (Pap) stain requires immediate wet fixation to preserve nuclear detail without air-drying artifact.",
        "2": "H&E is used on formalin-fixed paraffin-embedded tissue.",
        "3": "Hematoxylin alone is a nuclear stain rather than the standard air-dried smear stain keyed here."
      }
    },
    {
      "id": "IOM2018-q39",
      "subject": "Microbiology",
      "stem": "Shigelladysenteriae can remain in the cell due to which mechanism?",
      "options": [
        "Apoptosis of the cell",
        "Evasion of phago-lysosome fusion",
        "Inactivation of phagosome",
        "Inactivation of lysosome"
      ],
      "correctIndex": 1,
      "explanation": "While noting clinically that Shigella escapes the phagocytic vacuole into the cytoplasm and moves via actin polymerization, Shigella escapes from the phagosome before lysosomal destruction. (whereas M. tuberculosis is the classic inhibitor of phagolysosome fusion).",
      "distractors": {
        "0": "Shigella avoids lysosomal destruction rather than relying on host apoptosis as its primary intracellular survival mechanism.",
        "2": "Not the characteristic mechanism. Shigella escapes from the phagosome instead of simply inactivating it.",
        "3": "Shigella does not primarily survive by directly inactivating lysosomal enzymes."
      }
    },
    {
      "id": "IOM2018-q40",
      "subject": "Microbiology",
      "stem": "Complement activation leads to which of the following harmful effect?",
      "options": [
        "Phagocytosis",
        "Excess Antibody production",
        "Hypersensitivity reaction",
        "Opsonization"
      ],
      "correctIndex": 2,
      "explanation": "Immune complex–mediated (Type III) hypersensitivity involves complement activation, anaphylatoxins (C3a, C5a), and neutrophil recruitment causing tissue injury.",
      "distractors": {
        "0": "Phagocytosis is a beneficial innate immune clearance function rather than a harmful effect.",
        "1": "Complement does not directly cause excess antibody production.",
        "3": "Opsonization (via C3b) is a beneficial immune effector function rather than a harmful effect."
      }
    },
    {
      "id": "IOM2018-q41",
      "subject": "Forensic Medicine",
      "stem": "Paltauf hemorrhage is characteristic of",
      "options": [
        "Hanging",
        "Drowning",
        "Strangulation",
        "Nitrite poisoning"
      ],
      "correctIndex": 1,
      "explanation": "Paltauf hemorrhages are subpleural hemorrhages resulting from overdistension and rupture of pulmonary alveoli during drowning.",
      "distractors": {
        "0": "Hanging is not characterized by Paltauf drowning hemorrhages.",
        "2": "Strangulation is not characterized by Paltauf drowning hemorrhages.",
        "3": "Nitrite poisoning is not characterized by Paltauf drowning hemorrhages."
      }
    },
    {
      "id": "IOM2018-q42",
      "subject": "Pathology",
      "stem": "Sickle cell anemia patients are most resistant to",
      "options": [
        "Malaria",
        "Filaria",
        "Kala-azar",
        "Typhoid"
      ],
      "correctIndex": 0,
      "explanation": "Heterozygosity (HbAS) and sickling traits confer a survival advantage against severe Plasmodium falciparum malaria.",
      "distractors": {
        "1": "Sickle cell disease does not confer resistance to filariasis.",
        "2": "Sickle cell disease does not confer resistance to kala-azar (visceral leishmaniasis).",
        "3": "Sickle cell disease does not confer resistance to typhoid/Salmonella (Salmonella osteomyelitis is a classic risk)."
      }
    },
    {
      "id": "IOM2018-q43",
      "subject": "Internal Medicine",
      "stem": "Which of the following ECG finding is first seen in acute pulmonary embolism?",
      "options": [
        "S1Q3T3",
        "Sinus tachycardia",
        "ST-elevation",
        "T wave inversion"
      ],
      "correctIndex": 1,
      "explanation": "Sinus tachycardia is the most common and earliest ECG rhythm abnormality seen in acute pulmonary embolism.",
      "distractors": {
        "0": "S1Q3T3 occurs in only a minority of acute pulmonary embolism cases.",
        "2": "ST elevation is less common early than sinus tachycardia.",
        "3": "Right-precordial T-wave inversions are less common early findings than sinus tachycardia."
      }
    },
    {
      "id": "IOM2018-q44",
      "subject": "Biochemistry",
      "stem": "Which isoenzyme of LDH is raised in myocardial infarction?",
      "options": [
        "LDH-1",
        "LDH-2",
        "LDH-3",
        "LDH-4"
      ],
      "correctIndex": 0,
      "explanation": "LDH-1 (predominant in myocardium and RBCs) rises in myocardial injury, leading to a 'flipped' LDH-1 > LDH-2 pattern.",
      "distractors": {
        "1": "LDH-2 is normally higher than LDH-1 in serum.",
        "2": "LDH-3 is associated with lung/lymphoid tissue.",
        "3": "LDH-4 is associated with liver/skeletal muscle."
      }
    },
    {
      "id": "IOM2018-q45",
      "subject": "Internal Medicine",
      "stem": "Metabolic alkalosis is caused by:",
      "options": [
        "Duodenal obstruction",
        "Spironolactone",
        "Diarrhoea",
        "Renal tubular acidosis"
      ],
      "correctIndex": 0,
      "explanation": "High gastrointestinal obstruction (such as pyloric or duodenal obstruction) causes persistent vomiting of gastric acid (H+ and Cl-) and volume depletion, producing contraction metabolic alkalosis.",
      "distractors": {
        "1": "Spironolactone can cause mild hyperkalemic metabolic acidosis rather than metabolic alkalosis.",
        "2": "Diarrhea causes metabolic acidosis due to gastrointestinal bicarbonate loss.",
        "3": "Renal tubular acidosis causes non-anion-gap metabolic acidosis."
      }
    },
    {
      "id": "IOM2018-q46",
      "subject": "Community Medicine",
      "stem": "A patient of MDR-TB is counseled in the best way by physician by",
      "options": [
        "Immediately start DOTS",
        "Explain about disease, diagnosis, effects and necessity of treatment",
        "Counsel family members",
        "Community intervention"
      ],
      "correctIndex": 1,
      "explanation": "Effective patient counseling centers on clear communication about the illness, diagnosis, treatment adherence/duration, and adverse effects to ensure completion.",
      "distractors": {
        "0": "Standard first-line DOTS alone is insufficient for MDR-TB without tailored second-line regimens.",
        "2": "Counseling family members supports care but does not replace direct counseling of the patient.",
        "3": "Community intervention is broader public health action rather than direct individual patient counseling."
      }
    },
    {
      "id": "IOM2018-q47",
      "subject": "Pediatrics",
      "stem": "Not a major criteria in diagnosis of rheumatic fever?",
      "options": [
        "Arthritis",
        "Carditis",
        "Chorea",
        "Fever"
      ],
      "correctIndex": 3,
      "explanation": "Under the revised Jones criteria, fever is a minor clinical criterion, whereas carditis, arthritis, Sydenham chorea, erythema marginatum, and subcutaneous nodules are major criteria.",
      "distractors": {
        "0": "Arthritis (polyarthritis) is a major Jones criterion.",
        "1": "Carditis is a major Jones criterion.",
        "2": "Sydenham chorea is a major Jones criterion."
      }
    },
    {
      "id": "IOM2018-q48",
      "subject": "Surgery",
      "stem": "Calcium gluconate is used in burn of",
      "options": [
        "HCL",
        "H2SO4",
        "Acetic acid",
        "Hydroflouric acid"
      ],
      "correctIndex": 3,
      "explanation": "Hydrofluoric acid burns cause deep tissue liquefaction and hypocalcemia because free fluoride ions bind calcium and magnesium; topical and/or systemic calcium gluconate neutralizes fluoride ions.",
      "distractors": {
        "0": "Hydrochloric acid does not bind calcium via fluoride chelation.",
        "1": "Sulfuric acid does not bind calcium via fluoride chelation.",
        "2": "Acetic acid does not bind calcium via fluoride chelation."
      }
    },
    {
      "id": "IOM2018-q49",
      "subject": "Surgery",
      "stem": "A child with absent of testes on palpation is first evaluated with",
      "options": [
        "CT",
        "X-Ray pelvis",
        "USG abdomen and pelvis",
        "Vasography"
      ],
      "correctIndex": 2,
      "explanation": "Ultrasonography of the inguinal canal and abdomen/pelvis is a non-invasive, radiation-free initial imaging modality to look for undescended testes.",
      "distractors": {
        "0": "CT exposes the child to ionizing radiation.",
        "1": "Plain pelvic X-ray does not reliably visualize non-calcified gonads.",
        "3": "Vasography is invasive and not an initial evaluation."
      }
    },
    {
      "id": "IOM2018-q50",
      "subject": "Community Medicine",
      "stem": "START in triage means",
      "options": [
        "Standard triage and response treatment",
        "Simple triage and response treatment",
        "Simple triage and rapid treatment",
        "Sophisticated treatment and rapid triage"
      ],
      "correctIndex": 2,
      "explanation": "START stands for Simple Triage and Rapid Treatment, a mass-casualty triage system categorizing victims rapidly into immediate, delayed, minor, and expectant/deceased groups.",
      "distractors": {
        "0": "Does not match the standard disaster triage acronym START.",
        "1": "Does not match the standard disaster triage acronym START.",
        "3": "Does not match the standard disaster triage acronym START."
      }
    },
    {
      "id": "IOM2018-q51",
      "subject": "Surgery",
      "stem": "Chronic subdural hematoma occurs due to rupture of",
      "options": [
        "Bridging veins",
        "Dural sinuses",
        "Diploic veins",
        "Cortical veins"
      ],
      "correctIndex": 0,
      "explanation": "Subdural hematomas typically result from tearing of the cerebral bridging veins crossing the subdural space into dural venous sinuses.",
      "distractors": {
        "1": "Dural sinuses are not the classic source of chronic subdural hematoma.",
        "2": "Diploic veins are not the classic source of chronic subdural hematoma.",
        "3": "Isolated cortical veins are not the classic source compared with bridging veins."
      }
    },
    {
      "id": "IOM2018-q52",
      "subject": "Internal Medicine",
      "stem": "Pinpoint pupil, pyrexia and paraplegia occur in",
      "options": [
        "Multiple sclerosis",
        "Pontine hemorrhage",
        "Cerebral infarction",
        "Hydrocephalus"
      ],
      "correctIndex": 1,
      "explanation": "Pontine lesions disrupt descending sympathetic pathways (producing bilateral pinpoint pupils) and pontine centers, presenting with severe neurological deficits and high fever (printed key marks B).",
      "distractors": {
        "0": "Multiple sclerosis does not classically present with acute pinpoint pupils and hyperpyrexia.",
        "2": "Typical cerebral infarction does not classically present with this acute brainstem sign combination.",
        "3": "Uncomplicated hydrocephalus does not classically present with pinpoint pupils and hyperpyrexia."
      }
    },
    {
      "id": "IOM2018-q53",
      "subject": "Surgery",
      "stem": "A 32 - year woman presented with winging of scapula after mastectomy with axillary dissection of Ca breast is due to injury of",
      "options": [
        "Long thoracic nerve",
        "Thoracodorsal nerve",
        "Axillary nerve",
        "Median nerve"
      ],
      "correctIndex": 0,
      "explanation": "The long thoracic nerve (C5–C7) innervates serratus anterior; injury causes medial winging of the scapula and difficulty abducting the arm above the horizontal.",
      "distractors": {
        "1": "Thoracodorsal nerve supplies latissimus dorsi.",
        "2": "Axillary nerve supplies deltoid and teres minor.",
        "3": "Median nerve supplies forearm flexors and thenar muscles."
      }
    },
    {
      "id": "IOM2018-q54",
      "subject": "Surgery",
      "stem": "Appendicitis is most difficult to diagnose in",
      "options": [
        "In Older age > 65 years",
        "In pregnant women",
        "Infants less than one year old",
        "Women 35 -40 years age"
      ],
      "correctIndex": 2,
      "explanation": "Infants under one year cannot localize or verbally describe pain well and often present with non-specific symptoms (vomiting, irritability, lethargy), leading to delayed diagnosis (printed key marks C).",
      "distractors": {
        "0": "Older adults also have atypical presentations, though infants <1 year are marked in the printed key.",
        "1": "Pregnant women have anatomical displacement of the appendix, though infants <1 year are marked in the printed key.",
        "3": "Adults aged 35–40 typically have more classic presentations than infants."
      }
    },
    {
      "id": "IOM2018-q55",
      "subject": "Surgery",
      "stem": "Placing the graft in same site is known as",
      "options": [
        "Heterotrophic",
        "Orthotropic",
        "Syngeneic",
        "Allograft"
      ],
      "correctIndex": 1,
      "explanation": "An orthotopic graft is transplanted into its normal anatomical location.",
      "distractors": {
        "0": "Heterotopic means placement in an abnormal or different anatomical site.",
        "2": "Syngeneic refers to genetically identical donors (such as monozygotic twins).",
        "3": "Allograft refers to a genetically non-identical donor of the same species."
      }
    },
    {
      "id": "IOM2018-q56",
      "subject": "Surgery",
      "stem": "Which of the following vitamin deficiencies is seen in ileal resection?",
      "options": [
        "Folate",
        "Vitamin B12",
        "Iron",
        "Vitamin A"
      ],
      "correctIndex": 1,
      "explanation": "Intrinsic factor–bound vitamin B12 (cobalamin) and bile salts are absorbed in the terminal ileum; resection of the terminal ileum impairs B12 absorption.",
      "distractors": {
        "0": "Folate is absorbed primarily in the proximal small intestine (jejunum).",
        "2": "Iron is absorbed primarily in the duodenum and proximal jejunum.",
        "3": "Vitamin A is not the classic primary vitamin deficiency highlighted for ileal resection here."
      }
    },
    {
      "id": "IOM2018-q57",
      "subject": "Surgery",
      "stem": "A lady presented with anemia and occult blood in stool. On examination she had lesions in lips and mouth Diagnosis?",
      "options": [
        "Gardner syndrome",
        "PeutzJegher syndrome",
        "Familial adenomatous polyposis",
        "Turcot syndrome"
      ],
      "correctIndex": 1,
      "explanation": "Peutz-Jeghers syndrome features mucocutaneous hyperpigmented macules on the lips/oral mucosa/digits along with hamartomatous GI polyps that can bleed and cause iron-deficiency anemia.",
      "distractors": {
        "0": "Gardner syndrome involves adenomatous colon polyposis with osteomas and desmoid tumors.",
        "2": "Familial adenomatous polyposis causes numerous colonic adenomas without classic lip mucocutaneous lentigines as the hallmark.",
        "3": "Turcot syndrome pairs GI polyposis with CNS tumors."
      }
    },
    {
      "id": "IOM2018-q58",
      "subject": "Pathology",
      "stem": "A child presented with type 1 collagen defect. He also had recurrent fracture and blue sclera? Diagnosis",
      "options": [
        "Osteogenesis Imperfecta",
        "Marfan syndrome",
        "Achondroplasia",
        "Battered baby syndrome"
      ],
      "correctIndex": 0,
      "explanation": "Osteogenesis imperfecta is caused by mutations in COL1A1/COL1A2 (type I collagen), leading to bone fragility/recurrent fractures and blue sclerae.",
      "distractors": {
        "1": "Marfan syndrome involves fibrillin-1 (FBN1) mutations.",
        "2": "Achondroplasia involves FGFR3 gain-of-function mutations.",
        "3": "Battered baby syndrome is non-accidental trauma rather than a type I collagen defect."
      }
    },
    {
      "id": "IOM2018-q59",
      "subject": "Pediatrics",
      "stem": "4-9th ribs notching is characteristic of",
      "options": [
        "Co-arctation of aorta",
        "Tetralogy of Fallot",
        "Ventricular septal defect",
        "Patent ductus arteriosus"
      ],
      "correctIndex": 0,
      "explanation": "Inferior rib notching (typically on the 3rd–9th ribs) occurs in coarctation of the aorta due to dilated, tortuous intercostal collateral arteries eroding the inferior rib margins.",
      "distractors": {
        "1": "Tetralogy of Fallot does not characteristically cause inferior rib notching from intercostal collaterals.",
        "2": "Ventricular septal defect does not characteristically cause inferior rib notching.",
        "3": "Patent ductus arteriosus does not characteristically cause inferior rib notching."
      }
    },
    {
      "id": "IOM2018-q60",
      "subject": "Pediatrics",
      "stem": "Which of the following is most responsive to steroid treatment?",
      "options": [
        "MCD",
        "FSGS",
        "MPGN",
        "Membranous nephropathy"
      ],
      "correctIndex": 0,
      "explanation": "Minimal change disease (MCD) is the most common cause of nephrotic syndrome in children and typically responds rapidly and dramatically to corticosteroids.",
      "distractors": {
        "1": "Focal segmental glomerulosclerosis (FSGS) has lower/less uniform steroid responsiveness than MCD.",
        "2": "Membranoproliferative glomerulonephritis (MPGN) does not typically show rapid steroid remission like MCD.",
        "3": "Membranous nephropathy is not classically steroid-responsive as first-line therapy like MCD."
      }
    },
    {
      "id": "IOM2018-q61",
      "subject": "Pediatrics",
      "stem": "While playing ball with a child, infant searches and seeks for the ball at the age of",
      "options": [
        "3 month",
        "6 month",
        "9 month",
        "12 month"
      ],
      "correctIndex": 3,
      "explanation": "Following the printed key (D), intentional searching for a hidden/lost ball reflects maturing object permanence by late infancy (12 months).",
      "distractors": {
        "0": "A 3-month-old infant generally does not actively search for a disappeared object.",
        "1": "6 months is earlier than the age marked in the printed key.",
        "2": "9 months is earlier than the age marked in the printed key."
      }
    },
    {
      "id": "IOM2018-q62",
      "subject": "Pediatrics",
      "stem": "In children of HIV infected mothers which is true",
      "options": [
        "Exclusive breast feeding for six months",
        "Stop breast feeding after one year",
        "Breast feeding is contraindicated",
        "Mixed feeding does not increase the chance of HIV transmission"
      ],
      "correctIndex": 0,
      "explanation": "Where safe replacement feeding is not assured, exclusive breastfeeding for the first 6 months with maternal/infant antiretroviral prophylaxis is recommended over mixed feeding.",
      "distractors": {
        "1": "Not the standard guideline statement marked in the key.",
        "2": "Breastfeeding is not universally contraindicated when ARV support is provided.",
        "3": "Mixed feeding increases the risk of HIV transmission compared with exclusive breastfeeding."
      }
    },
    {
      "id": "IOM2018-q63",
      "subject": "Pediatrics",
      "stem": "Wasting is defined as",
      "options": [
        "Low weight for height",
        "Low height for age",
        "Low weight for age",
        "BMI"
      ],
      "correctIndex": 0,
      "explanation": "Wasting (acute malnutrition) is defined as low weight-for-height/length (weight-for-height z-score < -2 SD).",
      "distractors": {
        "1": "Low height-for-age defines stunting (chronic malnutrition).",
        "2": "Low weight-for-age defines underweight.",
        "3": "BMI is a weight-to-height ratio rather than the definition of wasting."
      }
    },
    {
      "id": "IOM2018-q64",
      "subject": "Pathology",
      "stem": "Gilbert syndrome is characterized by",
      "options": [
        "Seen in one ear",
        "Asymptomatic unconjugated hyperbilirubinemia",
        "Conjugated hyperbilirubinemia",
        "Black colored liver"
      ],
      "correctIndex": 1,
      "explanation": "Gilbert syndrome is a benign inherited condition caused by reduced UGT1A1 glucuronidation activity, leading to mild unconjugated hyperbilirubinemia often triggered by fasting, stress, or illness.",
      "distractors": {
        "0": "Distractor text from the printed option list.",
        "2": "Conjugated hyperbilirubinemia is not the primary feature of Gilbert syndrome.",
        "3": "A black liver is classically associated with Dubin-Johnson syndrome."
      }
    },
    {
      "id": "IOM2018-q65",
      "subject": "Obstetrics and Gynecology",
      "stem": "A lady with Antiphospholipid syndrome and history of Ischemic stroke visits your clinic for planning of next conception. Which drug will you prescribe for prophylaxis?",
      "options": [
        "Warfarin",
        "Low molecular weight heparin",
        "Dabigatran",
        "Aspirin"
      ],
      "correctIndex": 1,
      "explanation": "In pregnant patients with antiphospholipid syndrome and prior thrombosis/ischemic stroke, anticoagulation is managed with low-molecular-weight heparin (LMWH) (typically alongside low-dose aspirin).",
      "distractors": {
        "0": "Warfarin is teratogenic in pregnancy.",
        "2": "Direct oral anticoagulants like dabigatran are avoided in pregnancy and APS.",
        "3": "LMWH (with low-dose aspirin) is the standard anticoagulant prophylaxis keyed here for prior thrombosis/stroke in APS."
      }
    },
    {
      "id": "IOM2018-q66",
      "subject": "Obstetrics and Gynecology",
      "stem": "Primary dysmenorrhoea is due to",
      "options": [
        "Hypercontractility of uterus",
        "Coitus during menses",
        "Fibroid uterus",
        "Recurrent abortion"
      ],
      "correctIndex": 0,
      "explanation": "Primary dysmenorrhea is driven by elevated endometrial prostaglandins (PGF2alpha, PGE2) causing uterine hypercontractility, vasoconstriction, and ischemia without pelvic pathology.",
      "distractors": {
        "1": "Coitus during menses is not the cause of primary dysmenorrhea.",
        "2": "Fibroids cause secondary dysmenorrhea rather than primary dysmenorrhea.",
        "3": "Recurrent abortion is not the underlying cause of primary dysmenorrhea."
      }
    },
    {
      "id": "IOM2018-q67",
      "subject": "Physiology",
      "stem": "Progesterone helps in secretion of milk by",
      "options": [
        "Enlargement of ducts",
        "Proliferation of alveoli",
        "Ejection of milk",
        "Secretion of milk"
      ],
      "correctIndex": 1,
      "explanation": "During pregnancy, progesterone (alongside estrogen and prolactin) promotes lobuloalveolar proliferation in the breast.",
      "distractors": {
        "0": "Ductal growth is primarily stimulated by estrogen.",
        "2": "Milk ejection (let-down) is driven by oxytocin.",
        "3": "Milk secretion is initiated by prolactin once progesterone levels fall postpartum."
      }
    },
    {
      "id": "IOM2018-q68",
      "subject": "Obstetrics and Gynecology",
      "stem": "In obstructive azoospermia which biochemical change is seen?",
      "options": [
        "High FSH low LH",
        "Low FSH low LH",
        "Low FSH high LH",
        "Normal FSH normal LH"
      ],
      "correctIndex": 3,
      "explanation": "In obstructive azoospermia, spermatogenesis and the hypothalamic-pituitary-gonadal axis are intact, so serum FSH, LH, and testosterone are typically normal.",
      "distractors": {
        "0": "High FSH suggests primary testicular failure rather than obstructive azoospermia.",
        "1": "Low FSH and LH indicate secondary (hypogonadotropic) hypogonadism.",
        "2": "Low FSH with high LH is not the classic obstructive azoospermia pattern."
      }
    },
    {
      "id": "IOM2018-q69",
      "subject": "Obstetrics and Gynecology",
      "stem": "Mucinous ovarian carcinoma is diagnosed with",
      "options": [
        "CA-125",
        "CEA",
        "LDH",
        "AFP"
      ],
      "correctIndex": 1,
      "explanation": "Mucinous ovarian tumors more frequently express carcinoembryonic antigen (CEA) compared with non-mucinous epithelial ovarian cancers.",
      "distractors": {
        "0": "CA-125 is more commonly elevated in serous epithelial ovarian cancer.",
        "2": "LDH is associated with dysgerminoma.",
        "3": "AFP is associated with yolk sac tumor."
      }
    },
    {
      "id": "IOM2018-q70",
      "subject": "Obstetrics and Gynecology",
      "stem": "False labour pain is characterized by",
      "options": [
        "Pain of lower abdomen and groin",
        "Absence of hardening of uterus",
        "Formation of bag of membrane",
        "Cervical dilatation"
      ],
      "correctIndex": 1,
      "explanation": "Following the printed key (B), false labor lacks progressive cervical changes of true labor (while clinically Braxton Hicks contractions are irregular and do not dilate the cervix).",
      "distractors": {
        "0": "Lower abdominal/groin discomfort can occur in false labor.",
        "2": "Amniotic membrane presence is not a defining feature of false labor vs. true labor.",
        "3": "Progressive cervical dilatation characterizes true labor rather than false labor."
      }
    },
    {
      "id": "IOM2018-q71",
      "subject": "Obstetrics and Gynecology",
      "stem": "Cord prolapse most commonly occurs in:",
      "options": [
        "Flexed breech",
        "Extended breech",
        "Footling breech",
        "Knee"
      ],
      "correctIndex": 2,
      "explanation": "A footling breech presentation leaves an ill-fitting presenting part over the pelvic inlet, allowing the umbilical cord to prolapse downward past the presenting part.",
      "distractors": {
        "0": "Flexed/complete breech fits the pelvic inlet more snugly than a footling breech.",
        "1": "Extended/frank breech fits the pelvic inlet more snugly than a footling breech.",
        "3": "Knee presentation is less common than footling breech as the classic cord prolapse association here."
      }
    },
    {
      "id": "IOM2018-q72",
      "subject": "Anatomy",
      "stem": "A child can suck milk and breathe at the same time due to",
      "options": [
        "High pharynx",
        "Short and broad tongue",
        "High larynx",
        "Short larynx"
      ],
      "correctIndex": 2,
      "explanation": "Infants have a high-positioned larynx allowing the epiglottis to approximate the soft palate, creating a pathway for simultaneous breathing and suckling/swallowing.",
      "distractors": {
        "0": "High laryngeal position is the classic anatomical adaptation enabling simultaneous sucking and breathing.",
        "1": "A relatively large tongue sits in a small oral cavity, whereas the high larynx is the classic answer.",
        "3": "High position of the larynx rather than a short larynx is the classic anatomical feature."
      }
    },
    {
      "id": "IOM2018-q73",
      "subject": "ENT",
      "stem": "A woman presented with progressive bilateral hearing loss and tinnitus. On tympanogram A, type of graph is seen, Diagnosis",
      "options": [
        "B/L otitis media with effusion",
        "B/L acute otitis media",
        "B/L chronic suppurative otitis media",
        "Otosclerosis"
      ],
      "correctIndex": 3,
      "explanation": "Otosclerosis classically presents in young-to-middle-aged women with progressive hearing loss and tinnitus, with a stiffened ossicular chain (Type A / As tympanogram).",
      "distractors": {
        "0": "Otitis media with effusion typically produces a flat Type B tympanogram.",
        "1": "Acute otitis media typically produces a flat Type B tympanogram.",
        "2": "CSOM features chronic tympanic membrane perforation/otorrhea."
      }
    },
    {
      "id": "IOM2018-q74",
      "subject": "ENT",
      "stem": "Site of pain in ethmoidal sinusitis is",
      "options": [
        "Over the cheek",
        "Vertex and Temple",
        "Behind the eyeball",
        "Below the eyebrows"
      ],
      "correctIndex": 2,
      "explanation": "Ethmoid air cells lie between the orbits and nasal cavity, causing pain referred behind/between the eyes and over the nasal bridge.",
      "distractors": {
        "0": "Cheek pain points to maxillary sinusitis.",
        "1": "Vertex/occipital pain is more characteristic of sphenoid sinusitis.",
        "3": "Pain below/above the eyebrows points to frontal sinusitis."
      }
    },
    {
      "id": "IOM2018-q75",
      "subject": "Orthopedics",
      "stem": "Shoulder impingement is manifestation of tear of which muscle?",
      "options": [
        "Supraspinatus",
        "Infraspinatus",
        "Teres Minor",
        "Subscapularis"
      ],
      "correctIndex": 0,
      "explanation": "The supraspinatus tendon passes through the subacromial space beneath the coracoacromial arch and is the rotator cuff tendon most commonly involved in subacromial impingement and tears.",
      "distractors": {
        "1": "Infraspinatus is less commonly the primary site of classic subacromial impingement tears.",
        "2": "Teres minor is less commonly the primary site of subacromial impingement tears.",
        "3": "Subscapularis lies anteriorly and is less commonly the primary site of subacromial impingement."
      }
    },
    {
      "id": "IOM2018-q76",
      "subject": "Orthopedics",
      "stem": "In which site acute osteomyelitis first occurs?",
      "options": [
        "Epiphysis",
        "Metaphysis",
        "Diaphysis",
        "Physis"
      ],
      "correctIndex": 1,
      "explanation": "In children, hematogenous acute osteomyelitis typically begins in the richly vascularized metaphysis where slow-flowing sinusoidal hairpin loops predispose to bacterial lodging.",
      "distractors": {
        "0": "Epiphysis is less commonly the primary site in older children due to the physeal barrier.",
        "2": "Diaphysis is the shaft rather than the classic initial metaphyseal site in children.",
        "3": "Physis (growth plate) acts as a partial barrier in older children."
      }
    },
    {
      "id": "IOM2018-q77",
      "subject": "Orthopedics",
      "stem": "Spondylolisthesis is seen in fracture of",
      "options": [
        "Transverse process",
        "Spinous process",
        "Pars interarticularis",
        "Vertebral disc"
      ],
      "correctIndex": 2,
      "explanation": "A defect or fracture of the pars interarticularis (spondylolysis) allows forward slippage of one vertebra over the one below (spondylolisthesis).",
      "distractors": {
        "0": "Transverse process fractures do not define isthmic spondylolisthesis.",
        "1": "Spinous process fractures do not define isthmic spondylolisthesis.",
        "3": "Vertebral disc injury does not define isthmic spondylolisthesis."
      }
    },
    {
      "id": "IOM2018-q78",
      "subject": "Ophthalmology",
      "stem": "Difficulty while looking downstairs occurs due to the lesion of",
      "options": [
        "Oculomotor nerve",
        "Trochlear nerve",
        "Trigeminal nerve",
        "Abducens nerve"
      ],
      "correctIndex": 1,
      "explanation": "The trochlear nerve (CN IV) innervates the superior oblique muscle, which depresses and intorts the adducted eye; palsy causes vertical diplopia and difficulty looking down (such as descending stairs).",
      "distractors": {
        "0": "Oculomotor nerve (CN III) innervates most extraocular muscles and levator palpebrae.",
        "2": "Trigeminal nerve (CN V) provides facial sensation and mastication.",
        "3": "Abducens nerve (CN VI) abducts the eye via the lateral rectus."
      }
    },
    {
      "id": "IOM2018-q79",
      "subject": "Ophthalmology",
      "stem": "Orbital cellulitis is differentiated from pre-septal cellulitis with",
      "options": [
        "Swelling of orbit",
        "Sinusitis",
        "Chemosis",
        "Massive lid swelling"
      ],
      "correctIndex": 2,
      "explanation": "Following the printed key (C), chemosis helps distinguish post-septal orbital involvement from pre-septal cellulitis (alongside proptosis, painful/restricted eye movements, and reduced visual acuity).",
      "distractors": {
        "0": "Non-specific phrasing compared with the marked key.",
        "1": "Sinusitis often precedes both pre-septal and orbital cellulitis.",
        "3": "Massive eyelid swelling occurs prominently in pre-septal cellulitis as well."
      }
    },
    {
      "id": "IOM2018-q80",
      "subject": "Microbiology",
      "stem": "Lysozyme in tear inhibits which of the following component of bacteria",
      "options": [
        "Endotoxin",
        "Nucleic acid",
        "Peptidoglycan",
        "Pilus"
      ],
      "correctIndex": 2,
      "explanation": "Lysozyme cleaves beta-(1,4)-glycosidic linkages between N-acetylmuramic acid and N-acetylglucosamine in bacterial peptidoglycan cell walls.",
      "distractors": {
        "0": "Lysozyme does not degrade endotoxin (LPS).",
        "1": "Lysozyme does not cleave bacterial nucleic acids.",
        "3": "Lysozyme does not target bacterial pili."
      }
    },
    {
      "id": "IOM2018-q81",
      "subject": "Dermatology",
      "stem": "Lepra type 1 reaction is which type of hypersensitivity reaction.",
      "options": [
        "Type 1",
        "Type 2",
        "Type 3",
        "Type 4"
      ],
      "correctIndex": 3,
      "explanation": "Type 1 (reversal) lepra reaction is a delayed cell-mediated (Type IV) hypersensitivity reaction against Mycobacterium leprae antigens.",
      "distractors": {
        "0": "Type 1 is IgE-mediated immediate hypersensitivity.",
        "1": "Type 2 is antibody-mediated cellular cytotoxicity.",
        "2": "Type 3 is immune-complex mediated (as seen in Type 2 / ENL reactions)."
      }
    },
    {
      "id": "IOM2018-q82",
      "subject": "Anesthesia",
      "stem": "Fixed dose oxygen can be delivered by:",
      "options": [
        "Nasal prongs",
        "Face mask",
        "Venturi mask",
        "Laryngeal mask"
      ],
      "correctIndex": 2,
      "explanation": "A Venturi mask uses fixed entrainment ports/valves to deliver a precise, controlled (fixed) fraction of inspired oxygen (FiO2).",
      "distractors": {
        "0": "Nasal prongs deliver variable FiO2 depending on patient breathing pattern.",
        "1": "A standard simple face mask delivers variable FiO2.",
        "3": "A laryngeal mask airway is a supraglottic airway device rather than a fixed-FiO2 oxygen mask."
      }
    },
    {
      "id": "IOM2018-q83",
      "subject": "Anesthesia",
      "stem": "Which of the following inhalational anesthetic causes arrhythmia in a patient treated with lidocaine and adrenaline",
      "options": [
        "Ether",
        "Halothane",
        "Isoflurane",
        "Sevoflurane"
      ],
      "correctIndex": 1,
      "explanation": "Halothane sensitizes the myocardium to catecholamines (such as injected adrenaline/epinephrine), increasing the risk of ventricular arrhythmias.",
      "distractors": {
        "0": "Ether is not the classic catecholamine-sensitizing volatile anesthetic tested here.",
        "2": "Isoflurane has much lower catecholamine arrhythmogenicity than halothane.",
        "3": "Sevoflurane has much lower catecholamine arrhythmogenicity than halothane."
      }
    },
    {
      "id": "IOM2018-q84",
      "subject": "Radiology",
      "stem": "Double bubble sign is sign in",
      "options": [
        "Esophageal atresia",
        "Duodenal atresia",
        "Ileal atresia",
        "Intussusception"
      ],
      "correctIndex": 1,
      "explanation": "The 'double bubble' sign on abdominal radiograph shows two gas/fluid bubbles—one in the distended stomach and one in the proximal duodenum—caused by duodenal obstruction/atresia.",
      "distractors": {
        "0": "Esophageal atresia typically shows coiling of an NG tube in the upper pouch.",
        "2": "Ileal atresia shows multiple dilated bowel loops.",
        "3": "Intussusception shows target or coiled-spring signs rather than a classic double bubble."
      }
    },
    {
      "id": "IOM2018-q85",
      "subject": "Psychiatry",
      "stem": "De ja vu means",
      "options": [
        "Unfamiliarity of familiar situations",
        "Familiarity of unfamiliar situations",
        "Hearing of unfamiliar events",
        "Complete forgetfulness of past even"
      ],
      "correctIndex": 1,
      "explanation": "Déjà vu is the subjective feeling that a current, unfamiliar experience has already been seen or lived through before.",
      "distractors": {
        "0": "Feeling unfamiliarity toward a familiar situation is jamais vu.",
        "2": "Hearing unfamiliar events is not the definition of déjà vu.",
        "3": "Complete forgetfulness of past events is amnesia, not déjà vu."
      }
    },
    {
      "id": "IOM2018-q86",
      "subject": "Psychiatry",
      "stem": "Cognition is",
      "options": [
        "Perception",
        "Thought",
        "Behavior",
        "Feeling"
      ],
      "correctIndex": 1,
      "explanation": "Thought/thinking is a core component of cognition alongside memory, reasoning, and judgment.",
      "distractors": {
        "0": "Perception is sensory interpretation and is addressed separately in the next question.",
        "2": "Behavior refers to observable actions.",
        "3": "Feeling refers to emotion/affect."
      }
    },
    {
      "id": "IOM2018-q87",
      "subject": "Psychiatry",
      "stem": "Information to the brain and interpretation of data is known as",
      "options": [
        "Knowledge",
        "Attitude",
        "Behavior",
        "Perception"
      ],
      "correctIndex": 3,
      "explanation": "Perception is the process of receiving sensory information and organizing/interpreting it into meaningful experience.",
      "distractors": {
        "0": "Knowledge is stored information or understanding.",
        "1": "Attitude is an evaluative predisposition.",
        "2": "Behavior is overt action."
      }
    },
    {
      "id": "IOM2018-q88",
      "subject": "Microbiology",
      "stem": "Scrub typhus is caused by",
      "options": [
        "Rickettsia prowazekii",
        "R. tsutsugmashii",
        "R. akari",
        "R. typhi"
      ],
      "correctIndex": 1,
      "explanation": "Scrub typhus is transmitted by larval trombiculid mites (chiggers) and caused by Orientia tsutsugamushi (historically Rickettsia tsutsugamushi).",
      "distractors": {
        "0": "Rickettsia prowazekii causes epidemic typhus.",
        "2": "Rickettsia akari causes rickettsialpox.",
        "3": "Rickettsia typhi causes endemic (murine) typhus."
      }
    },
    {
      "id": "IOM2018-q89",
      "subject": "Community Medicine",
      "stem": "Which of the following is parametric test?",
      "options": [
        "Chi-square",
        "ANOVA F - test",
        "Wilcoxson",
        "Fisher exact"
      ],
      "correctIndex": 1,
      "explanation": "ANOVA (F-test) is a parametric test assuming continuous data drawn from normally distributed populations with equal variances.",
      "distractors": {
        "0": "Chi-square is a non-parametric test for categorical data.",
        "2": "Wilcoxon is a non-parametric rank-based test.",
        "3": "Fisher's exact test is a non-parametric test for small categorical contingency tables."
      }
    },
    {
      "id": "IOM2018-q90",
      "subject": "Community Medicine",
      "stem": "Ozone layer is depleted by",
      "options": [
        "CO2",
        "Methane",
        "Chlorofluorocarbon",
        "SO2"
      ],
      "correctIndex": 2,
      "explanation": "Chlorofluorocarbons (CFCs) release chlorine radicals in the stratosphere that catalytically break down ozone (O3) molecules.",
      "distractors": {
        "0": "CO2 is primarily a greenhouse gas driving global warming rather than the primary ozone-depleting agent here.",
        "1": "Methane is primarily a greenhouse gas.",
        "3": "SO2 contributes to acid rain and air pollution."
      }
    },
    {
      "id": "IOM2018-q91",
      "subject": "Community Medicine",
      "stem": "Calcium content is highest in which milk",
      "options": [
        "Human",
        "Cow",
        "Buffalo",
        "Artificial milk"
      ],
      "correctIndex": 2,
      "explanation": "Following the printed key (C), buffalo milk has high total solids, fat, protein, and calcium compared with human milk.",
      "distractors": {
        "0": "Human milk has lower calcium and protein than ruminant milks.",
        "1": "Buffalo milk is marked as highest in this exam key.",
        "3": "Not the marked key option."
      }
    },
    {
      "id": "IOM2018-q92",
      "subject": "Community Medicine",
      "stem": "Screening is most beneficial in which of the following cancer?",
      "options": [
        "Breast",
        "Ovary",
        "Lung",
        "Colorectal"
      ],
      "correctIndex": 3,
      "explanation": "Screening for colorectal cancer detects both precancerous adenomas and early cancers, reducing mortality (marked D in the printed key).",
      "distractors": {
        "0": "Breast screening is also beneficial, with colorectal marked in this key.",
        "1": "Routine population screening for ovarian cancer has not shown mortality benefit.",
        "2": "Low-dose CT screening applies to high-risk individuals, with colorectal marked in this key."
      }
    },
    {
      "id": "IOM2018-q93",
      "subject": "Community Medicine",
      "stem": "Neglected tropical disease is",
      "options": [
        "Hookworm and leprosy",
        "Leprosy and typhoid",
        "Leprosy and filariasis",
        "Hookworm and dysentery"
      ],
      "correctIndex": 2,
      "explanation": "Both leprosy and lymphatic filariasis are on the WHO list of Neglected Tropical Diseases (NTDs).",
      "distractors": {
        "0": "Leprosy and filariasis is the specific pair marked in the printed key.",
        "1": "Typhoid is not listed among the core WHO NTDs in the same way.",
        "3": "Dysentery is not listed among the core WHO NTDs in the same way."
      }
    },
    {
      "id": "IOM2018-q94",
      "subject": "Community Medicine",
      "stem": "Population growth rate of 1.5-2% is known as",
      "options": [
        "No growth",
        "Moderate",
        "Rapid",
        "Very rapid"
      ],
      "correctIndex": 3,
      "explanation": "Following the printed key (D), a 1.5–2% growth rate corresponds to very rapid expansion under the reference scale used in the test bank.",
      "distractors": {
        "0": "A 1.5–2% growth rate is well above zero/stationary growth.",
        "1": "Not the classification marked in the printed key.",
        "2": "Not the classification marked in the printed key."
      }
    },
    {
      "id": "IOM2018-q95",
      "subject": "Community Medicine",
      "stem": "Period from entry of host to appearance of first symptoms is known as",
      "options": [
        "Latent period",
        "Serial interval",
        "Incubation period",
        "Generation time"
      ],
      "correctIndex": 2,
      "explanation": "The incubation period is the time interval from exposure/entry of the pathogen into a host to the onset of the first clinical signs or symptoms.",
      "distractors": {
        "0": "Latent period is the time from infection until the host becomes infectious.",
        "1": "Serial interval is the time between symptom onset in a primary case and a secondary case.",
        "3": "Generation time is the interval between successive infections."
      }
    },
    {
      "id": "IOM2018-q96",
      "subject": "Community Medicine",
      "stem": "Long term measure of observational intervention is measured by",
      "options": [
        "Impact evaluation",
        "Outcome evaluation",
        "Review",
        "Monitoring"
      ],
      "correctIndex": 1,
      "explanation": "Following the printed key (B), outcome evaluation assesses program effects on target behaviors/health indicators.",
      "distractors": {
        "0": "Impact evaluation assesses broader long-term health status/morbidity/mortality changes, whereas B is marked in the printed key.",
        "2": "Review is not the technical evaluation term marked here.",
        "3": "Monitoring tracks ongoing day-to-day implementation rather than final intervention effects."
      }
    },
    {
      "id": "IOM2018-q97",
      "subject": "Community Medicine",
      "stem": "Randomization in clinical trial is done for",
      "options": [
        "For selecting similar characteristics in population",
        "For double blinding",
        "To eliminate selection bias",
        "Comparison of characteristics"
      ],
      "correctIndex": 2,
      "explanation": "Randomization eliminates allocation/selection bias when assigning participants to groups and helps balance known and unknown confounders.",
      "distractors": {
        "0": "Randomization balances groups by chance rather than selecting only identical individuals.",
        "1": "Blinding prevents performance/ascertainment bias rather than being the primary purpose of randomization.",
        "3": "Baseline characteristic comparison checks balance after allocation rather than being the primary purpose of randomization."
      }
    },
    {
      "id": "IOM2018-q98",
      "subject": "Community Medicine",
      "stem": "Fluoridation of water in community is done upto the level of",
      "options": [
        "1 ppm",
        "3ppm",
        "300 ppm",
        "1000 ppm"
      ],
      "correctIndex": 0,
      "explanation": "Optimal community water fluoridation is maintained at approximately 1 ppm (~0.7–1 mg/L) to prevent dental caries while minimizing dental fluorosis.",
      "distractors": {
        "1": "3 ppm is excessive and associated with dental fluorosis.",
        "2": "300 ppm is far above safe drinking water levels.",
        "3": "1000 ppm is far above safe drinking water levels."
      }
    },
    {
      "id": "IOM2018-q99",
      "subject": "Microbiology",
      "stem": "Normal skin flora",
      "options": [
        "Corneybacterium diphtheriae",
        "Staphylococcus aureus",
        "Niesseriagonorrhoeae",
        "Streptococcus pneumonia"
      ],
      "correctIndex": 1,
      "explanation": "Following the printed key (B), Staphylococcus aureus is commonly encountered on skin/mucous membranes (noting that coagulase-negative staphylococci like S. epidermidis are the classic resident skin commensals).",
      "distractors": {
        "0": "Corynebacterium diphtheriae causes diphtheria.",
        "2": "Neisseria gonorrhoeae is a mucosal pathogen causing gonorrhea.",
        "3": "Streptococcus pneumoniae colonizes the nasopharynx and causes respiratory/invasive infections."
      }
    },
    {
      "id": "IOM2018-q100",
      "subject": "Community Medicine",
      "stem": "Which gives the positional value in central tendency",
      "options": [
        "Arithmetic mean",
        "Geometric mean",
        "Harmonic mean",
        "Median"
      ],
      "correctIndex": 3,
      "explanation": "The median is a positional average (the middle value of ordered observations), unaffected by extreme outliers.",
      "distractors": {
        "0": "Arithmetic mean is a mathematical average calculated from all values.",
        "1": "Geometric mean is a mathematical average (nth root of the product) used for ratios/rates.",
        "2": "Harmonic mean is a mathematical average (reciprocal mean) used for rates/speeds."
      }
      }
    ]
  },
  {
    id: 'mec-cee-2026',
    board: 'MEC CEE',
    year: 2026,
    label: 'MEC CEE 2026 ',
    questions: [
      // Paste your 200 MEC CEE 2022 question objects here
    ]
  }
];

export const PYQ_SETS = rawPyqSets.map((set) => ({
  ...set,
  questions: (set.questions || []).map((q, idx) => ({
    ...q,
    id: `pyq:${set.id}:${q.id ?? idx + 1}`,
    pyqSetId: set.id,
    pyqBoard: set.board,
    pyqYear: set.year,
    pyqLabel: set.label
  }))
}));