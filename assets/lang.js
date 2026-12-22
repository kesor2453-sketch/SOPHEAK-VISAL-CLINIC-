// Shared language helper for the clinic tools (same key as SonoReport, so the choice carries over).
const LANGS = { km: 'ខ្មែរ', en: 'EN', fr: 'FR' };
let LANG = (() => { try { return localStorage.getItem('sono_lang') || 'km'; } catch (e) { return 'km'; } })();
if (!LANGS[LANG]) LANG = 'km';
// pick text: L({km,en,fr}) or a plain string
const L = o => (o == null ? '' : typeof o === 'string' ? o : (o[LANG] ?? o.en ?? o.km ?? ''));
function langSelect(onChange) {
  const s = document.createElement('select');
  s.className = 'langSel'; s.setAttribute('aria-label', 'Language');
  for (const k in LANGS) s.add(new Option(LANGS[k], k));
  s.value = LANG;
  s.onchange = () => { LANG = s.value; try { localStorage.setItem('sono_lang', LANG); } catch (e) {} document.documentElement.lang = LANG; onChange && onChange(); };
  document.documentElement.lang = LANG;
  return s;
}
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const $ = (q, r = document) => r.querySelector(q);
const $$ = (q, r = document) => [...r.querySelectorAll(q)];
const CLINIC = () => { try { return JSON.parse(localStorage.getItem('sono_settings') || '{}'); } catch (e) { return {}; } };
function fmtDate(d) { if (!d || isNaN(d)) return '—'; const p = n => String(n).padStart(2, '0'); return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()}`; }
