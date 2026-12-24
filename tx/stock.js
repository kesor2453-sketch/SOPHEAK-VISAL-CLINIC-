// Which clinic-stock items (FORMULARY) go with each condition in the treatment guide.
// Each rule: regex on the item name, optionally limited to EMR groups (IV/IM, PO, PIV, OPHTHALMIC, TOPICAL, VAGINAL, VACCINE, SUPPLY, OTHER).
// "miss" = key drugs from the guide that the clinic list does not have — [km, en, fr].
const PARA = /^(?!.*aceclofenac).*(?:parac[eé]tamol|doliprane|efferalgan|dafalgan|panadol|panol|hapacol|perfalgan)/i;
const STOCK = {
  dengue: { r: [[PARA, ['PO', 'PIV']], [/^sro$|ora-d/i], [/lactated|normal saline|^nss$|piv nss|piv lactat/i, ['PIV']]] },
  typhoid: { r: [[/azithrom/i], [/ceftriaxone/i], [/cefixim/i, ['PO']]] },
  malaria: { r: [], miss: [['Artesunate / ACT (ទទួលពី CNM)', 'Artesunate / ACT (from CNM)', 'Artésunate / ACT (via le CNM)'], ['Primaquine', 'Primaquine', 'Primaquine']] },
  urti: { r: [[PARA, ['PO']], [/cetiri|citiri|loratyn|deslorat/i], [/physiological saline/i]], miss: [['Oseltamivir', 'Oseltamivir', 'Oséltamivir']] },
  pharyngitis: { r: [[/amoxicilline|clamox/i, ['PO']], [/azithrom/i], [/^ibuprofen|^ibu$/i], [PARA, ['PO']]] },
  aom: { r: [[/amoxicilline|clamox/i, ['PO']], [/amoxiclav|augmentin/i], [/^ibuprofen|^ibu$/i]] },
  sinusitis: { r: [[/amoxiclav|augmentin/i], [/doxyc/i], [/physiological saline/i], [PARA, ['PO']]], miss: [['ថ្នាំបាញ់ច្រមុះ steroid (fluticasone/mometasone)', 'Intranasal steroid (fluticasone/mometasone)', 'Corticoïde nasal (fluticasone/mométasone)']] },
  cap: { r: [[/amoxicilline|clamox/i, ['PO']], [/amoxiclav|augmentin/i], [/azithrom/i], [/doxyc/i], [/ceftriaxone/i]] },
  asthma: { r: [[/salbutamol|ventaline/i], [/beroduale|inhalation for bronch/i], [/prednisone/i], [/hydrocortisone|dexamethasone/i, ['IV/IM']], [/montelukas/i]], miss: [['Budesonide-formoterol (inhaler)', 'Budesonide-formoterol inhaler', 'Budésonide-formotérol (inhalateur)']] },
  gastro: { r: [[/^sro$|ora-d/i], [/^zinc/i], [/lactated|normal saline|piv lactat|piv nss/i, ['PIV']]] },
  dysentery: { r: [[/azithrom/i], [/ceftriaxone/i], [/metronidazol/i], [/tinidazol/i], [/^sro$|ora-d/i]] },
  gerd: { r: [[/omeprazol|esomeprazol|lansoprazol|pantoprazol|aprazole/i, ['PO']], [/pylo kit/i], [/^tetracycline/i, ['PO']], [/^metronidazole$/i, ['PO']], [/gaviscon|maalox|phosphalugel/i]], miss: [['Bismuth', 'Bismuth', 'Bismuth']] },
  worms: { r: [[/albendazole|abandazol|zentel|mebendazole|mebandazole|pyrantel/i]] },
  cystitis: { r: [[/cefalexin|cephalexin/i, ['PO']]], miss: [['Nitrofurantoin', 'Nitrofurantoin', 'Nitrofurantoïne'], ['Fosfomycin 3 g', 'Fosfomycin 3 g', 'Fosfomycine 3 g']] },
  pyelo: { r: [[/ceftriaxone/i], [/ciprofloxacin/i, ['PO', 'PIV']], [/cefixim/i, ['PO']], [/levoflox/i]] },
  vaginal: { r: [[/fluconazole/i], [/^metronidazole$/i, ['PO']], [/tinidazol/i], [/candid v|gynomax|polygynax/i]], miss: [['Clotrimazole 500 mg (គ្រាប់ទ្វារមាស)', 'Clotrimazole 500 mg vaginal tablet', 'Clotrimazole 500 mg ovule']] },
  cellulitis: { r: [[/cefalexin|cephalexin/i, ['PO']], [/cloxacillin/i], [/bactrim|cotrim/i, ['PO']], [/doxyc/i], [/clindamycine/i]] },
  scabies: { r: [[/cetiri|citiri|chlorpheniramine/i, ['PO']]], miss: [['Permethrin 5%', 'Permethrin 5%', 'Perméthrine 5 %'], ['Ivermectin', 'Ivermectin', 'Ivermectine']] },
  tinea: { r: [[/ketoconazole|econazine|clozole/i], [/griseo/i]] },
  conj: { r: [[/tob|ofloxacin|ofrivid|cipro|cipzy|moxifloxacin|zevid/i, ['OPHTHALMIC']], [/olocure/i], [/tear|lacryl|optifresh/i, ['OPHTHALMIC']]] },
  htn: { r: [[/amlodipine|stamlo/i], [/losartan|lisinopril|coversyl|coveram/i], [/aldomet|adalate|nifehexal/i], [/betaloc|propanolol/i], [/furosemide|lasilix/i, ['PO']]] },
  dm2: { r: [[/metformin|glucophage/i], [/gliclazide|diamicron|gliben/i], [/actrapid/i], [/^statin|simvastatin|zimva|sim-stat/i]] },
  gout: { r: [[/colchicine/i], [/allopurinol|zyloric/i], [/apranax/i], [/^ibuprofen/i], [/prednisone/i], [/celecoxib/i]] },
  lbp: { r: [[/^ibuprofen|apranax|aceclofenac|celecoxib/i, ['PO']], [PARA, ['PO']], [/decontractyl/i], [/tramadol/i, ['PO']]] },
  headache: { r: [[PARA, ['PO']], [/^ibuprofen/i], [/primperan|metoclopramid/i, ['PO']], [/propanolol/i], [/amitriptyline|laroxyl/i]] },
  rhinitis: { r: [[/cetiri|citiri|levocetirizine|loratyn|deslorat|telfast/i, ['PO']], [/physiological saline/i]], miss: [['ថ្នាំបាញ់ច្រមុះ steroid', 'Intranasal steroid', 'Corticoïde nasal']] },
  urticaria: { r: [[/adrenaline/i], [/cetiri|citiri|levocetirizine|telfast|chlorpheniramine/i], [/prednisone/i], [/hydrocortisone|dexamethasone/i, ['IV/IM']]] },
  anemia: { r: [[/ferrovit|t[oô]t ?h[ée]ma|feroglobin/i], [/albendazole|abandazol/i]] }
};
function stockFor(id) {
  const st = STOCK[id]; if (!st || typeof FORMULARY === 'undefined') return { items: [], miss: [] };
  const seen = new Set(), items = [];
  for (const [re, groups] of st.r) for (const f of FORMULARY) {
    if (groups && !groups.includes(f.g)) continue;
    if (!re.test(f.n) || seen.has(f.c)) continue;
    seen.add(f.c); items.push(f);
  }
  return { items, miss: st.miss || [] };
}
