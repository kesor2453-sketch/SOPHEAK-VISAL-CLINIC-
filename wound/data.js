// Wound dressing content — KM / EN / FR
const W = {
  ttl: { km: 'ការលាងរបួស', en: 'Wound dressing', fr: 'Pansement' },
  tabs: { rec: { km: '📝 កត់ត្រា', en: '📝 Record', fr: '📝 Fiche' }, guide: { km: '📘 មគ្គុទ្ទេសក៍បុគ្គលិក', en: '📘 Staff guide', fr: '📘 Guide soignant' }, pt: { km: '🏠 ការណែនាំអ្នកជំងឺ', en: '🏠 Patient advice', fr: '🏠 Conseils patient' } },

  TYPES: {
    surg: { km: 'ស្នាមវះក្រោយវះកាត់', en: 'Surgical incision', fr: 'Plaie opératoire' },
    lac: { km: 'របួសដាច់ (ដេរ)', en: 'Laceration (sutured)', fr: 'Plaie suturée' },
    abr: { km: 'របួសរលាត់ស្បែក', en: 'Abrasion', fr: 'Dermabrasion' },
    burn: { km: 'រលាក (ភ្លើង/ទឹកក្តៅ)', en: 'Burn', fr: 'Brûlure' },
    abs: { km: 'អាប់ស / របួសឆ្លង', en: 'Abscess / infected wound', fr: 'Abcès / plaie infectée' },
    ulcer: { km: 'ដំបៅរ៉ាំរ៉ៃ (ទឹកនោមផ្អែម / ដេក)', en: 'Chronic ulcer (diabetic / pressure)', fr: 'Ulcère chronique (diabétique / escarre)' },
    bite: { km: 'សត្វខាំ', en: 'Animal bite', fr: 'Morsure animale' }
  },
  NEXT: { surg: 2, lac: 2, abr: 1, burn: 1, abs: 1, ulcer: 1, bite: 1 },

  F: {
    pat: { km: 'ព័ត៌មានអ្នកជំងឺ', en: 'Patient', fr: 'Patient' },
    name: { km: 'ឈ្មោះ', en: 'Name', fr: 'Nom' }, age: { km: 'អាយុ', en: 'Age', fr: 'Âge' }, sex: { km: 'ភេទ', en: 'Sex', fr: 'Sexe' },
    sexO: [['', '—'], ['F', { km: 'ស្រី', en: 'Female', fr: 'Femme' }], ['M', { km: 'ប្រុស', en: 'Male', fr: 'Homme' }]],
    date: { km: 'កាលបរិច្ឆេទ', en: 'Date', fr: 'Date' }, visit: { km: 'លាងលើកទី', en: 'Dressing no.', fr: 'Pansement n°' },
    wound: { km: 'របួស', en: 'Wound', fr: 'Plaie' },
    type: { km: 'ប្រភេទរបួស', en: 'Wound type', fr: 'Type de plaie' },
    loc: { km: 'ទីតាំង', en: 'Location', fr: 'Localisation' }, locPh: { km: 'ឧ. ជើងស្តាំ កជើង', en: 'e.g. right ankle', fr: 'ex. cheville droite' },
    since: { km: 'ថ្ងៃរងរបួស / វះកាត់', en: 'Date of injury / surgery', fr: 'Date de la blessure / opération' },
    size: { km: 'ទំហំ (cm) បណ្តោយ × ទទឹង × ជម្រៅ', en: 'Size (cm) L × W × D', fr: 'Taille (cm) L × l × P' },
    bed: { km: 'បាតរបួស', en: 'Wound bed', fr: 'Lit de la plaie' },
    bedO: { gran: { km: 'សាច់ថ្មីក្រហម (granulation)', en: 'granulation', fr: 'bourgeonnement' }, epi: { km: 'ស្បែកថ្មីដុះ', en: 'epithelialising', fr: 'épidermisation' }, slough: { km: 'ស្រទាប់លឿង (slough)', en: 'slough', fr: 'fibrine' }, nec: { km: 'សាច់ងាប់ខ្មៅ (necrosis)', en: 'necrosis', fr: 'nécrose' }, closed: { km: 'បិទជិត', en: 'closed', fr: 'fermée' } },
    exu: { km: 'ទឹករំអិល', en: 'Exudate', fr: 'Exsudat' },
    exuO: [['none', { km: 'គ្មាន', en: 'none', fr: 'aucun' }], ['scant', { km: 'តិច', en: 'scant', fr: 'faible' }], ['mod', { km: 'មធ្យម', en: 'moderate', fr: 'modéré' }], ['heavy', { km: 'ច្រើន', en: 'heavy', fr: 'abondant' }]],
    exuT: { km: 'លក្ខណៈ', en: 'Type', fr: 'Aspect' },
    exuTO: [['', '—'], ['serous', { km: 'ថ្លា', en: 'serous', fr: 'séreux' }], ['ss', { km: 'លាយឈាម', en: 'serosanguineous', fr: 'séro-sanglant' }], ['pus', { km: 'ខ្ទុះ', en: 'purulent', fr: 'purulent' }]],
    edge: { km: 'គែមរបួស', en: 'Edges', fr: 'Berges' },
    edgeO: { appr: { km: 'ជិតល្អ', en: 'well approximated', fr: 'bien affrontées' }, gap: { km: 'របើក', en: 'gaping', fr: 'désunies' }, under: { km: 'ប្រហោងក្រោមគែម', en: 'undermined', fr: 'décollées' }, mac: { km: 'ស្បែកសើមស', en: 'macerated', fr: 'macérées' } },
    skin: { km: 'ស្បែកជុំវិញ', en: 'Surrounding skin', fr: 'Peau péri-lésionnelle' },
    skinO: { norm: { km: 'ធម្មតា', en: 'normal', fr: 'normale' }, ery: { km: 'ក្រហម', en: 'erythema', fr: 'érythème' }, sw: { km: 'ហើម', en: 'swelling', fr: 'œdème' }, warm: { km: 'ក្តៅ', en: 'warmth', fr: 'chaleur' }, ind: { km: 'រឹង', en: 'induration', fr: 'induration' } },
    odor: { km: 'មានក្លិន', en: 'Malodour', fr: 'Odeur' }, fever: { km: 'គ្រុនក្តៅ', en: 'Fever', fr: 'Fièvre' },
    pain: { km: 'ការឈឺ (0–10)', en: 'Pain (0–10)', fr: 'Douleur (0–10)' },
    proc: { km: 'ការធ្វើ', en: 'Procedure', fr: 'Soin réalisé' },
    clean: { km: 'លាងដោយ', en: 'Cleaned with', fr: 'Nettoyé au' },
    cleanO: { ns: { km: 'សេរ៉ូម NaCl 0.9%', en: 'normal saline 0.9%', fr: 'sérum physiologique 0,9 %' }, pvi: { km: 'Povidone-iodine 10%', en: 'povidone-iodine 10%', fr: 'povidone iodée 10 %' }, chx: { km: 'Chlorhexidine 0.05%', en: 'chlorhexidine 0.05%', fr: 'chlorhexidine 0,05 %' }, water: { km: 'ទឹកស្អាត', en: 'clean tap water', fr: 'eau propre' } },
    act: { km: 'សកម្មភាពបន្ថែម', en: 'Additional', fr: 'Gestes associés' },
    actO: { debr: { km: 'កោសសាច់ងាប់ (debridement)', en: 'debridement', fr: 'détersion' }, drain: { km: 'បញ្ចេញខ្ទុះ', en: 'pus drained', fr: 'drainage du pus' }, pack: { km: 'ញាត់មេស៊ែ (packing)', en: 'packing', fr: 'méchage' }, sut: { km: 'កាត់ខ្សែ', en: 'suture removal', fr: 'ablation des fils' }, swab: { km: 'យកសំណាកដាំមេរោគ', en: 'swab for culture', fr: 'prélèvement bactériologique' } },
    sutN: { km: 'ចំនួនខ្សែកាត់', en: 'Sutures removed', fr: 'Fils retirés' },
    dress: { km: 'រុំដោយ', en: 'Dressing', fr: 'Pansement' },
    dressO: { gauze: { km: 'មេស៊ែស្ងួត', en: 'dry gauze', fr: 'compresse sèche' }, tulle: { km: 'មេស៊ែខ្លាញ់ (paraffin tulle)', en: 'paraffin tulle', fr: 'tulle gras' }, ssd: { km: 'Silver sulfadiazine 1%', en: 'silver sulfadiazine 1%', fr: 'sulfadiazine argentique 1 %' }, pvig: { km: 'មេស៊ែ povidone', en: 'povidone-iodine gauze', fr: 'compresse povidone iodée' }, foam: { km: 'foam / hydrocolloid', en: 'foam / hydrocolloid', fr: 'mousse / hydrocolloïde' }, abx: { km: 'ក្រែមអង់ទីប៊ីយ៉ូទិក', en: 'antibiotic ointment', fr: 'pommade antibiotique' }, open: { km: 'ទុកចំហ', en: 'left open', fr: 'laissée à l’air' } },
    tet: { km: 'តេតាណូស', en: 'Tetanus', fr: 'Tétanos' },
    tetO: [['', '—'], ['ok', { km: 'ចាក់គ្រប់ (< 5 ឆ្នាំ)', en: 'up to date (< 5 y)', fr: 'à jour (< 5 ans)' }], ['tt', { km: 'ចាក់ TT/Td ថ្ងៃនេះ', en: 'Td given today', fr: 'dTP fait ce jour' }], ['tig', { km: 'Td + TIG ថ្ងៃនេះ', en: 'Td + TIG given today', fr: 'dTP + IgT ce jour' }], ['ref', { km: 'បដិសេធ / មិនទាន់', en: 'declined / not given', fr: 'refusé / non fait' }]],
    abxRx: { km: 'ថ្នាំ (អង់ទីប៊ីយ៉ូទិក / បំបាត់ឈឺ)', en: 'Medication (antibiotic / analgesic)', fr: 'Traitement (antibiotique / antalgique)' },
    plan: { km: 'ផែនការ', en: 'Plan', fr: 'Suite' },
    next: { km: 'ណាត់លាងបន្ទាប់', en: 'Next dressing', fr: 'Prochain pansement' },
    sutDue: { km: 'ណាត់កាត់ខ្សែ', en: 'Suture removal due', fr: 'Ablation des fils prévue' },
    notes: { km: 'កំណត់ចំណាំ', en: 'Notes', fr: 'Remarques' },
    out: { km: '📄 របាយការណ៍', en: '📄 Report', fr: '📄 Compte rendu' }
  },
  R: { // report labels
    head: { km: 'កំណត់ត្រាការលាងរបួស', en: 'WOUND DRESSING RECORD', fr: 'FICHE DE PANSEMENT' },
    pat: { km: 'អ្នកជំងឺ', en: 'Patient', fr: 'Patient' }, age: { km: 'អាយុ', en: 'Age', fr: 'Âge' }, sex: { km: 'ភេទ', en: 'Sex', fr: 'Sexe' },
    date: { km: 'កាលបរិច្ឆេទ', en: 'Date', fr: 'Date' }, visit: { km: 'លើកទី', en: 'Dressing no.', fr: 'Pansement n°' },
    ass: { km: 'ការវាយតម្លៃ', en: 'ASSESSMENT', fr: 'ÉVALUATION' }, proc: { km: 'ការធ្វើ', en: 'PROCEDURE', fr: 'SOIN' }, plan: { km: 'ផែនការ', en: 'PLAN', fr: 'SUITE' },
    day: { km: 'ថ្ងៃទី {n} ក្រោយរបួស', en: 'day {n} after injury', fr: 'J{n}' },
    infect: { km: 'មានសញ្ញាឆ្លងមេរោគ', en: 'Signs of infection present', fr: 'Signes d’infection présents' },
    noinf: { km: 'គ្មានសញ្ញាឆ្លងមេរោគ', en: 'No signs of infection', fr: 'Pas de signe d’infection' },
    advice: { km: 'បានផ្តល់ការណែនាំថែទាំនៅផ្ទះ', en: 'Home-care advice given', fr: 'Conseils de soins à domicile donnés' },
    sig: { km: 'អ្នកលាងរបួស', en: 'Nurse / Doctor', fr: 'Infirmier(ère) / Médecin' }
  },
  ui: { copy: { km: '📋 ចម្លង', en: '📋 Copy', fr: '📋 Copier' }, copied: { km: 'បានចម្លង ✓', en: 'Copied ✓', fr: 'Copié ✓' }, print: { km: '🖨️ បោះពុម្ព', en: '🖨️ Print', fr: '🖨️ Imprimer' }, reset: { km: '↺ ថ្មី', en: '↺ New', fr: '↺ Nouveau' }, ptPrint: { km: '🖨️ បោះពុម្ពឲ្យអ្នកជំងឺ', en: '🖨️ Print for patient', fr: '🖨️ Imprimer pour le patient' }, pick: { km: 'ជ្រើសប្រភេទរបួស', en: 'Choose the wound type', fr: 'Choisir le type de plaie' }, ret: { km: 'ថ្ងៃណាត់មកវិញ', en: 'Return date', fr: 'Date de retour' } },

  // ---------- STAFF GUIDE ----------
  GEN: {
    t: { km: 'ជំហានទូទៅ (របួសគ្រប់ប្រភេទ)', en: 'General steps (all wounds)', fr: 'Étapes générales (toutes plaies)' },
    s: [
      { km: 'លាងដៃ ពន្យល់អ្នកជំងឺ និងរៀបចំឧបករណ៍ស្អាត (ឈុតលាងរបួស មេស៊ែ សេរ៉ូម ស្រោមដៃ)។', en: 'Hand hygiene, explain to the patient, prepare a clean/sterile set (dressing pack, gauze, saline, gloves).', fr: 'Hygiène des mains, expliquer au patient, préparer un plateau propre/stérile (set, compresses, sérum, gants).' },
      { km: 'ពាក់ស្រោមដៃស្អាត ដោះមេស៊ែចាស់ (បើស្អិត សើមដោយសេរ៉ូមសិន) ហើយបោះចោល។ ដោះស្រោមដៃ លាងដៃ ពាក់ស្រោមដៃ sterile ថ្មី។', en: 'Clean gloves, remove the old dressing (soak with saline if stuck), discard. Remove gloves, hand hygiene, sterile gloves.', fr: 'Gants propres, retirer l’ancien pansement (humidifier au sérum s’il colle), jeter. Retirer les gants, hygiène des mains, gants stériles.' },
      { km: 'វាយតម្លៃរបួស៖ ទំហំ បាតរបួស ទឹករំអិល ក្លិន គែម ស្បែកជុំវិញ ការឈឺ និងសញ្ញាឆ្លងមេរោគ។', en: 'Assess: size, bed, exudate, odour, edges, surrounding skin, pain, signs of infection.', fr: 'Évaluer : taille, lit, exsudat, odeur, berges, peau péri-lésionnelle, douleur, signes d’infection.' },
      { km: 'លាងពីកន្លែងស្អាតទៅកន្លែងកខ្វក់ (ពីកណ្តាលចេញក្រៅ) ប្រើមេស៊ែមួយសម្រាប់ការជូតមួយដង។ សេរ៉ូម NaCl 0.9% គឺគ្រប់គ្រាន់សម្រាប់របួសភាគច្រើន។', en: 'Clean from clean to dirty (centre outwards), one gauze per stroke. Normal saline is enough for most wounds.', fr: 'Nettoyer du propre vers le sale (du centre vers l’extérieur), une compresse par passage. Le sérum physiologique suffit pour la plupart des plaies.' },
      { km: 'ជូតស្ងួតស្បែកជុំវិញ ដាក់មេស៊ែសមស្របតាមប្រភេទរបួស ហើយបិទឲ្យជិត។', en: 'Pat the surrounding skin dry, apply the dressing suited to the wound, secure it.', fr: 'Sécher la peau autour, appliquer le pansement adapté, fixer.' },
      { km: 'បោះសំរាមក្នុងធុងសំរាមពេទ្យ លាងដៃ កត់ត្រា ហើយផ្តល់ការណែនាំ និងថ្ងៃណាត់។', en: 'Dispose of waste as clinical waste, hand hygiene, document, give advice and the next appointment.', fr: 'Éliminer en DASRI, hygiène des mains, tracer, donner les conseils et le prochain rendez-vous.' }
    ]
  },
  TG: {
    surg: [
      { km: 'ទុកមេស៊ែដើមរយៈពេល ៤៨ ម៉ោង លុះត្រាតែសើម ឬមានឈាមហូរ។', en: 'Leave the theatre dressing for 48 h unless soaked or bleeding.', fr: 'Laisser le pansement du bloc 48 h sauf s’il est souillé ou saigne.' },
      { km: 'បន្ទាប់ពី ៤៨ ម៉ោង អាចងូតទឹកបាន ជូតស្ងួត ហើយប្តូររៀងរាល់ ២–៣ ថ្ងៃ ឬពេលសើម។', en: 'After 48 h the patient may shower; pat dry; change every 2–3 days or when wet.', fr: 'Après 48 h douche possible ; sécher ; changer tous les 2–3 jours ou si mouillé.' },
      { km: 'ពិនិត្យរកការហូរទឹករំអិល ការរបើកស្នាមវះ ក្រហម ឬខ្ទុះ។ ខ្ទុះ ឬការរបើក → រាយការណ៍ទៅវេជ្ជបណ្ឌិត។', en: 'Look for discharge, dehiscence, redness or pus. Pus or dehiscence → report to the doctor.', fr: 'Rechercher écoulement, désunion, rougeur ou pus. Pus ou désunion → prévenir le médecin.' }
    ],
    lac: [
      { km: 'រក្សាស្ងួត ២៤–៤៨ ម៉ោងដំបូង បន្ទាប់មកលាងស្រាលៗដោយទឹកស្អាត។', en: 'Keep dry for the first 24–48 h, then gentle washing with clean water.', fr: 'Garder au sec 24–48 h, puis lavage doux à l’eau propre.' },
      { km: 'កាត់ខ្សែតាមទីតាំង (មើលតារាងខាងក្រោម)។', en: 'Remove sutures according to site (see table below).', fr: 'Retirer les fils selon la localisation (voir tableau).' },
      { km: 'ពិនិត្យស្ថានភាពតេតាណូសគ្រប់ករណី។', en: 'Check tetanus status every time.', fr: 'Vérifier le statut antitétanique à chaque fois.' }
    ],
    abr: [
      { km: 'លាងឲ្យស្អាតដោយសេរ៉ូម ឬទឹកស្អាត យកដី/ខ្សាច់ចេញទាំងអស់ (បើចាំបាច់ ប្រើថ្នាំស្ពឹកកន្លែង) ដើម្បីការពារស្លាកស្នាមពណ៌ខ្មៅ។', en: 'Irrigate with saline or clean water and remove all grit (local anaesthetic if needed) to prevent traumatic tattooing.', fr: 'Irriguer et retirer toutes les particules (anesthésie locale si besoin) pour éviter le tatouage traumatique.' },
      { km: 'ដាក់ paraffin tulle ឬមេស៊ែមិនស្អិត ហើយរក្សាសំណើមល្មម។ ប្តូររៀងរាល់ ១–២ ថ្ងៃ។', en: 'Paraffin tulle or a non-adherent dressing, keep moist. Change every 1–2 days.', fr: 'Tulle gras ou pansement non adhérent, milieu humide. Changer tous les 1–2 jours.' }
    ],
    burn: [
      { km: 'ជំនួយដំបូង៖ លាងទឹកត្រជាក់ (មិនមែនទឹកកក) ២០ នាទី ក្នុងរយៈពេល ៣ ម៉ោងដំបូង។ ដោះចិញ្ចៀន/ខ្សែដៃ។', en: 'First aid: cool running water (not ice) for 20 min within 3 h. Remove rings/watches.', fr: 'Premiers soins : eau courante fraîche (pas de glace) 20 min dans les 3 h. Retirer bagues/montres.' },
      { km: 'វាយតម្លៃជម្រៅ និងផ្ទៃ (%TBSA ច្បាប់ ៩ ឬបាតដៃអ្នកជំងឺ ≈ 1%)។', en: 'Assess depth and area (%TBSA: rule of nines, or patient’s palm ≈ 1%).', fr: 'Évaluer profondeur et surface (% SCB : règle des 9, paume du patient ≈ 1 %).' },
      { km: 'ពងទឹកតូច ទុកមិនបែក។ ពងធំ/បែក ៖ កាត់ស្បែកងាប់ចេញ។ ដាក់ silver sulfadiazine 1% (មិនប្រើលើមុខ មិនប្រើលើស្ត្រីមានផ្ទៃពោះជិតគ្រប់ខែ ឬទារក < 2 ខែ) ឬ paraffin tulle។', en: 'Leave small blisters intact; deroof large or broken ones. Silver sulfadiazine 1% (not on face, late pregnancy or infants < 2 months) or paraffin tulle.', fr: 'Laisser les petites phlyctènes ; exciser les grandes ou rompues. Sulfadiazine argentique 1 % (pas sur le visage, en fin de grossesse ni < 2 mois) ou tulle gras.' },
      { km: 'បញ្ជូនបន្ត៖ ជ្រៅពេញស្បែក ផ្ទៃ > 10% (ក្មេង > 5%) មុខ ដៃ ប្រដាប់ភេទ សន្លាក់ រលាកជុំវិញ រលាកអគ្គិសនី/គីមី ឬផ្លូវដង្ហើម។', en: 'Refer: full thickness, > 10% TBSA (> 5% child), face, hands, genitals, joints, circumferential, electrical/chemical or inhalation burns.', fr: 'Adresser : profonde, > 10 % SCB (> 5 % enfant), visage, mains, organes génitaux, plis, circulaire, électrique/chimique ou inhalation.' }
    ],
    abs: [
      { km: 'បន្ទាប់ពីវះបញ្ចេញខ្ទុះ ៖ លាងប្រហោងដោយសេរ៉ូម ញាត់មេស៊ែស្រាលៗ (មិនតឹងពេក)។', en: 'After incision and drainage: irrigate the cavity with saline and pack loosely.', fr: 'Après incision-drainage : irriguer la cavité au sérum et mécher sans tasser.' },
      { km: 'ប្តូររៀងរាល់ថ្ងៃ ដកមេស៊ែញាត់ចេញបន្តិចម្តងៗ រហូតប្រហោងបិទពីបាតឡើង។', en: 'Change daily, reducing the packing gradually until the cavity heals from the base.', fr: 'Changer chaque jour, réduire progressivement le méchage jusqu’à cicatrisation du fond.' },
      { km: 'អង់ទីប៊ីយ៉ូទិក បើមានក្រហមរាលដាល គ្រុនក្តៅ ទឹកនោមផ្អែម ឬភាពស៊ាំខ្សោយ (តាមវេជ្ជបណ្ឌិត)។', en: 'Antibiotics if spreading cellulitis, fever, diabetes or immunosuppression (per doctor).', fr: 'Antibiotiques si cellulite extensive, fièvre, diabète ou immunodépression (sur avis médical).' }
    ],
    ulcer: [
      { km: 'ទឹកនោមផ្អែម ៖ ពិនិត្យជាតិស្ករ ការហូរឈាមជើង (ជីពចរ) និងអារម្មណ៍។ ដកសម្ពាធចេញ (កុំដើរលើដំបៅ)។', en: 'Diabetic: check glucose, foot pulses and sensation. Offload pressure.', fr: 'Diabétique : glycémie, pouls pédieux, sensibilité. Mise en décharge.' },
      { km: 'កោសសាច់ងាប់ និង slough ចេញ (បើមិនមានបញ្ហាឈាមរត់)។ ប្រើ foam/hydrocolloid ឬមេស៊ែសើម តាមបរិមាណទឹករំអិល។', en: 'Debride slough and necrosis (if perfusion adequate). Foam/hydrocolloid or moist gauze according to exudate.', fr: 'Détersion de la fibrine/nécrose (si perfusion correcte). Mousse/hydrocolloïde ou compresse humide selon l’exsudat.' },
      { km: 'ដំបៅដេក ៖ ប្តូរទីតាំងរៀងរាល់ ២ ម៉ោង ពូកការពារសម្ពាធ អាហារូបត្ថម្ភ។', en: 'Pressure ulcer: reposition every 2 h, pressure-relieving mattress, nutrition.', fr: 'Escarre : changement de position toutes les 2 h, matelas de prévention, nutrition.' },
      { km: 'បញ្ជូនបន្ត ៖ ឆ្អឹងលេចចេញ ក្រហមរាលដាល ជើងត្រជាក់/ខ្មៅ ឬមិនធូរស្បើយក្នុង ២–៤ សប្តាហ៍។', en: 'Refer: exposed bone, spreading infection, cold/black foot, or no improvement in 2–4 weeks.', fr: 'Adresser : os exposé, infection extensive, pied froid/noir, ou absence d’amélioration en 2–4 semaines.' }
    ],
    bite: [
      { km: 'លាងភ្លាមៗដោយទឹក និងសាប៊ូ យ៉ាងហោចណាស់ ១៥ នាទី បន្ទាប់មក povidone-iodine។', en: 'Wash immediately with soap and water for at least 15 min, then povidone-iodine.', fr: 'Laver immédiatement à l’eau et au savon au moins 15 min, puis povidone iodée.' },
      { km: 'ជាទូទៅ មិនដេរបិទ (លើកលែងមុខ)។ ពិចារណា amoxicillin-clavulanate ៣–៥ ថ្ងៃ សម្រាប់របួសជ្រៅ ដៃ មុខ ឬឆ្មាខាំ។', en: 'Generally do not close (except the face). Consider amoxicillin-clavulanate 3–5 days for deep, hand, face or cat bites.', fr: 'En général ne pas suturer (sauf visage). Discuter amoxicilline-acide clavulanique 3–5 j pour morsures profondes, main, visage ou chat.' },
      { km: 'វាយតម្លៃហានិភ័យជំងឺឆ្កែឆ្កួត ហើយបញ្ជូនទៅចាក់វ៉ាក់សាំង (Institut Pasteur ឬមណ្ឌលចាក់វ៉ាក់សាំង) ភ្លាមៗ។', en: 'Assess rabies risk and refer immediately for post-exposure vaccination (Institut Pasteur or vaccination centre).', fr: 'Évaluer le risque rabique et adresser sans délai pour la prophylaxie post-exposition (Institut Pasteur ou centre antirabique).' }
    ]
  },
  SUT: {
    t: { km: 'ពេលកាត់ខ្សែតាមទីតាំង', en: 'Suture removal by site', fr: 'Ablation des fils selon la zone' },
    rows: [[{ km: 'មុខ', en: 'Face', fr: 'Visage' }, '3–5'], [{ km: 'ស្បែកក្បាល', en: 'Scalp', fr: 'Cuir chevelu' }, '7–10'], [{ km: 'ដើមទ្រូង ពោះ ដៃ', en: 'Trunk, abdomen, arms', fr: 'Tronc, abdomen, bras' }, '7–10'], [{ km: 'ខ្នង', en: 'Back', fr: 'Dos' }, '10–14'], [{ km: 'ជើង', en: 'Legs', fr: 'Jambes' }, '10–14'], [{ km: 'លើសន្លាក់ បាតដៃ បាតជើង', en: 'Over joints, palms, soles', fr: 'Articulations, paumes, plantes' }, '14']],
    day: { km: 'ថ្ងៃ', en: 'days', fr: 'jours' }
  },
  TET: {
    t: { km: 'ការការពារតេតាណូស', en: 'Tetanus prophylaxis', fr: 'Prophylaxie antitétanique' },
    h: [{ km: 'ប្រវត្តិចាក់', en: 'Vaccination history', fr: 'Vaccination' }, { km: 'របួសស្អាត តូច', en: 'Clean, minor', fr: 'Plaie propre, mineure' }, { km: 'របួសកខ្វក់ / ធំ', en: 'Dirty / major', fr: 'Plaie souillée / majeure' }],
    rows: [
      [{ km: 'មិនដឹង ឬ < 3 ដូស', en: 'Unknown or < 3 doses', fr: 'Inconnue ou < 3 doses' }, 'Td', 'Td + TIG 250 IU'],
      [{ km: '≥ 3 ដូស ចុងក្រោយ < 5 ឆ្នាំ', en: '≥ 3 doses, last < 5 y', fr: '≥ 3 doses, dernière < 5 ans' }, '—', '—'],
      [{ km: '≥ 3 ដូស ចុងក្រោយ 5–10 ឆ្នាំ', en: '≥ 3 doses, last 5–10 y', fr: '≥ 3 doses, dernière 5–10 ans' }, '—', 'Td'],
      [{ km: '≥ 3 ដូស ចុងក្រោយ > 10 ឆ្នាំ', en: '≥ 3 doses, last > 10 y', fr: '≥ 3 doses, dernière > 10 ans' }, 'Td', 'Td']
    ]
  },
  INF: {
    t: { km: 'សញ្ញាឆ្លងមេរោគ / ត្រូវប្រាប់វេជ្ជបណ្ឌិត', en: 'Signs of infection / tell the doctor', fr: 'Signes d’infection / prévenir le médecin' },
    s: [
      { km: 'ក្រហមរាលដាលលើស 2 cm ពីគែមរបួស ឬមានខ្សែក្រហម', en: 'Redness spreading > 2 cm from the edge, or red streaks', fr: 'Rougeur > 2 cm des berges ou traînées rouges' },
      { km: 'ខ្ទុះ ក្លិនស្អុយ ឈឺខ្លាំងឡើងៗ', en: 'Pus, foul smell, increasing pain', fr: 'Pus, mauvaise odeur, douleur croissante' },
      { km: 'គ្រុនក្តៅ ≥ 38°C ញាក់', en: 'Fever ≥ 38 °C, chills', fr: 'Fièvre ≥ 38 °C, frissons' },
      { km: 'ស្នាមវះរបើក ឬហូរឈាមមិនឈប់', en: 'Wound opening up or bleeding that does not stop', fr: 'Plaie qui s’ouvre ou saignement persistant' }
    ]
  },

  // ---------- PATIENT ADVICE ----------
  PT: {
    head: { km: 'ការណែនាំថែទាំរបួសនៅផ្ទះ', en: 'Caring for your wound at home', fr: 'Soins de votre plaie à domicile' },
    gen: [
      { km: 'លាងដៃមុន និងក្រោយប៉ះរបួស។', en: 'Wash your hands before and after touching the wound.', fr: 'Lavez-vous les mains avant et après avoir touché la plaie.' },
      { km: 'រក្សារបួសឲ្យស្អាត និងស្ងួត។ កុំលាបថ្នាំបុរាណ ម្សៅ ឬប្រេងលើរបួស។', en: 'Keep the wound clean and dry. Do not put traditional remedies, powder or oil on it.', fr: 'Gardez la plaie propre et sèche. N’y mettez ni remède traditionnel, ni poudre, ni huile.' },
      { km: 'ញ៉ាំអាហារមានប្រូតេអ៊ីន (ត្រី សាច់ ពង សណ្តែក) ផ្លែឈើ បន្លែ និងផឹកទឹកឲ្យបានគ្រប់គ្រាន់។ ឈប់ជក់បារី។', en: 'Eat protein (fish, meat, eggs, beans), fruit and vegetables, drink enough water. Stop smoking.', fr: 'Mangez des protéines (poisson, viande, œufs, haricots), fruits et légumes, buvez suffisamment. Arrêtez de fumer.' },
      { km: 'លេបថ្នាំតាមវេជ្ជបញ្ជាឲ្យគ្រប់ចំនួនថ្ងៃ ទោះបីធូរហើយក៏ដោយ។', en: 'Take your medicines as prescribed for the full number of days, even if you feel better.', fr: 'Prenez vos médicaments comme prescrits, jusqu’au bout, même si vous allez mieux.' },
      { km: 'មកលាងរបួសតាមថ្ងៃណាត់។', en: 'Come back for dressings on the appointment dates.', fr: 'Revenez pour les pansements aux dates prévues.' }
    ],
    sp: {
      surg: [{ km: 'កុំឲ្យសើមក្នុង ៤៨ ម៉ោងដំបូង។ បន្ទាប់មកអាចងូតទឹកបាន តែកុំត្រាំក្នុងទឹក។', en: 'Keep it dry for the first 48 hours. After that you may shower, but do not soak it.', fr: 'Gardez au sec 48 h. Ensuite douche possible, sans bain.' }, { km: 'ចៀសវាងលើករបស់ធ្ងន់ ៤–៦ សប្តាហ៍ (វះពោះ)។', en: 'Avoid heavy lifting for 4–6 weeks (abdominal surgery).', fr: 'Évitez de porter lourd 4–6 semaines (chirurgie abdominale).' }],
      lac: [{ km: 'កុំឲ្យសើម ២៤–៤៨ ម៉ោង។ កុំទាញខ្សែ ឬកោស។', en: 'Keep dry for 24–48 hours. Do not pull at or scratch the stitches.', fr: 'Gardez au sec 24–48 h. Ne tirez pas sur les fils, ne grattez pas.' }, { km: 'ក្រោយកាត់ខ្សែ លាបឡេស និងការពារពីពន្លឺថ្ងៃ ៦ ខែ ដើម្បីកាត់បន្ថយស្លាកស្នាម។', en: 'After suture removal, moisturise and protect from sun for 6 months to reduce scarring.', fr: 'Après l’ablation des fils, hydratez et protégez du soleil 6 mois pour limiter la cicatrice.' }],
      abr: [{ km: 'កុំរបកក្រមរ ឬស្បែកស្ងួតចេញ។ ការពារពីពន្លឺថ្ងៃ។', en: 'Do not pick off scabs. Protect from the sun.', fr: 'N’arrachez pas les croûtes. Protégez du soleil.' }],
      burn: [{ km: 'កុំបំបែកពងទឹក។ កុំលាបថ្នាំដុសធ្មេញ ទឹកត្រី ឬប្រេង។', en: 'Do not burst blisters. Do not apply toothpaste, fish sauce or oil.', fr: 'Ne percez pas les cloques. N’appliquez ni dentifrice, ni sauce de poisson, ni huile.' }, { km: 'លើកផ្នែករលាកឲ្យខ្ពស់ ដើម្បីកាត់បន្ថយការហើម។', en: 'Keep the burned part raised to reduce swelling.', fr: 'Surélevez la zone brûlée pour limiter l’œdème.' }],
      abs: [{ km: 'មកប្តូរមេស៊ែរៀងរាល់ថ្ងៃ។ កុំច្របាច់ខ្ទុះខ្លួនឯង។', en: 'Come every day for the dressing. Do not squeeze it yourself.', fr: 'Venez chaque jour pour le pansement. Ne pressez pas vous-même.' }],
      ulcer: [{ km: 'កុំដើរលើដំបៅ ពាក់ស្បែកជើងទន់ ពិនិត្យជើងរៀងរាល់ថ្ងៃ។', en: 'Keep weight off the ulcer, wear soft shoes, check your feet every day.', fr: 'Ne marchez pas sur l’ulcère, chaussures souples, examinez vos pieds chaque jour.' }, { km: 'គ្រប់គ្រងជាតិស្ករឲ្យល្អ លេបថ្នាំទឹកនោមផ្អែមជាប្រចាំ។', en: 'Keep your blood sugar well controlled; take your diabetes medicines regularly.', fr: 'Contrôlez bien votre glycémie ; prenez votre traitement du diabète régulièrement.' }],
      bite: [{ km: 'ត្រូវចាក់វ៉ាក់សាំងការពារជំងឺឆ្កែឆ្កួតឲ្យគ្រប់ដូស តាមថ្ងៃណាត់។', en: 'Complete every dose of the rabies vaccine on the scheduled dates.', fr: 'Faites toutes les doses du vaccin antirabique aux dates prévues.' }, { km: 'តាមដានសត្វ ១០ ថ្ងៃ បើអាចធ្វើបាន។', en: 'Watch the animal for 10 days if possible.', fr: 'Surveillez l’animal 10 jours si possible.' }]
    },
    back: { km: 'ត្រឡប់មកវិញភ្លាមៗ ប្រសិនបើ៖', en: 'Come back straight away if:', fr: 'Revenez immédiatement si :' }
  }
};
