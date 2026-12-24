// SonoReport — schematic animated ultrasound illustrations (normal vs abnormal), key signs and normal sizes.
// Drawings are teaching schematics, not real ultrasound images.
const IL = (() => {
  let uid = 0;
  const g = v => `rgb(${v},${v},${v})`;
  const E = (cx, cy, rx, ry, v, ex = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${v == null ? 'none' : g(v)}" ${ex}/>`;
  const C = (cx, cy, r, v, ex = '') => E(cx, cy, r, r, v, ex);
  const P = (d, v, ex = '') => `<path d="${d}" fill="${v == null ? 'none' : g(v)}" ${ex}/>`;
  const R = (x, y, w, h, rx, v, ex = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${v == null ? 'none' : g(v)}" ${ex}/>`;
  const L = (x1, y1, x2, y2, v, w, ex = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${g(v)}" stroke-width="${w}" stroke-linecap="round" ${ex}/>`;
  const st = (v, w) => `stroke="${g(v)}" stroke-width="${w}"`;
  const shadow = (x, y, w) => `<path d="M${x - w / 2} ${y} L${x + w / 2} ${y} L${x + w / 2 + 3} 240 L${x - w / 2 - 3} 240Z" fill="url(#ilShd)"/>`;
  const enh = (x, y, w) => `<path d="M${x - w / 2} ${y} L${x + w / 2} ${y} L${x + w / 2} 240 L${x - w / 2} 240Z" fill="url(#ilEnh)"/>`;
  const pulse = (a = 'opacity', vals = '1;.25;1', dur = '1.6s') => `<animate attributeName="${a}" values="${vals}" dur="${dur}" repeatCount="indefinite"/>`;
  const ring = (cx, cy, rx, ry = rx) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#ffd24a" stroke-width="1.6" stroke-dasharray="4 3">${pulse('stroke-opacity')}</ellipse>`;
  const TL = t => { const L = typeof LANG !== 'undefined' ? LANG : 'km'; const d = typeof SVG_LAB !== 'undefined' && SVG_LAB[t]; return d && L !== 'en' ? d[L === 'km' ? 0 : 1] : t; };
  const lab = (x, y, t, tx, ty) => { t = TL(t); let an = tx < x ? 'end' : 'start'; const w = t.length * 5.3; if (an === 'start' && tx + w > 296) tx = Math.max(4, 296 - w); if (an === 'end' && tx - w < 4) tx = Math.min(296, 4 + w); return `<line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}" stroke="#ffd24a" stroke-width=".8"/><text x="${tx}" y="${ty + (ty > y ? 9 : -2)}" text-anchor="${an}" class="ilt">${t}</text>`; };
  const tag = (x, y, t) => `<text x="${x}" y="${y}" class="ilt">${TL(t)}</text>`;
  const beat = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ff5a5a">${pulse('opacity', '1;.15;1', '.43s')}</circle>`;
  const flow = (cx, cy, rx, ry, col, d = '0s') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${col}" opacity=".85"><animate attributeName="opacity" values=".9;.3;.9" dur="1s" begin="${d}" repeatCount="indefinite"/></ellipse>`;
  const RED = '#e8423b', BLUE = '#3b7be8';
  // seeded random dots
  const dots = (n, x, y, w, h, v, r = 1.4, seed = 1) => { let s = seed * 9301 + 49297, o = ''; for (let i = 0; i < n; i++) { s = (s * 9301 + 49297) % 233280; const a = s / 233280; s = (s * 9301 + 49297) % 233280; const b = s / 233280; o += C((x + a * w).toFixed(1), (y + b * h).toFixed(1), r, v); } return o; };

  // ---- organ building blocks ----
  const LIV = (v = 105, ex = '') => P('M5 10 L295 10 L295 118 Q220 150 140 140 Q70 133 5 150Z', v, ex);
  const LIVNOD = (v = 100) => P('M5 10 L295 10 L295 112 Q275 122 262 115 Q248 132 228 124 Q210 140 190 130 Q170 146 150 134 Q128 146 110 133 Q88 144 70 133 Q48 146 30 136 Q16 148 5 142Z', v);
  const KID = (cx, cy, s = 1, o = {}) => {
    const cort = o.cort ?? 85, rx = 46 * s, ry = 21 * s;
    let b = E(cx, cy, rx, ry, cort, o.thin ? st(150, 2) : '');
    if (o.hydro) b += E(cx, cy, rx * .55, ry * .5, 6) + E(cx - rx * .38, cy - ry * .25, rx * .17, ry * .28, 6) + E(cx + rx * .35, cy - ry * .2, rx * .17, ry * .28, 6) + E(cx, cy + ry * .3, rx * .15, ry * .25, 6);
    else if (!o.nosinus) b += E(cx, cy, rx * .55, ry * .38, o.sinus ?? 175);
    return b;
  };
  const GB = (cx, cy, rx, ry, wall = 2, wv = 150) => E(cx, cy, rx, ry, 8, st(wv, wall));
  const BLAD = (x, y, w, h, wall = 2, wv = 160) => R(x, y, w, h, 18, 6, st(wv, wall));
  const UT = (cx, cy, s = 1, v = 110) => P(`M${cx - 62 * s} ${cy} Q${cx - 60 * s} ${cy - 34 * s} ${cx - 10 * s} ${cy - 30 * s} Q${cx + 30 * s} ${cy - 26 * s} ${cx + 62 * s} ${cy - 10 * s} Q${cx + 70 * s} ${cy} ${cx + 62 * s} ${cy + 10 * s} Q${cx + 30 * s} ${cy + 26 * s} ${cx - 10 * s} ${cy + 30 * s} Q${cx - 60 * s} ${cy + 34 * s} ${cx - 62 * s} ${cy}Z`, v);
  const ENDO = (cx, cy, s = 1, v = 190, w = 3) => P(`M${cx - 45 * s} ${cy} Q${cx} ${cy - 4 * s} ${cx + 45 * s} ${cy - 4 * s}`, null, `stroke="${g(v)}" stroke-width="${w}" stroke-linecap="round"`);
  const OV = (cx, cy, rx, ry, n = 4, fr = 4, seed = 2) => { let b = E(cx, cy, rx, ry, 95); let s = seed; for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + seed; b += C((cx + Math.cos(a) * rx * .5).toFixed(1), (cy + Math.sin(a) * ry * .45).toFixed(1), fr, 8); } return b; };
  const SKIN = () => R(0, 0, 300, 16, 0, 150) + R(0, 16, 300, 20, 0, 70);
  const FAT = (y = 16, h = 40, v = 55) => R(0, y, 300, h, 0, v) + `<g opacity=".6">${[0, 1, 2, 3].map(i => L(0, y + 8 + i * 9, 300, y + 4 + i * 10, 120, .8)).join('')}</g>`;
  const MUSC = (y = 56, h = 40) => R(0, y, 300, h, 0, 70) + [0, 1, 2, 3, 4].map(i => L(0, y + 5 + i * 8, 300, y + 2 + i * 8, 110, 1)).join('');
  const BONE = (y) => P(`M0 ${y} Q150 ${y - 8} 300 ${y}`, null, `stroke="#eee" stroke-width="3"`) + shadow(150, y, 300);
  const TEND = (y, h, v = 120, n = 6) => R(20, y, 260, h, h / 2, 60) + Array.from({ length: n }, (_, i) => L(26, y + 2 + i * (h - 4) / (n - 1), 274, y + 2 + i * (h - 4) / (n - 1), v + 40, 1)).join('');
  const comp = (dur = '2.4s') => ({ v: `values="0;0;6;0"`, d: dur });
  const PROBE = () => `<g><path d="M118 0 L182 0 L178 6 L122 6Z" fill="#7fb2ff"><animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 5;0 0" dur="2.4s" repeatCount="indefinite"/></path></g>`;

  // ---- scenes: [body, labels] ----
  const S = {
    // ===== NORMAL =====
    liver_n: () => [LIV() + KID(210, 165), lab(80, 70, 'Liver', 40, 40) + lab(210, 165, 'Kidney', 255, 200)],
    gb_n: () => [LIV() + GB(150, 95, 42, 20), lab(185, 95, 'GB: wall ≤ 3 mm', 230, 130)],
    kid_n: () => [LIV(100) + KID(150, 140, 1.4), lab(150, 140, 'Renal sinus', 210, 190) + lab(105, 130, 'Cortex', 60, 100)],
    panc_n: () => [R(0, 60, 300, 50, 0, 95) + P('M60 120 Q150 100 240 120 Q250 140 230 145 Q150 130 70 145 Q50 140 60 120Z', 120) + C(150, 165, 8, 6) + E(150, 195, 30, 9, 6), lab(200, 128, 'Pancreas', 245, 100) + lab(150, 165, 'SMV', 95, 185) + lab(170, 195, 'Aorta/IVC', 220, 210)],
    spleen_n: () => [P('M20 40 Q150 10 280 60 Q260 150 150 150 Q40 140 20 40Z', 110) + KID(180, 190, .9), lab(150, 90, 'Spleen ≤ 120 mm', 200, 40)],
    bladder_n: () => [SKIN() + BLAD(70, 50, 160, 110), lab(150, 105, 'Bladder: wall ≤ 3 mm', 190, 190)],
    uterus_n: () => [BLAD(60, 30, 180, 60) + UT(160, 150) + ENDO(160, 150), lab(150, 60, 'Bladder', 70, 20) + lab(200, 147, 'Endometrium', 245, 200) + lab(110, 160, 'Uterus', 60, 205)],
    ovary_n: () => [BLAD(40, 25, 220, 55) + OV(150, 140, 45, 30, 5, 5), lab(150, 140, 'Follicles', 210, 195)],
    prostate_n: () => [BLAD(60, 30, 180, 100) + E(150, 165, 40, 28, 110), lab(150, 165, 'Prostate ≤ 25 mL', 205, 205)],
    appendix_n: () => [FAT(0, 60) + MUSC(60, 30) + `<ellipse cx="150" cy="140" rx="30" ry="9" fill="${g(120)}" ${st(200, 2)}><animate attributeName="ry" values="9;9;3;9" dur="2.4s" repeatCount="indefinite"/></ellipse>`, PROBE() + lab(180, 140, '< 6 mm, compressible', 215, 185)],
    groin_n: () => [FAT(0, 60) + MUSC(60, 50) + E(150, 150, 70, 18, 80), lab(150, 150, 'Inguinal canal: no bowel', 200, 200)],
    aorta_n: () => [R(0, 0, 300, 230, 0, 70) + R(20, 110, 260, 26, 13, 6, st(160, 2)) + BONE(190), lab(150, 123, 'Aorta < 30 mm', 200, 70)],
    breast_n: () => [SKIN() + FAT(36, 40, 60) + R(0, 76, 300, 70, 0, 140) + dots(18, 10, 80, 280, 60, 90, 2, 4) + MUSC(146, 30), lab(150, 110, 'Fibroglandular tissue', 210, 200)],
    thyroid_n: () => [SKIN() + MUSC(16, 25) + E(90, 100, 55, 32, 140) + E(210, 100, 55, 32, 140) + R(90, 65, 120, 18, 9, 140) + C(150, 110, 24, 20, st(200, 3)) + shadow(150, 130, 30) + C(55, 150, 13, 8) + C(245, 150, 13, 8), lab(90, 100, 'Right lobe', 40, 40) + lab(150, 110, 'Trachea', 150, 200) + lab(245, 150, 'CCA', 270, 200)],
    vein_n: () => [R(0, 0, 300, 230, 0, 75) + C(110, 120, 16, 6, st(150, 2)) + `<ellipse cx="190" cy="120" rx="22" ry="14" fill="${g(6)}" ${st(150, 2)}><animate attributeName="ry" values="14;14;1;14" dur="2.4s" repeatCount="indefinite"/></ellipse>`, PROBE() + lab(110, 120, 'Artery', 60, 70) + lab(205, 120, 'Vein collapses', 235, 175)],
    tendon_n: () => [SKIN() + FAT(36, 30) + TEND(80, 24) + BONE(180), lab(150, 92, 'Fibrillar tendon', 200, 140)],
    fat_n: () => [SKIN() + FAT(36, 70) + MUSC(106, 50), lab(150, 70, 'Subcutaneous fat', 200, 180)],
    pleura_n: () => [LIV() + P('M5 150 Q150 120 295 150', null, `stroke="#eee" stroke-width="3"`) + R(0, 152, 300, 80, 0, 60), lab(150, 136, 'Diaphragm', 200, 190)],
    heart_n: () => [LIV(95) + E(150, 165, 80, 45, 70, st(200, 3)) + E(130, 160, 25, 20, 10) + E(175, 165, 22, 18, 10), lab(150, 120, 'Pericardium', 220, 40)],
    morison_n: () => [LIV() + KID(160, 160, 1.1), lab(130, 140, 'Morison pouch: no fluid', 40, 205)],
    testis_n: () => [SKIN() + E(150, 125, 80, 48, 130) + dots(10, 90, 100, 120, 50, 150, 1.5, 7) + E(240, 90, 25, 16, 120), lab(150, 125, 'Testis 15–25 mL', 70, 205) + lab(240, 90, 'Epididymis', 255, 40)],
    node_n: () => [SKIN() + FAT(36, 50) + MUSC(86, 40) + E(150, 165, 40, 15, 60) + E(150, 165, 22, 6, 190), lab(150, 165, 'Fatty hilum', 210, 205)],
    salivary_n: () => [SKIN() + FAT(36, 20) + P('M40 60 Q150 40 260 60 Q270 160 150 170 Q30 160 40 60Z', 145), lab(150, 110, 'Parotid: homogeneous', 200, 200)],
    pylorus_n: () => [LIV() + E(150, 160, 50, 12, 60) + E(150, 160, 48, 4, 170), lab(150, 160, 'Muscle < 3 mm', 205, 205)],
    gs_n: () => [UT(150, 120, 1.6, 110) + C(150, 115, 26, 8, st(210, 4)) + C(140, 110, 5, null, st(240, 1.5)), lab(150, 115, 'Gestational sac', 220, 40) + lab(140, 110, 'Yolk sac', 70, 40)],
    fetus1_n: () => [UT(150, 125, 1.7, 110) + E(150, 120, 55, 38, 8, st(210, 4)) + P('M120 125 Q125 100 150 102 Q175 104 178 125 Q160 140 135 138Z', 150) + C(140, 108, 4, null, st(240, 1.5)), beat(152, 122, 3.5) + lab(165, 122, 'Heartbeat', 230, 200) + lab(150, 100, 'CRL', 150, 30)],
    fetus2_n: () => [R(0, 0, 300, 230, 0, 30) + E(150, 120, 75, 60, 120, st(220, 3)) + L(150, 66, 150, 175, 200, 2) + E(150, 125, 18, 9, 60), lab(75, 120, 'BPD', 40, 60) + lab(150, 125, 'Thalami', 230, 200) + `<line x1="78" y1="120" x2="222" y2="120" stroke="#ffd24a" stroke-dasharray="3 2"/>`],
    placenta_n: () => [R(0, 0, 300, 230, 0, 15) + P('M10 15 Q150 0 290 15 L290 50 Q150 40 10 50Z', 150) + E(150, 140, 60, 40, 110) + R(120, 205, 60, 10, 5, 120), lab(150, 30, 'Placenta: fundal', 200, 70) + lab(150, 210, 'Internal os', 70, 220)],
    pputerus_n: () => [BLAD(80, 10, 140, 30) + UT(150, 135, 1.9, 105) + ENDO(150, 135, 1.6, 200, 2), lab(170, 130, 'Thin stripe', 230, 205) + tag(10, 222, 'Postpartum uterus')],
    iud_n: () => [BLAD(60, 30, 180, 60) + UT(160, 150) + ENDO(160, 150, 1, 150, 2) + L(120, 150, 205, 146, 245, 4) + L(205, 146, 214, 136, 245, 3) + L(205, 146, 214, 156, 245, 3) + shadow(165, 150, 80), lab(200, 146, 'IUD in cavity', 240, 205)],

    // ===== LIVER / BILIARY / PANCREAS / SPLEEN =====
    fatty: () => [LIV(185) + KID(210, 165, 1, { cort: 60 }), lab(90, 70, 'Bright liver', 40, 40) + lab(195, 165, 'Darker kidney', 250, 205)],
    cirrhosis: () => [R(0, 0, 300, 230, 0, 6) + `<g transform="translate(0,15) scale(1,.85)">${LIVNOD(115)}${dots(40, 20, 20, 260, 90, 160, 1.6, 3)}</g>` + KID(230, 195, .7), lab(150, 120, 'Nodular contour', 200, 165) + lab(60, 180, 'Ascites', 40, 215)],
    hsm: () => [P('M5 10 L295 10 L295 170 Q150 200 5 190Z', 110) + P('M110 70 L150 90 L190 72', null, `stroke="${g(8)}" stroke-width="5"`) + P('M120 110 L150 95', null, `stroke="${g(8)}" stroke-width="4"`), lab(150, 90, 'Dilated IHBD', 210, 130) + tag(10, 222, 'Hepatomegaly (> 160 mm)')],
    ttube: () => [LIV() + R(60, 105, 180, 16, 8, 8, st(150, 2)) + L(80, 109, 220, 109, 240, 1.5) + L(80, 117, 220, 117, 240, 1.5), lab(150, 113, 'T-tube in CBD', 200, 170)],
    hcc: () => [LIV() + C(150, 75, 30, 165) + C(150, 75, 12, 60) + KID(220, 170, .9), ring(150, 75, 36) + lab(180, 75, 'Target mass', 230, 40)],
    klatskin: () => [LIV() + C(150, 115, 18, 60) + P('M60 50 Q110 80 135 108', null, `stroke="${g(8)}" stroke-width="5"`) + P('M240 50 Q190 80 165 108', null, `stroke="${g(8)}" stroke-width="5"`), ring(150, 115, 24) + lab(150, 115, 'Hilar mass', 200, 170) + lab(85, 65, 'Dilated ducts', 40, 30)],
    mets: () => [LIV() + [[70, 50], [160, 60], [230, 90], [110, 100]].map(([x, y], i) => C(x, y, 14 - i, 165) + C(x, y, 5, 60)).join(''), lab(160, 60, 'Multiple target lesions', 200, 160)],
    pkd: () => [R(0, 0, 300, 230, 0, 100) + dots(14, 30, 30, 240, 170, 6, 9, 11), tag(10, 222, 'Multiple cysts — liver & kidneys')],
    gallstone: () => [LIV() + GB(150, 90, 50, 22) + E(170, 103, 12, 7, 245) + shadow(170, 108, 22), lab(170, 103, 'Stone', 230, 70) + lab(170, 160, 'Acoustic shadow', 220, 205)],
    cholecystitis: () => [LIV() + E(150, 90, 56, 28, 70) + E(150, 90, 50, 22, 140) + E(150, 90, 44, 17, 8) + E(185, 95, 9, 6, 245) + shadow(185, 100, 16) + P('M90 115 Q150 130 210 115', null, `stroke="${g(5)}" stroke-width="4"`), lab(100, 80, 'Thick layered wall', 40, 40) + lab(150, 122, 'Pericholecystic fluid', 70, 205) + tag(200, 30, 'Murphy +')],
    gbpolyp: () => [LIV() + GB(150, 90, 50, 22) + C(150, 72, 6, 225), lab(150, 72, 'Polyp, no shadow', 220, 40)],
    cbdstone: () => [LIV() + R(50, 100, 200, 18, 9, 8, st(150, 2)) + E(200, 109, 9, 7, 245) + shadow(200, 114, 18), lab(110, 109, 'Dilated CBD', 50, 160) + lab(200, 109, 'Stone', 240, 60)],
    abscess_liver: () => [LIV() + P('M110 60 Q150 35 190 60 Q205 95 160 105 Q110 105 110 60Z', 55, st(130, 4)) + dots(10, 125, 55, 60, 40, 120, 2, 5) + enh(155, 105, 70), lab(160, 70, 'Thick wall + debris', 220, 40)],
    livercyst: () => [LIV() + C(150, 70, 24, 6) + enh(150, 92, 46), lab(150, 70, 'Anechoic, thin wall', 220, 40) + lab(150, 120, 'Enhancement', 200, 170)],
    hemangioma: () => [LIV() + C(150, 70, 20, 215), lab(150, 70, 'Bright, homogeneous', 220, 40)],
    hepatitis: () => [LIV(65) + Array.from({ length: 14 }, (_, i) => C(20 + (i * 53) % 260, 25 + (i * 37) % 100, 2.5, 230)).join(''), lab(130, 50, 'Dark liver, bright portal walls', 70, 205)],
    pvt: () => [LIV() + R(50, 90, 200, 22, 11, 8, st(160, 2)) + R(110, 93, 90, 16, 8, 120), ring(155, 101, 52, 14) + lab(155, 101, 'Thrombus in PV', 200, 170)],
    splenomegaly: () => [P('M5 20 Q150 0 295 30 L295 200 Q150 215 5 190Z', 110), tag(10, 222, 'Spleen > 130 mm')],
    pancreatitis: () => [R(0, 60, 300, 50, 0, 95) + P('M40 115 Q150 90 260 115 Q270 150 240 160 Q150 145 60 160 Q30 150 40 115Z', 60) + P('M30 170 Q150 160 270 172', null, `stroke="${g(5)}" stroke-width="5"`), lab(150, 128, 'Swollen hypoechoic', 205, 40) + lab(150, 166, 'Peripancreatic fluid', 70, 210)],
    chronpanc: () => [R(0, 60, 300, 50, 0, 95) + P('M70 125 Q150 110 230 125 Q235 138 225 142 Q150 132 75 142 Q65 138 70 125Z', 130) + L(80, 132, 220, 130, 8, 4) + [90, 130, 170, 205].map(x => C(x, 127, 2.5, 245)).join(''), lab(150, 131, 'Dilated duct + calcifications', 200, 190)],
    panchead: () => [R(0, 60, 300, 50, 0, 95) + P('M60 120 Q150 100 240 120 Q250 140 230 145 Q150 130 70 145 Q50 140 60 120Z', 120) + C(90, 132, 22, 55) + L(115, 130, 230, 125, 8, 4), ring(90, 132, 28) + lab(90, 132, 'Head mass', 40, 200) + lab(170, 128, 'Dilated duct', 220, 190)],

    // ===== URINARY =====
    kstone: () => [LIV(100) + KID(150, 130, 1.4) + E(170, 128, 7, 5, 250) + shadow(170, 132, 14), lab(170, 128, 'Calculus', 230, 60) + lab(170, 190, 'Shadow', 220, 210)],
    hydro: () => [LIV(100) + KID(150, 130, 1.4, { hydro: 1 }), lab(150, 130, 'Dilated pelvis/calyces', 210, 195)],
    ckd: () => [LIV(90) + KID(150, 130, .9, { cort: 170, sinus: 180 }), lab(150, 130, 'Small, bright, poor differentiation', 70, 205)],
    cystitis: () => [SKIN() + BLAD(70, 50, 160, 110, 9, 150) + dots(8, 100, 130, 100, 20, 120, 2, 3), lab(78, 105, 'Thick wall', 30, 205)],
    trabec: () => [SKIN() + R(70, 50, 160, 110, 18, 6) + P('M70 70 Q90 60 100 80 Q120 55 140 75 Q160 50 180 72 Q200 55 215 80 Q232 68 230 100 Q240 130 228 150 Q200 165 150 160 Q100 166 75 150 Q60 120 70 70Z', null, st(160, 6)), lab(100, 80, 'Trabeculated wall', 40, 30)],
    pvr: () => [SKIN() + BLAD(90, 110, 120, 50), lab(150, 135, 'Residual urine > 50 mL', 200, 205)],
    bph: () => [BLAD(50, 20, 200, 120) + P('M95 140 Q150 85 205 140 Q205 200 150 205 Q95 200 95 140Z', 110) + C(130, 150, 12, 170) + C(170, 150, 12, 170), lab(150, 110, 'Intravesical protrusion', 210, 40) + tag(10, 222, 'Prostate > 25 mL')],
    uvj: () => [BLAD(60, 70, 180, 110) + L(70, 30, 128, 66, 150, 14) + L(70, 30, 128, 66, 8, 10) + E(132, 70, 7, 5, 250) + shadow(132, 74, 14), lab(132, 70, 'UVJ stone', 200, 40) + lab(95, 45, 'Dilated ureter', 40, 200)],
    rcyst: () => [LIV(100) + KID(150, 130, 1.4) + C(205, 115, 18, 6) + enh(205, 133, 34), lab(205, 115, 'Simple cyst', 250, 60)],
    aml: () => [LIV(100) + KID(150, 130, 1.4) + C(110, 118, 12, 240), lab(110, 118, 'Echogenic lesion', 60, 60)],
    rmass: () => [LIV(100) + KID(150, 130, 1.4) + C(200, 128, 24, 120) + flow(198, 125, 6, 3, RED) + flow(205, 133, 5, 2, BLUE, '.4s'), ring(200, 128, 30) + lab(200, 128, 'Solid vascular mass', 245, 205)],
    pyelo: () => [LIV(100) + KID(150, 130, 1.7, { cort: 75, sinus: 120 }) + E(110, 120, 18, 12, 50), lab(110, 120, 'Hypoechoic area, swollen', 60, 205)],
    bstone: () => [SKIN() + BLAD(70, 40, 160, 120) + E(150, 148, 12, 7, 250) + shadow(150, 154, 24), lab(150, 148, 'Bladder stone', 210, 60)],
    btumor: () => [SKIN() + BLAD(70, 40, 160, 120) + P('M175 160 Q180 125 200 125 Q220 130 225 160Z', 130) + flow(200, 145, 5, 6, RED), lab(200, 140, 'Wall mass + flow', 230, 60)],

    // ===== GYN =====
    ovcyst: () => [BLAD(40, 20, 220, 50) + C(150, 130, 38, 8, st(130, 1.5)) + enh(150, 168, 70), lab(150, 130, 'Anechoic, thin wall', 220, 60)],
    fibroid: () => [BLAD(60, 20, 180, 50) + UT(150, 145, 1.3) + ENDO(150, 135, 1.2) + C(160, 168, 28, 42, st(140, 1.5)), ring(160, 168, 33) + lab(160, 168, 'Fibroid', 230, 210)],
    pcos: () => [BLAD(40, 20, 220, 50) + E(150, 140, 55, 38, 130) + Array.from({ length: 12 }, (_, i) => { const a = i / 12 * 6.283; return C((150 + Math.cos(a) * 44).toFixed(1), (140 + Math.sin(a) * 29).toFixed(1), 5, 8); }).join(''), lab(150, 140, '≥ 20 peripheral follicles', 200, 205)],
    endometrioma: () => [BLAD(40, 20, 220, 50) + C(150, 135, 36, 70, st(140, 2)) + dots(30, 120, 105, 60, 60, 105, 1.2, 8), lab(150, 135, 'Ground-glass content', 220, 205)],
    dermoid: () => [BLAD(40, 20, 220, 50) + C(150, 135, 38, 40, st(140, 2)) + C(140, 130, 14, 240) + shadow(140, 140, 26) + L(165, 120, 180, 118, 220, 1.5) + L(162, 150, 182, 148, 220, 1.5), lab(140, 130, 'Rokitansky nodule', 70, 60)],
    hemcyst: () => [BLAD(40, 20, 220, 50) + C(150, 135, 36, 30, st(140, 2)) + Array.from({ length: 7 }, (_, i) => P(`M${122 + i * 8} 110 Q${128 + i * 8} 135 ${120 + i * 8} 160`, null, st(140, 1))).join(''), lab(150, 135, 'Lace-like echoes', 220, 205)],
    torsion: () => [BLAD(40, 15, 220, 45) + E(150, 135, 60, 45, 100) + Array.from({ length: 8 }, (_, i) => { const a = i / 8 * 6.283; return C((150 + Math.cos(a) * 50).toFixed(1), (135 + Math.sin(a) * 36).toFixed(1), 5, 8); }).join(''), lab(150, 135, 'Enlarged, no Doppler flow', 200, 205)],
    ectopic: () => [BLAD(20, 10, 260, 35) + UT(105, 120, 1, 110) + ENDO(105, 118, .9, 160, 2) + C(225, 110, 18, 160) + C(225, 110, 9, 8) + P('M60 190 Q150 170 250 192 L250 215 L60 215Z', 15) + flow(225, 92, 7, 3, RED) + flow(240, 118, 3, 6, RED, '.3s'), lab(225, 110, 'Adnexal ring', 255, 60) + lab(105, 118, 'Empty uterus', 40, 60) + lab(150, 195, 'Free fluid', 60, 205)],
    adenomyosis: () => [BLAD(60, 20, 180, 50) + UT(150, 145, 1.4, 120) + ENDO(150, 130, 1.2) + dots(6, 110, 150, 80, 25, 8, 3, 6) + Array.from({ length: 6 }, (_, i) => L(105 + i * 16, 155, 100 + i * 18, 205, 40, 2)).join(''), lab(150, 165, 'Globular, cysts, fan shadows', 70, 220)],
    thickendo: () => [BLAD(60, 20, 180, 50) + UT(150, 145, 1.1, 105) + E(150, 143, 50, 10, 200), lab(150, 143, 'Thick endometrium > 4 mm', 200, 205)],
    toa: () => [BLAD(40, 15, 220, 45) + P('M95 110 Q150 80 210 110 Q225 160 150 175 Q85 165 95 110Z', 45, st(150, 4)) + L(150, 95, 150, 170, 150, 3) + dots(12, 110, 110, 90, 50, 120, 2, 9) + flow(100, 130, 4, 7, RED) + flow(205, 135, 4, 7, RED, '.5s'), lab(150, 130, 'Complex thick-walled mass', 210, 210)],
    iudmal: () => [BLAD(60, 30, 180, 60) + UT(160, 150) + ENDO(160, 150, 1, 150, 2) + L(95, 158, 150, 156, 245, 4) + shadow(120, 157, 50), lab(110, 158, 'Low-lying IUD', 60, 205)],

    // ===== OB abnormal =====
    failed: () => [UT(150, 125, 1.7, 110) + E(150, 120, 55, 38, 8, st(210, 4)) + P('M120 125 Q125 100 150 102 Q175 104 178 125 Q160 140 135 138Z', 150) + P('M132 110 Q140 104 148 110', null, st(220, 2)), lab(152, 122, 'CRL ≥ 7 mm, NO heartbeat', 70, 205)],
    miscarriage: () => [UT(150, 125, 1.6, 110) + P('M110 115 Q130 100 160 110 Q190 112 195 128 Q160 140 120 132Z', 20, st(170, 3)) + dots(8, 120, 112, 70, 20, 180, 2.5, 12), lab(150, 122, 'Irregular sac / debris', 210, 205)],
    molar: () => [UT(150, 125, 1.9, 110) + E(150, 120, 75, 45, 170) + dots(40, 85, 85, 130, 70, 8, 3.2, 21), lab(150, 120, 'Snowstorm, no fetus', 220, 205)],
    previa: () => [R(0, 0, 300, 230, 0, 15) + P('M40 200 Q150 120 260 200 L260 218 L40 218Z', 150) + R(130, 205, 40, 10, 5, 90) + E(150, 90, 70, 45, 110), lab(150, 190, 'Placenta covers os', 220, 140)],
    oligo: () => [R(0, 0, 300, 230, 0, 110) + E(150, 120, 75, 50, 140) + P('M70 170 Q150 178 230 170', null, st(6, 3)), lab(150, 172, 'Little fluid, AFI < 5 cm', 70, 215)],
    twins: () => [UT(150, 125, 2, 110) + E(105, 120, 45, 40, 8, st(210, 3)) + E(195, 120, 45, 40, 8, st(210, 3)) + P('M150 85 L142 80 L158 80Z', 210) + C(105, 125, 14, 150) + C(195, 125, 14, 150), beat(105, 125, 3) + beat(195, 125, 3) + lab(150, 82, 'Lambda sign (DCDA)', 200, 30)],
    iufd: () => [R(0, 0, 300, 230, 0, 30) + E(150, 120, 75, 60, 110, st(220, 3)) + P('M90 70 L120 65 M200 70 L178 64', null, st(240, 3)), lab(150, 120, 'No heartbeat, skull overlap', 70, 210)],
    rpoc: () => [BLAD(80, 10, 140, 30) + UT(150, 135, 1.6, 105) + P('M110 133 Q130 115 165 122 Q195 128 192 140 Q160 152 115 144Z', 200) + flow(160, 133, 7, 4, RED) + flow(140, 136, 5, 3, BLUE, '.4s'), lab(160, 133, 'Echogenic mass + flow', 220, 205)],
    endometritis: () => [BLAD(80, 10, 140, 30) + UT(150, 135, 2, 100) + E(150, 133, 55, 12, 55) + [125, 150, 170].map(x => C(x, 130, 3, 250) + `<path d="M${x - 2} 134 L${x + 2} 134 L${x + 4} 240 L${x - 4} 240Z" fill="url(#ilDirty)"/>`).join(''), lab(150, 130, 'Fluid + gas (dirty shadow)', 210, 205)],
    cs_hematoma: () => [BLAD(40, 15, 220, 50) + UT(160, 150, 1.4, 105) + P('M70 70 Q150 60 230 72 Q230 92 150 96 Q75 92 70 70Z', 60, st(130, 2)) + dots(8, 90, 72, 120, 15, 130, 2, 4), lab(150, 82, 'Bladder-flap hematoma', 210, 205)],
    hematometra: () => [BLAD(80, 10, 140, 30) + UT(150, 135, 1.6, 105) + E(150, 133, 50, 20, 30) + dots(16, 105, 118, 90, 30, 70, 1.4, 7), lab(150, 133, 'Fluid/clot in cavity', 220, 205)],

    // ===== GI / WALL / VASCULAR =====
    appy: () => [FAT(0, 60, 95) + MUSC(60, 30) + E(150, 140, 38, 16, 150) + E(150, 140, 30, 11, 60) + E(150, 140, 18, 5, 200) + flow(122, 136, 4, 3, RED) + flow(178, 144, 4, 3, RED, '.5s'), PROBE() + lab(185, 140, '≥ 6 mm, NOT compressible', 210, 190) + tag(10, 222, 'Ring-of-fire')],
    hernia: () => [FAT(0, 60) + MUSC(60, 50) + `<g><animateTransform attributeName="transform" type="translate" values="40 40;40 40;0 0;0 0;40 40" dur="3s" repeatCount="indefinite"/>${E(150, 105, 28, 18, 90, st(170, 2))}${dots(6, 130, 96, 40, 18, 180, 1.8, 2)}</g>`, lab(150, 105, 'Bowel on Valsalva', 220, 190) + tag(10, 222, 'Valsalva →')],
    lipoma: () => [SKIN() + FAT(36, 80) + E(150, 76, 50, 18, 85) + [0, 1, 2].map(i => L(110, 70 + i * 6, 190, 68 + i * 6, 130, .8)).join('') + MUSC(116, 40), lab(150, 76, 'Oval, fat-like', 215, 190)],
    aaa: () => [R(0, 0, 300, 230, 0, 70) + P('M20 110 L90 110 Q150 70 210 110 L280 110 L280 136 L210 136 Q150 176 90 136 L20 136Z', 6, st(160, 2)) + P('M100 118 Q150 92 200 118', null, st(110, 6)) + BONE(195), lab(150, 123, '≥ 30 mm, mural thrombus', 200, 60)],
    dvt: () => [R(0, 0, 300, 230, 0, 75) + C(110, 120, 16, 6, st(150, 2)) + E(190, 120, 22, 14, 115, st(150, 2)), PROBE() + lab(110, 120, 'Artery', 60, 70) + lab(205, 120, 'NOT compressible, thrombus', 210, 180)],
    svt: () => [SKIN() + FAT(36, 70) + E(150, 70, 30, 12, 120, st(160, 2)) + MUSC(106, 50), PROBE() + lab(150, 70, 'Superficial vein with clot', 200, 200)],
    varicose: () => [SKIN() + FAT(36, 90) + P('M10 70 Q60 40 100 80 Q140 120 180 70 Q220 30 290 80', null, `stroke="${g(8)}" stroke-width="12"`) + flow(100, 80, 6, 4, BLUE) + flow(180, 70, 6, 4, RED, '.5s'), lab(150, 90, 'Dilated veins, reflux > 0.5 s', 200, 200)],

    // ===== BREAST / THYROID / NECK =====
    fibroadenoma: () => [SKIN() + FAT(36, 40, 60) + R(0, 76, 300, 70, 0, 140) + E(150, 110, 40, 18, 55) + dots(6, 80, 80, 40, 20, 8, 5, 3) + MUSC(146, 30), lab(150, 110, 'Oval, parallel, circumscribed', 200, 200) + lab(90, 90, 'Cysts', 40, 50)],
    breastca: () => [SKIN() + FAT(36, 40, 60) + R(0, 76, 300, 70, 0, 140) + P('M150 60 L160 80 L180 75 L170 95 L190 110 L168 118 L175 140 L152 128 L135 145 L132 122 L110 115 L130 100 L118 80 L140 85Z', 40) + shadow(150, 140, 50) + MUSC(150, 26), lab(160, 100, 'Irregular, taller-than-wide', 220, 40) + lab(150, 180, 'Shadowing', 70, 205)],
    goiter: () => [SKIN() + MUSC(16, 25) + E(90, 105, 60, 38, 140) + E(215, 105, 62, 40, 140) + R(90, 68, 125, 18, 9, 140) + C(150, 112, 22, 20, st(200, 3)) + C(80, 100, 10, 70) + C(225, 100, 18, 80, st(240, 2)) + C(215, 125, 12, 70), lab(225, 100, 'Nodules', 260, 40)],
    babscess: () => [SKIN() + FAT(36, 40, 90) + R(0, 76, 300, 70, 0, 140) + P('M110 85 Q150 65 195 90 Q205 125 150 132 Q100 128 110 85Z', 45, st(150, 4)) + dots(10, 125, 90, 60, 30, 130, 2, 6), lab(150, 105, 'Thick-walled collection', 210, 200)],
    bcystm: () => [SKIN() + FAT(36, 40, 60) + R(0, 76, 300, 70, 0, 140) + E(70, 104, 18, 11, 6) + enh(70, 115, 34) + E(160, 112, 26, 15, 6) + enh(160, 127, 50) + E(240, 100, 13, 9, 6) + enh(240, 109, 24) + MUSC(150, 26), lab(160, 112, 'Multiple cysts', 210, 205)],
    bcystc: () => [SKIN() + FAT(36, 40, 60) + R(0, 76, 300, 70, 0, 140) + E(150, 108, 32, 19, 30) + dots(40, 124, 96, 52, 20, 70, 1.1, 4) + `<path d="M121 114 Q150 116 179 114 L176 121 Q150 130 124 121Z" fill="${'#6a6a6a'}"/>` + enh(150, 127, 56) + MUSC(150, 26), lab(140, 102, 'Internal echoes', 40, 50) + lab(165, 119, 'Fluid–debris level', 230, 205)],
    bcystx: () => [SKIN() + FAT(36, 40, 60) + R(0, 76, 300, 70, 0, 140) + E(150, 108, 36, 22, 8, 'stroke="#bbb" stroke-width="4"') + L(140, 89, 152, 128, 190, 3) + P('M158 127 Q164 98 182 104 Q190 118 178 129Z', 150) + flow(174, 118, 4, 3, '#e03131') + flow(179, 114, 3, 2, '#1c7ed6', '.4s') + MUSC(150, 26), lab(176, 118, 'Mural nodule + flow', 230, 205) + lab(146, 100, 'Thick septum', 40, 50)],
    galacto: () => [SKIN() + FAT(36, 40, 60) + R(0, 76, 300, 70, 0, 150) + E(150, 108, 32, 19, 6) + `<clipPath id="gfl"><ellipse cx="150" cy="108" rx="32" ry="19"/></clipPath><rect x="110" y="86" width="80" height="20" fill="#d0d0d0" clip-path="url(#gfl)"/><ellipse cx="150" cy="108" rx="32" ry="19" fill="none" stroke="#e8e8e8" stroke-width="1.5"/>` + enh(150, 127, 56) + MUSC(150, 26), lab(170, 106, 'Fat–fluid level', 230, 205)],
    bcyst: () => [SKIN() + FAT(36, 40, 60) + R(0, 76, 300, 70, 0, 140) + E(150, 108, 30, 18, 6) + enh(150, 126, 56) + MUSC(150, 26), lab(150, 108, 'Anechoic + enhancement', 210, 205)],
    node_tb: () => [SKIN() + FAT(36, 40) + MUSC(76, 30) + C(110, 150, 26, 50) + C(110, 150, 10, 10) + C(160, 158, 22, 50) + C(205, 150, 20, 55), lab(110, 150, 'Round, no hilum, necrosis', 50, 210) + lab(185, 155, 'Matted', 240, 205)],
    thyroiditis: () => [SKIN() + MUSC(16, 25) + E(90, 100, 58, 34, 95) + E(210, 100, 58, 34, 95) + R(90, 64, 120, 18, 9, 95) + dots(30, 40, 75, 220, 55, 60, 3, 13) + C(150, 110, 24, 20, st(200, 3)) + flow(90, 95, 8, 5, RED) + flow(215, 100, 8, 5, RED, '.3s') + flow(70, 110, 5, 3, BLUE, '.6s'), lab(90, 100, 'Heterogeneous, hypoechoic', 40, 200)],
    thycyst: () => [SKIN() + MUSC(16, 25) + E(90, 100, 55, 32, 140) + E(210, 100, 55, 32, 140) + R(90, 65, 120, 18, 9, 140) + C(210, 100, 20, 8) + enh(210, 120, 38) + C(150, 110, 24, 20, st(200, 3)), lab(210, 100, 'Cystic nodule', 250, 40)],
    parotitis: () => [SKIN() + FAT(36, 20) + P('M30 55 Q150 35 270 55 Q285 175 150 185 Q20 175 30 55Z', 95) + flow(120, 110, 10, 6, RED) + flow(180, 120, 8, 5, RED, '.4s') + flow(150, 140, 6, 4, BLUE, '.7s'), lab(150, 120, 'Enlarged, hypervascular', 210, 205)],

    // ===== SCROTUM =====
    hydrocele: () => [SKIN() + E(150, 120, 105, 72, 6) + E(150, 125, 70, 42, 130), lab(150, 70, 'Fluid around testis', 220, 30)],
    varicocele: () => [SKIN() + E(150, 160, 70, 40, 130) + P('M40 60 Q70 40 100 70 Q130 100 160 60 Q190 30 230 70', null, `stroke="${g(8)}" stroke-width="10"`) + flow(100, 70, 5, 3, BLUE) + flow(160, 60, 5, 3, RED, '.5s'), lab(130, 70, 'Veins > 3 mm, reflux', 200, 30)],
    epididymo: () => [SKIN() + E(150, 135, 75, 45, 120) + E(235, 85, 40, 26, 80) + flow(230, 80, 9, 6, RED) + flow(245, 92, 7, 5, RED, '.3s') + flow(220, 95, 6, 4, BLUE, '.6s'), lab(235, 85, 'Swollen, hyperemic', 250, 200)],
    torsion_t: () => [SKIN() + E(150, 125, 80, 48, 100) + dots(8, 90, 100, 120, 50, 70, 3, 4), lab(150, 125, 'NO flow on Doppler', 70, 205) + tag(200, 30, 'URGENT')],
    testmass: () => [SKIN() + E(150, 125, 80, 48, 130) + C(170, 125, 22, 60) + flow(168, 120, 5, 4, RED) + flow(176, 132, 4, 3, BLUE, '.4s'), ring(170, 125, 28) + lab(170, 125, 'Solid vascular mass', 230, 205)],

    // ===== CHEST / FAST / DENGUE / PERICARDIUM =====
    pericard: () => [LIV(95) + E(150, 165, 86, 52, 6) + E(150, 165, 70, 40, 70, st(200, 3)) + E(130, 160, 22, 17, 10) + E(173, 165, 19, 15, 10), lab(150, 118, 'Pericardial effusion', 225, 40)],
    fast_pos: () => [LIV() + KID(160, 165, 1.1) + P('M70 140 Q150 128 230 140 L230 147 Q150 136 70 148Z', 5), lab(150, 140, 'Fluid in Morison pouch', 40, 205)],
    dengue: () => [LIV() + E(150, 90, 56, 28, 60) + E(150, 90, 50, 22, 150) + E(150, 90, 44, 17, 50) + E(150, 90, 38, 12, 8) + P('M5 150 Q150 125 295 152 L295 170 L5 170Z', 5), lab(105, 82, 'GB wall edema', 40, 40) + lab(150, 155, 'Ascites', 210, 200)],
    pleural: () => [LIV() + P('M5 150 Q150 120 295 150', null, `stroke="#eee" stroke-width="3"`) + P('M5 153 Q150 123 295 153 L295 232 L5 232Z', 6) + P('M70 200 Q150 175 230 200 Q150 215 70 200Z', 110), lab(150, 160, 'Anechoic effusion', 200, 120) + lab(150, 200, 'Collapsed lung', 60, 175)],

    // ===== PEDS =====
    intuss: () => [R(0, 0, 300, 230, 0, 90) + C(150, 120, 50, 60) + C(150, 120, 38, 150) + C(150, 120, 26, 60) + C(150, 120, 14, 170), lab(150, 120, 'Target / doughnut sign', 220, 205)],
    hps: () => [LIV() + E(150, 160, 60, 22, 55) + E(150, 160, 56, 7, 170), lab(150, 145, 'Muscle ≥ 3 mm, length ≥ 15 mm', 60, 215)],
    mesadenitis: () => [R(0, 0, 300, 230, 0, 100) + E(100, 110, 20, 13, 55) + E(160, 130, 22, 14, 55) + E(210, 100, 18, 12, 55), lab(160, 130, 'Nodes short axis ≥ 8 mm', 200, 205)],

    // ===== MSK / SOFT TISSUE =====
    tendon_thick: () => [SKIN() + FAT(36, 26) + `<path d="M20 90 Q150 62 280 90 L280 110 Q150 140 20 110Z" fill="${g(80)}"/>` + Array.from({ length: 6 }, (_, i) => P(`M26 ${92 + i * 3} Q150 ${70 + i * 11} 274 ${92 + i * 3}`, null, st(150, 1))).join('') + BONE(185), lab(150, 95, 'Fusiform thickening', 210, 150)],
    plantar_thick: () => [SKIN() + FAT(36, 50) + R(20, 90, 260, 30, 15, 100) + E(150, 105, 30, 12, 50) + C(125, 100, 2.5, 250) + C(176, 108, 2.5, 250) + BONE(180), lab(150, 105, 'Fascia > 4 mm, hypoechoic', 210, 160)],
    knee_eff: () => [SKIN() + FAT(36, 26) + TEND(64, 18) + P('M40 100 Q150 80 260 100 Q260 140 150 140 Q40 140 40 100Z', 8, st(140, 5)) + BONE(170), lab(150, 115, 'Effusion + thick synovium', 200, 205)],
    biceps_tear: () => [SKIN() + FAT(36, 26) + TEND(80, 20, 120) + R(130, 78, 40, 24, 6, 8) + BONE(170), lab(150, 90, 'Fluid-filled gap', 200, 150)],
    cellulitis: () => [SKIN() + FAT(36, 90, 115) + P('M0 60 L300 55 M0 80 L300 78 M0 100 L300 96 M40 36 L50 126 M120 36 L110 126 M200 36 L210 126', null, st(10, 2.5)) + MUSC(126, 40), lab(150, 80, 'Thick bright fat, cobblestone', 200, 200)],
    myositis: () => [SKIN() + FAT(36, 30, 90) + MUSC(66, 80) + E(150, 105, 40, 20, 45) + enh(150, 125, 70), lab(150, 105, 'Hypoechoic, lost fibres', 210, 200)],
    st_abscess: () => [SKIN() + FAT(36, 90, 100) + P('M100 60 Q150 40 205 62 Q215 100 150 110 Q95 105 100 60Z', 40, st(150, 4)) + dots(12, 115, 60, 80, 35, 130, 2, 6) + enh(155, 110, 90), lab(155, 80, 'Collection + debris', 215, 200)],
    sebaceous: () => [SKIN() + FAT(36, 80) + E(150, 72, 42, 24, 110) + E(150, 72, 32, 17, 140, st(90, 2)) + E(150, 72, 20, 10, 110, st(90, 2)) + L(150, 16, 150, 48, 70, 3) + enh(150, 96, 70), lab(150, 72, 'Onion-ring, punctum', 210, 200)],
    ganglion: () => [SKIN() + FAT(36, 30) + E(150, 90, 40, 20, 6) + enh(150, 110, 70) + TEND(120, 16) + BONE(175), lab(150, 90, 'Anechoic cyst', 210, 40)],
    baker: () => [SKIN() + FAT(36, 30) + MUSC(66, 90) + P('M90 100 Q150 75 220 100 Q235 140 150 145 Q80 140 90 100Z', 8) + enh(155, 145, 110), lab(150, 115, 'Popliteal cyst', 220, 200)]
  };

  // template → [normal scene, abnormal scene (or null), normal-value keys]
  const M = {
    'abd-normal': ['liver_n', null, ['liver', 'pv', 'cbd', 'gb', 'panc', 'spleen', 'kid', 'bladder']], 'abd-iud': ['uterus_n', 'iud_n', ['uterus', 'endo']], 'pelvic-normal': ['uterus_n', null, ['uterus', 'endo', 'endopm', 'ovary']],
    'ob-early': ['gs_n', null, ['msd', 'fhr', 'failed']], 'ob-dating': ['fetus1_n', null, ['crl', 'fhr', 'nt']], 'ob-23': ['fetus2_n', null, ['fhr', 'afi', 'previa']], 'ob-failed': ['fetus1_n', 'failed', ['failed', 'fhr']],
    'ob-miscarriage': ['uterus_n', 'miscarriage', ['endo', 'evac']], molar: ['gs_n', 'molar', ['msd']], previa: ['placenta_n', 'previa', ['previa']], oligo: ['fetus2_n', 'oligo', ['afi']], twins: ['fetus1_n', 'twins', ['fhr', 'discord']], iufd: ['fetus2_n', 'iufd', ['fhr']],
    'pp-normal': ['pputerus_n', null, ['ppu', 'ppendo']], 'pp-cs-normal': ['pputerus_n', null, ['ppu', 'ppendo']], 'rpoc-pp': ['pputerus_n', 'rpoc', ['ppendo']], 'pp-endometritis': ['pputerus_n', 'endometritis', ['ppu', 'ppendo']], 'pp-cs-hematoma': ['pputerus_n', 'cs_hematoma', ['ppu']],
    'evac-normal': ['uterus_n', null, ['evac', 'uterus']], 'evac-rpoc': ['uterus_n', 'rpoc', ['evac']], 'evac-hematometra': ['uterus_n', 'hematometra', ['evac', 'uterus']],
    fatty: ['liver_n', 'fatty', ['liver']], cirrhosis: ['liver_n', 'cirrhosis', ['liver', 'pv', 'spleen']], hsm: ['liver_n', 'hsm', ['liver', 'spleen', 'cbd']], ttube: ['gb_n', 'ttube', ['cbd', 'cbdpost']], hcc: ['liver_n', 'hcc', ['liver', 'pv']], klatskin: ['liver_n', 'klatskin', ['cbd']], mets: ['liver_n', 'mets', ['liver']], pkd: ['kid_n', 'pkd', ['liver', 'kid']],
    gallstone: ['gb_n', 'gallstone', ['gb', 'cbd']], cholecystitis: ['gb_n', 'cholecystitis', ['gb', 'gbsize', 'cbd']], gbpolyp: ['gb_n', 'gbpolyp', ['gb', 'polyp']], cbdstone: ['gb_n', 'cbdstone', ['cbd']], liverabscess: ['liver_n', 'abscess_liver', ['liver']], livercyst: ['liver_n', 'livercyst', ['liver']], hemangioma: ['liver_n', 'hemangioma', ['liver']], hepatitis: ['liver_n', 'hepatitis', ['liver', 'gb']], pvt: ['liver_n', 'pvt', ['pv']], splenomegaly: ['spleen_n', 'splenomegaly', ['spleen']],
    pancreatitis: ['panc_n', 'pancreatitis', ['panc', 'pancsize']], chronpanc: ['panc_n', 'chronpanc', ['panc']], panchead: ['panc_n', 'panchead', ['panc', 'cbd']],
    stone: ['kid_n', 'kstone', ['kid']], 'stone-hydro': ['kid_n', 'hydro', ['kid', 'pelvis']], ckd: ['kid_n', 'ckd', ['kid', 'parench']], cystitis: ['bladder_n', 'cystitis', ['bladder']], trabec: ['bladder_n', 'trabec', ['bladder']], pvr: ['bladder_n', 'pvr', ['pvr']], bph: ['prostate_n', 'bph', ['prostate', 'pvr']], uvj: ['kid_n', 'uvj', ['pelvis', 'ureter']], renalcyst: ['kid_n', 'rcyst', ['kid']], aml: ['kid_n', 'aml', ['kid']], renalmass: ['kid_n', 'rmass', ['kid']], pyelo: ['kid_n', 'pyelo', ['kid']], bladderstone: ['bladder_n', 'bstone', ['bladder']], bladdertumor: ['bladder_n', 'btumor', ['bladder']],
    ovcyst: ['ovary_n', 'ovcyst', ['ovary', 'follicle']], fibroid: ['uterus_n', 'fibroid', ['uterus']], pcos: ['ovary_n', 'pcos', ['ovary', 'pcos']], endometrioma: ['ovary_n', 'endometrioma', ['ovary']], dermoid: ['ovary_n', 'dermoid', ['ovary']], hemcyst: ['ovary_n', 'hemcyst', ['ovary', 'follicle']], torsion: ['ovary_n', 'torsion', ['ovary']], ectopic: ['gs_n', 'ectopic', ['hcgzone']], adenomyosis: ['uterus_n', 'adenomyosis', ['uterus']], pmb: ['uterus_n', 'thickendo', ['endopm']], toa: ['ovary_n', 'toa', ['ovary']], iudmal: ['iud_n', 'iudmal', ['iud']],
    appy: ['appendix_n', 'appy', ['appendix']], 'groin-normal': ['groin_n', null, []], hernia: ['groin_n', 'hernia', []], lipoma: ['fat_n', 'lipoma', []], aaa: ['aorta_n', 'aaa', ['aorta', 'iliac']],
    'breast-normal': ['breast_n', null, ['birads']], fibrocystic: ['breast_n', 'fibroadenoma', ['birads']], 'breast-ca': ['breast_n', 'breastca', ['birads', 'node']], 'thyroid-normal': ['thyroid_n', null, ['thyroid', 'isthmus']], goiter: ['thyroid_n', 'goiter', ['thyroid', 'tirads']], breastabscess: ['breast_n', 'babscess', []], breastcyst: ['breast_n', 'bcyst', ['birads']], 'bcyst-multi': ['breast_n', 'bcystm', ['birads']], 'bcyst-comp': ['bcyst', 'bcystc', ['birads']], 'bcyst-complex': ['bcyst', 'bcystx', ['birads', 'node']], galactocele: ['breast_n', 'galacto', ['birads']],
    'dvt-neg': ['vein_n', null, []], 'dvt-pop': ['vein_n', 'dvt', []], 'svt-arm': ['vein_n', 'svt', []], varicose: ['vein_n', 'varicose', ['reflux']],
    achilles: ['tendon_n', 'tendon_thick', ['achilles']], plantar: ['tendon_n', 'plantar_thick', ['plantar']], knee: ['tendon_n', 'knee_eff', []], shoulder: ['tendon_n', 'biceps_tear', []], axilla: ['fat_n', 'cellulitis', []], sole: ['fat_n', 'myositis', []], 'abscess-st': ['fat_n', 'st_abscess', []], sebaceous: ['fat_n', 'sebaceous', []], ganglion: ['tendon_n', 'ganglion', []], baker: ['vein_n', 'baker', []],
    pericard: ['heart_n', 'pericard', ['pericard']], freefluid: ['morison_n', 'fast_pos', []], dengue: ['gb_n', 'dengue', ['gb']], pleural: ['pleura_n', 'pleural', []],
    intuss: ['appendix_n', 'intuss', []], hps: ['pylorus_n', 'hps', ['pylorus']], mesadenitis: ['appendix_n', 'mesadenitis', ['mesnode', 'appendix']],
    'scrotum-normal': ['testis_n', null, ['testis']], hydrocele: ['testis_n', 'hydrocele', ['testis']], varicocele: ['testis_n', 'varicocele', ['varico', 'testis']], epididymo: ['testis_n', 'epididymo', ['testis']], testtorsion: ['testis_n', 'torsion_t', ['testis']], testmass: ['testis_n', 'testmass', ['testis']],
    'lymph-reactive': ['node_n', null, ['node']], 'lymph-tb': ['node_n', 'node_tb', ['node']], thyroiditis: ['thyroid_n', 'thyroiditis', ['thyroid']], thycyst: ['thyroid_n', 'thycyst', ['thyroid', 'tirads']], parotitis: ['salivary_n', 'parotitis', []]
  };

  // key ultrasound signs per abnormal scene (Khmer)
  const SIGNS = {
    fatty: ['ថ្លើមភ្លឺ (echogenic) ជាងសំបកតម្រងនោម', 'Grade 2–3៖ មើលជញ្ជាំង portal / diaphragm មិនច្បាស់'],
    cirrhosis: ['គែមថ្លើមរដិបរដុប (nodular)', 'សាច់ថ្លើមគ្រើម មិនស្មើ', 'Caudate lobe ធំ · ទឹកក្នុងពោះ · លំពែងធំ'],
    hsm: ['ថ្លើម > 160 mm · លំពែង > 130 mm', 'បំពង់ទឹកប្រមាត់ក្នុងថ្លើមរីក (double-channel)'],
    ttube: ['បន្ទាត់ភ្លឺពីរស្របគ្នាក្នុង CBD', 'ពិនិត្យទឹកកកជុំវិញ tube'],
    hcc: ['ដុំមិនស្មើ ច្រើនតែមាន halo (target)', 'Doppler មានសរសៃឈាម · ពិនិត្យកំណកក្នុង portal vein'],
    klatskin: ['ដុំនៅ hilum', 'បំពង់ក្នុងថ្លើមរីកទាំងសងខាង ប៉ុន្តែ CBD មិនរីក'],
    mets: ['ដុំច្រើន ទំហំខុសៗគ្នា', 'លក្ខណៈ target / bull\'s-eye'],
    pkd: ['ដុំទឹកច្រើនក្នុងតម្រងនោមទាំងពីរ (± ថ្លើម)', 'តម្រងនោមធំ'],
    gallstone: ['ដុំភ្លឺ + ស្រមោលខ្មៅខាងក្រោយ (shadow)', 'រំកិលតាមទីតាំងអ្នកជំងឺ'],
    cholecystitis: ['ជញ្ជាំង > 3 mm មានស្រទាប់ (edema)', 'Murphy sonographic +', 'ទឹកជុំវិញ GB · គ្រួសជាប់ក'],
    gbpolyp: ['ដុំភ្លឺជាប់ជញ្ជាំង មិនរំកិល', 'គ្មានស្រមោល (ខុសពីគ្រួស)'],
    cbdstone: ['CBD > 6 mm', 'ដុំភ្លឺ + ស្រមោលក្នុង CBD'],
    abscess_liver: ['ដុំ hypoechoic ជញ្ជាំងក្រាស់ មិនស្មើ', 'មានកំទេច (debris) · គ្មាន flow ខាងក្នុង'],
    livercyst: ['ខ្មៅស្និទ (anechoic) ជញ្ជាំងស្តើង', 'Posterior enhancement'],
    hemangioma: ['ដុំភ្លឺ ស្មើ គែមច្បាស់', 'គ្មាន flow ខាងក្នុង'],
    hepatitis: ['ថ្លើមងងឹតជាងធម្មតា', 'ជញ្ជាំង portal ភ្លឺ (starry sky)', 'GB ជញ្ជាំងក្រាស់'],
    pvt: ['មានសារធាតុភ្លឺក្នុង portal vein', 'Doppler គ្មាន ឬមាន flow តិច'],
    splenomegaly: ['ប្រវែង > 130 mm', 'គែមក្រោមលើសពីតម្រងនោមឆ្វេង'],
    pancreatitis: ['លំពែងហើម ងងឹត (hypoechoic)', 'ទឹកជុំវិញលំពែង', 'ពិនិត្យគ្រួស GB (មូលហេតុ)'],
    chronpanc: ['ចំណុចភ្លឺ (calcification)', 'បំពង់លំពែង > 3 mm មិនស្មើ'],
    panchead: ['ដុំ hypoechoic នៅក្បាលលំពែង', 'Double-duct sign (CBD + បំពង់លំពែងរីក)'],
    kstone: ['ដុំភ្លឺ + ស្រមោល', 'Color Doppler: twinkling artifact'],
    hydro: ['ប្រហោងកណ្តាលខ្មៅ (pelvis / calyces រីក)', 'Pelvis AP > 10 mm'],
    ckd: ['តម្រងនោមតូច (< 90 mm)', 'សំបកភ្លឺ មិនបែងចែកសំបក/កណ្តាល'],
    cystitis: ['ជញ្ជាំងប្លោកនោមក្រាស់ (> 3 mm ពេលពេញ)', 'កំទេចក្នុងទឹកនោម'],
    trabec: ['ជញ្ជាំងក្រាស់ រលកៗ', '± diverticula'],
    pvr: ['ទឹកនោមសល់ > 50 mL', 'Volume = L × W × H × 0.52'],
    bph: ['ប្រូស្តាត > 25 mL', 'លយចូលប្លោកនោម (IPP)'],
    uvj: ['គ្រួសនៅ UVJ', 'Ureter + pelvis រីក · ureteric jet បាត់'],
    rcyst: ['ខ្មៅស្និទ ជញ្ជាំងស្តើង (Bosniak I)', 'Posterior enhancement'],
    aml: ['ដុំភ្លឺខ្លាំងដូចខ្លាញ់', 'គែមច្បាស់'],
    rmass: ['ដុំរឹង មិនស្មើ', 'មាន flow · ពិនិត្យ renal vein / IVC'],
    pyelo: ['តម្រងនោមហើម', 'តំបន់ងងឹត · perfusion ថយលើ Doppler'],
    bstone: ['ដុំភ្លឺ + ស្រមោល', 'រំកិលទៅផ្នែកទាប'],
    btumor: ['ដុំជាប់ជញ្ជាំង មិនរំកិល', 'មាន flow (ខុសពីឈាមកក)'],
    ovcyst: ['ខ្មៅស្និទ ជញ្ជាំងស្តើង គ្មាន septum', 'Posterior enhancement · O-RADS 2'],
    fibroid: ['ដុំមូល hypoechoic គែមច្បាស់', 'ស្រមោលជាឆ្នូត · កំណត់ទីតាំង (FIGO)'],
    pcos: ['Follicles ≥ 20 / អូវែ (2–9 mm) តម្រៀបជុំវិញ', 'ឬ volume ≥ 10 mL'],
    endometrioma: ['ដុំមានអេកូស្មើតិចៗ (ground-glass)', 'គ្មាន flow ខាងក្នុង'],
    dermoid: ['Rokitansky nodule ភ្លឺ + ស្រមោល', 'បន្ទាត់/ចំណុចភ្លឺ (សក់)'],
    hemcyst: ['អេកូដូចសំណាញ់ (lace / reticular)', 'ឈាមកករួមតូច · គ្មាន flow ខាងក្នុង'],
    torsion: ['អូវែធំ ហើម follicles នៅជុំវិញ', 'Doppler ថយ/បាត់ · whirlpool sign', 'Doppler ធម្មតាមិនបដិសេធ torsion'],
    ectopic: ['ស្បូនទទេ + β-hCG +', 'ដុំ/រង្វង់នៅ adnexa ដាច់ពីអូវែ (ring of fire)', 'ទឹកមានអេកូក្នុង Douglas = ឈាម'],
    adenomyosis: ['ស្បូនធំមូល ជញ្ជាំងមិនស្មើ', 'ដុំទឹកតូចៗ · ស្រមោលរាងកង្ហារ'],
    thickendo: ['ក្រោយអស់រដូវ endometrium > 4 mm + ហូរឈាម', 'ត្រូវយកសាច់ពិនិត្យ'],
    toa: ['ដុំស្មុគស្មាញ ជញ្ជាំងក្រាស់', 'ទឹកមានកំទេច · flow ជុំវិញ'],
    iudmal: ['ចុងលើ IUD ឆ្ងាយពី fundus', 'នៅ lower segment / cervix / ចូលសាច់ស្បូន'],
    failed: ['CRL ≥ 7 mm គ្មានចង្វាក់បេះដូង', 'ឬ MSD ≥ 25 mm គ្មានអំប្រ៊ីយ៉ុង'],
    miscarriage: ['ថង់មិនស្មើ ឬគ្មាន · មានកំទេច', 'ស្រទាប់ស្បូនក្រាស់មិនស្មើ'],
    molar: ['ដុំក្នុងស្បូនមានពពុះតូចៗច្រើន (snowstorm)', 'គ្មានទារក · β-hCG ខ្ពស់ខ្លាំង'],
    previa: ['សុកគ្របមាត់ស្បូនខាងក្នុង', 'ឬគែមសុក < 20 mm ពី os = low-lying'],
    oligo: ['AFI < 5 cm (ឬ DVP < 2 cm)', 'ពិនិត្យតម្រងនោម/ប្លោកនោមទារក'],
    twins: ['DCDA: lambda sign · MCDA: T sign', 'កំណត់ chorionicity នៅត្រីមាសទី 1'],
    iufd: ['គ្មានចង្វាក់បេះដូង · គ្មានចលនា', 'Spalding sign (ឆ្អឹងក្បាលជាន់គ្នា)'],
    rpoc: ['ដុំភ្លឺក្នុងប្រហោងស្បូន', 'មាន flow លើ Doppler = សង្ស័យខ្លាំង'],
    endometritis: ['ស្បូនធំជាងថ្ងៃ · ទឹកក្នុងប្រហោង', 'ខ្យល់ (ចំណុចភ្លឺ + dirty shadow)'],
    cs_hematoma: ['ដុំទឹក/ឈាមរវាង lower segment និងប្លោកនោម', 'ឬក្រោម fascia នៅស្នាមវះ'],
    hematometra: ['ប្រហោងស្បូនពេញទឹកមានអេកូតិចៗ', 'គ្មានដុំមាន flow'],
    appy: ['បំពង់ចុងបិទ ≥ 6 mm មិនសង្កត់បាន', 'Target sign · ring-of-fire', 'ខ្លាញ់ជុំវិញភ្លឺ ± appendicolith'],
    hernia: ['ពោះវៀន/ខ្លាញ់ចុះតាមប្រឡាយពេល Valsalva', 'ពិនិត្យសង្កត់ចូលវិញបានឬទេ'],
    lipoma: ['ដុំមូលពងក្រពើ អេកូដូចខ្លាញ់', 'សង្កត់បាន គ្មាន flow'],
    aaa: ['អង្កត់ផ្ចិត ≥ 30 mm (outer-to-outer)', '± កំណកជាប់ជញ្ជាំង'],
    dvt: ['សរសៃវ៉ែនសង្កត់មិនបាត់', 'មានកំណកក្នុង · គ្មាន flow'],
    svt: ['សរសៃវ៉ែនរាក់សង្កត់មិនបាត់', 'ពិនិត្យថាមិនរាលចូលសរសៃជ្រៅ'],
    varicose: ['សរសៃរីក រួញ', 'Reflux > 0.5 s ពេល Valsalva'],
    fibroadenoma: ['ពងក្រពើ parallel គែមច្បាស់ (BI-RADS 3)', 'Cysts: ខ្មៅ + enhancement'],
    breastca: ['គែមមិនស្មើ/ជាបន្លា', 'Taller-than-wide · ស្រមោល', 'កូនកណ្តុរក្លៀកមិនធម្មតា'],
    goiter: ['ក្រពេញធំ មានដុំច្រើន', 'វាយតម្លៃ TI-RADS ដុំនីមួយៗ'],
    babscess: ['ដុំទឹកជញ្ជាំងក្រាស់ មានកំទេច', 'flow ជុំវិញ'],
    bcyst: ['ខ្មៅស្និទ គែមច្បាស់', 'Posterior enhancement (BI-RADS 2)'],
    bcystm: ['ដុំទឹកខ្មៅច្រើន ទាំងសងខាង', 'ទាំងអស់ធម្មតា → BI-RADS 2'],
    bcystc: ['អេកូតូចៗខាងក្នុង / កម្រិតទឹក–កាកសំណល់', 'គ្មានផ្នែករឹង គ្មានចរន្ត → BI-RADS 3'],
    bcystx: ['ជញ្ជាំង/ជញ្ជាំងខណ្ឌក្រាស់ ឬដុំរឹងលើជញ្ជាំង', 'មានចរន្តក្នុងផ្នែករឹង → BI-RADS 4 ធ្វើ biopsy'],
    galacto: ['ដុំទឹកមានកម្រិតខ្លាញ់–ទឹក', 'ពេលបំបៅ / ក្រោយផ្តាច់ដោះ (BI-RADS 2)'],
    node_tb: ['មូល បាត់ hilum', 'Necrosis ខាងក្នុង · ជាប់គ្នា (matted)'],
    thyroiditis: ['ក្រពេញងងឹត មិនស្មើ', 'Hashimoto: septa · Graves: flow ច្រើន (inferno)'],
    thycyst: ['ដុំទឹក ឬ spongiform', 'Comet-tail = colloid (TR1)'],
    parotitis: ['ក្រពេញធំ ងងឹត', 'flow ច្រើន · ពិនិត្យគ្រួសក្នុងបំពង់'],
    hydrocele: ['ទឹកខ្មៅព័ទ្ធជុំវិញពងស្វាស', 'ពងស្វាសធម្មតា'],
    varicocele: ['សរសៃ > 3 mm', 'Reflux ពេល Valsalva'],
    epididymo: ['Epididymis ហើម', 'Flow ច្រើនខ្លាំង (hyperemia)'],
    torsion_t: ['គ្មាន flow ក្នុងពងស្វាស ធៀបខាងម្ខាង', 'Whirlpool sign លើ cord · វះកាត់បន្ទាន់'],
    testmass: ['ដុំរឹងក្នុងពងស្វាស', 'មាន flow · សង្ស័យមហារីក'],
    pericard: ['ទឹកខ្មៅព័ទ្ធបេះដូង', 'វាស់ពេល diastole · ពិនិត្យ tamponade'],
    fast_pos: ['ឆ្នូតខ្មៅនៅ Morison pouch', 'ពិនិត្យ LUQ, Pelvis, Pericardium'],
    dengue: ['ជញ្ជាំង GB ហើមជាស្រទាប់ (honeycomb)', 'ទឹកក្នុងពោះ · ទឹកស្រោមសួត (ច្រើនតែស្តាំ)'],
    pleural: ['ទឹកខ្មៅលើ diaphragm', 'សួតរួមតូចអណ្តែត'],
    intuss: ['Target / doughnut sign (> 25 mm)', 'Pseudokidney ពេលកាត់បណ្តោយ'],
    hps: ['សាច់ដុំ ≥ 3 mm', 'ប្រវែង ≥ 15 mm · អាហារមិនឆ្លង'],
    mesadenitis: ['កូនកណ្តុរ short axis ≥ 8 mm (≥ 3 គ្រាប់)', 'ខ្នែងពោះវៀនធម្មតា'],
    tendon_thick: ['សរសៃពួរក្រាស់រាងស្ពិន', 'ធៀបខាងម្ខាង'],
    plantar_thick: ['Fascia > 4 mm ងងឹត', '± calcification'],
    knee_eff: ['ទឹកក្នុង suprapatellar recess', 'Synovium ក្រាស់ + flow'],
    biceps_tear: ['ចន្លោះដាច់ពេញទឹក', 'ចុងសរសៃពួររួញ'],
    cellulitis: ['ខ្លាញ់ក្រាស់ ភ្លឺ', 'ឆ្នូតទឹក (cobblestone) · គ្មានដុំខ្ទុះ'],
    myositis: ['សាច់ដុំងងឹត បាត់សរសៃ', '± liquefaction (ចាប់ផ្តើមខ្ទុះ)'],
    st_abscess: ['ដុំទឹកជញ្ជាំងមិនស្មើ', 'កំទេចរំកិលពេលសង្កត់ · flow ជុំវិញ'],
    sebaceous: ['ដុំក្នុងស្បែក រាងស្រទាប់ (onion ring)', 'មាន punctum ដល់ស្បែក'],
    ganglion: ['ដុំទឹកខ្មៅ គែមច្បាស់', 'ច្រើនតែមានកភ្ជាប់សន្លាក់'],
    baker: ['ដុំទឹករវាង gastrocnemius និង semimembranosus', 'ពិនិត្យ DVT ផង']
  };

  // normal values by key: [label, value]
  const NV = {
    liver: ['Liver right lobe (MCL)', '≤ 150–155 mm'], pv: ['Portal vein', '≤ 13 mm'], cbd: ['CBD', '≤ 6 mm (+1 mm/10 y > 60 y)'], cbdpost: ['CBD post-cholecystectomy', '≤ 10 mm'],
    gb: ['Gallbladder wall', '≤ 3 mm'], gbsize: ['Gallbladder size', '≤ 100 × 40 mm'], polyp: ['GB polyp', '< 6 mm benign; ≥ 10 mm → surgery'],
    panc: ['Pancreatic duct', '≤ 3 mm'], pancsize: ['Pancreas head / body / tail', '≤ 30 / 25 / 25 mm'], spleen: ['Spleen length', '≤ 120 mm (> 130 enlarged)'],
    kid: ['Kidney length', '100–120 mm'], parench: ['Renal parenchyma', '15–20 mm'], pelvis: ['Renal pelvis AP', '< 10 mm'], ureter: ['Ureter', 'not visible (< 3 mm)'],
    bladder: ['Bladder wall (distended)', '≤ 3 mm'], pvr: ['Post-void residual', '< 50 mL'], prostate: ['Prostate volume', '≤ 20–25 mL'],
    aorta: ['Abdominal aorta', '< 30 mm'], iliac: ['Common iliac artery', '< 15 mm'],
    uterus: ['Uterus (reproductive)', '70–90 × 30–50 × 40–60 mm'], endo: ['Endometrium (premenopausal)', '4–14 mm (cycle-dependent)'], endopm: ['Endometrium postmenopausal', '≤ 4–5 mm'],
    ovary: ['Ovary volume', '≤ 10 mL (≤ 6 mL postmenopausal)'], follicle: ['Dominant follicle', '18–25 mm before ovulation'], pcos: ['PCOM (transvaginal)', '≥ 20 follicles / ovary or ≥ 10 mL'],
    iud: ['IUD tip to fundal serosa', '≤ 20 mm'],
    msd: ['MSD with no embryo', '≥ 25 mm = failed'], crl: ['CRL for dating', '7–84 mm (≈ 6+3–14 weeks)'], nt: ['Nuchal translucency', '< 3.5 mm (11–13+6 weeks)'],
    fhr: ['Fetal heart rate', '110–160 bpm'], failed: ['Failed pregnancy (SRU)', 'CRL ≥ 7 mm no FHR · MSD ≥ 25 mm no embryo'],
    afi: ['AFI', '5–24 cm (DVP 2–8 cm)'], previa: ['Placental edge to os', '≥ 20 mm (after 16 weeks)'], discord: ['Twin EFW discordance', '< 20–25 %'],
    ppu: ['Postpartum uterus length', 'day 1 ≈ 150–200 mm → normal by 6–8 weeks'], ppendo: ['Postpartum endometrium', 'thin stripe; fluid/clot small; no vascular mass'],
    evac: ['Post-evacuation endometrium', '< 10–15 mm, no vascular mass'], hcgzone: ['β-hCG discriminatory zone', 'IUP usually seen ≥ 1500–3500 mIU/mL (TVUS)'],
    appendix: ['Appendix', '< 6 mm, compressible'], thyroid: ['Thyroid total volume', 'F ≤ 18 mL · M ≤ 25 mL'], isthmus: ['Isthmus AP', '≤ 3–5 mm'],
    tirads: ['TI-RADS FNA', 'TR3 ≥ 25 mm · TR4 ≥ 15 mm · TR5 ≥ 10 mm'], birads: ['BI-RADS', '2 benign · 3 follow-up · 4–5 biopsy'], node: ['Lymph node short axis', '< 10 mm, oval, fatty hilum'],
    reflux: ['Venous reflux', 'superficial > 0.5 s · deep > 1 s'], achilles: ['Achilles AP thickness', '≤ 6 mm'], plantar: ['Plantar fascia', '≤ 4 mm'],
    pericard: ['Pericardial effusion', '< 10 small · 10–20 moderate · > 20 mm large'], pylorus: ['Pylorus (infant)', 'muscle < 3 mm · length < 15 mm'], mesnode: ['Mesenteric node short axis', '< 8 mm'],
    testis: ['Testis (adult)', '40–50 × 20–30 × 25–30 mm · 15–25 mL'], varico: ['Pampiniform veins', '< 3 mm, no reflux']
  };

  function frame(sc) {
    if (!S[sc]) return '';
    const [b, l] = S[sc](); const id = 'ilc' + (uid++);
    
    return `<svg viewBox="0 0 300 230" class="us" role="img"><defs><clipPath id="${id}"><path d="M126 -2 A40 40 0 0 1 174 -2 L312 176 A265 265 0 0 1 -12 176Z"/></clipPath></defs>
<rect width="300" height="230" fill="#000"/><g clip-path="url(#${id})"><rect width="300" height="230" fill="#161616"/><g filter="url(#ilSpk)"><rect width="300" height="230" fill="rgb(58,58,58)"/>${b}</g>
<line x1="150" y1="-36" x2="150" y2="240" stroke="url(#ilSw)" stroke-width="18" opacity=".18"><animateTransform attributeName="transform" type="rotate" values="-38 150 -36;38 150 -36;-38 150 -36" dur="5s" repeatCount="indefinite"/></line></g>${l}</svg>`;
  }
  const DEFS = `<svg width="0" height="0" style="position:absolute"><defs>
<filter id="ilSpk" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="n"/><feColorMatrix in="n" type="matrix" values=".33 .33 .33 0 0  .33 .33 .33 0 0  .33 .33 .33 0 0  0 0 0 0 1" result="m"/><feComposite in="SourceGraphic" in2="m" operator="arithmetic" k1="1.5" k2=".35" k3="0" k4="0" result="b"/><feGaussianBlur in="b" stdDeviation=".45"/></filter>
<linearGradient id="ilShd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".95"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></linearGradient>
<linearGradient id="ilEnh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="ilDirty" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bbb" stop-opacity=".5"/><stop offset="1" stop-color="#888" stop-opacity="0"/></linearGradient>
<linearGradient id="ilSw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
</defs></svg>`;

  let MODE = (() => { try { return localStorage.getItem('sono_ilmode') || 'real'; } catch (e) { return 'real'; } })();
  const T = k => (typeof tr === 'function' ? tr(k) : k);
  const lang = () => (typeof LANG !== 'undefined' ? LANG : 'km');
  function media(sc, big) {
    const im = (typeof IMG !== 'undefined') && IMG[sc];
    if (MODE === 'real' && im) return `<div class="ilbox"><img src="${im.f}" alt="" loading="lazy"></div><div class="ilcred">${T('credit')}: <a href="${im.u}" target="_blank" rel="noopener">${im.a}</a> · ${im.l}</div>`;
    return `<div class="ilbox">${frame(sc)}</div><div class="ilcred">${MODE === 'real' ? T('noReal') : T('schemNote')}</div>`;
  }
  function signsFor(a) {
    const L = lang();
    if (L === 'km') return SIGNS[a];
    const x = (typeof SIGNS_I18N !== 'undefined') && SIGNS_I18N[a];
    return x ? x[L === 'en' ? 0 : 1] : SIGNS[a];
  }
  function figs(n, a) {
    let h = `<figure><figcaption class="ok">${T('normal')}</figcaption>${media(n)}</figure>`;
    if (a) h += `<figure><figcaption class="bad">${T('abnormal')}</figcaption>${media(a)}</figure>`;
    return h;
  }
  function panel(tid) {
    const m = M[tid]; if (!m) return '';
    const [n, a, keys] = m;
    let h = `<details class="card ilcard" open><summary><b>${T('ilTitle')}</b> <span class="muted">· ${T('ilTap')}</span></summary>`;
    h += `<div class="ilmode"><button class="${MODE === 'real' ? 'on' : ''}" onclick="IL.setMode('real')">${T('real')}</button><button class="${MODE === 'diagram' ? 'on' : ''}" onclick="IL.setMode('diagram')">${T('schematic')}</button></div>`;
    h += `<div class="ilgrid${a ? '' : ' one'}" onclick="IL.zoom('${tid}')">${figs(n, a)}</div>`;
    const sg = a && signsFor(a);
    if (sg) h += `<div class="ilsigns"><b>${T('signs')}</b><ul>${sg.map(x => `<li>${x}</li>`).join('')}</ul></div>`;
    const rows = (keys || []).filter(k => NV[k]);
    if (rows.length) h += `<div class="ilsigns"><b>${T('sizes')}</b><table class="n">${rows.map(k => `<tr><td>${lang() === 'fr' && typeof NV_FR !== 'undefined' && NV_FR[k] ? NV_FR[k] : lang() === 'km' && typeof NV_KM !== 'undefined' && NV_KM[k] ? NV_KM[k] : NV[k][0]}</td><td><b>${NV[k][1]}</b></td></tr>`).join('')}</table></div>`;
    return h + '</details>';
  }
  function setMode(md) { MODE = md; try { localStorage.setItem('sono_ilmode', md); } catch (e) { } const el = document.querySelector('.ilcard'); if (el && typeof cur !== 'undefined' && cur) { el.outerHTML = panel(cur.id); } }
  function zoom(tid) {
    const m = M[tid]; if (!m) return;
    let d = document.getElementById('dlgCmp');
    if (!d) { d = document.createElement('dialog'); d.id = 'dlgCmp'; document.body.appendChild(d); d.addEventListener('click', () => d.close()); }
    const title = (typeof cur !== 'undefined' && cur && typeof tname === 'function') ? tname(cur) : '';
    d.innerHTML = `<div class="bar" style="justify-content:space-between;margin-bottom:8px"><b>${title}</b><button>✕</button></div><div class="ilgrid big${m[1] ? '' : ' one'}">${figs(m[0], m[1])}</div>`;
    d.showModal();
  }
  return { panel, frame, setMode, zoom, DEFS, scenes: S, map: M };
})();
