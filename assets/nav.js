// Shortcut bar shared by every clinic page: 🏠 + the 4 tools. Standalone (no other script needed).
(function () {
  const ITEMS = [
    ['clinic', '🏠', { km: 'ទំព័រដើម', en: 'Home', fr: 'Accueil' }],
    ['echo', '🩻', { km: 'អេកូ', en: 'Ultrasound', fr: 'Écho' }, '../echo/#cat=all'],
    ['xray', '🦴', { km: 'X-ray', en: 'X-ray', fr: 'Radio' }, '../echo/#cat=xray'],
    ['wound', '🩹', { km: 'លាងរបួស', en: 'Wound', fr: 'Pansement' }],
    ['edd', '🤰', { km: 'ថ្ងៃគ្រប់ខែ', en: 'Due date', fr: 'Terme' }],
    ['tx', '💊', { km: 'ព្យាបាល', en: 'Treatment', fr: 'Traitement' }]
  ];
  const css = `
  header.hasnav{flex-wrap:wrap}
  nav.qnav{order:99;flex-basis:100%;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:2px -2px -2px;padding:2px}
  nav.qnav::-webkit-scrollbar{display:none}
  nav.qnav a{flex:1 0 auto;display:flex;align-items:center;justify-content:center;gap:5px;text-decoration:none;color:var(--ink);border:1px solid var(--line);background:var(--bg);border-radius:999px;padding:5px 11px;font-size:13px;font-weight:600;white-space:nowrap}
  nav.qnav a.on{background:var(--accent);border-color:var(--accent);color:#fff}
  nav.qnav a span{font-size:15px;line-height:1}
  @media(max-width:560px){nav.qnav{display:grid;grid-template-columns:repeat(6,1fr);gap:4px}nav.qnav a{flex-direction:column;gap:1px;padding:4px 2px;border-radius:10px;font-size:11px;min-width:0}nav.qnav a span{font-size:17px}}
  @media print{nav.qnav{display:none!important}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const here = (location.pathname.match(/\/(clinic|echo|wound|edd|tx)\//) || [])[1] || 'clinic';
  const lang = () => { try { const l = localStorage.getItem('sono_lang'); return ['km', 'en', 'fr'].includes(l) ? l : 'km'; } catch (e) { return 'km'; } };
  let nav;
  function setHdr() { const h = document.querySelector('header'); if (h) document.documentElement.style.setProperty('--hdr', h.offsetHeight + 'px'); }
  function render() {
    const L = (typeof LANG !== 'undefined' && LANG) || lang();
    const cur = here === 'echo' && /cat=xray/.test(location.hash) ? 'xray' : here;
    nav.innerHTML = ITEMS.map(([k, ic, t, href]) => `<a href="${href || '../' + k + '/'}" class="${k === cur ? 'on' : ''}"${k === cur ? ' aria-current="page"' : ''}><span>${ic}</span>${t[L] || t.en}</a>`).join('');
    setHdr();
  }
  function init() {
    const h = document.querySelector('header'); if (!h) return;
    h.querySelectorAll('a.home, a[title="Home"]').forEach(a => a.remove());
    nav = document.createElement('nav'); nav.className = 'qnav'; nav.setAttribute('aria-label', 'Shortcuts');
    h.classList.add('hasnav'); h.appendChild(nav); render();
    addEventListener('resize', setHdr); addEventListener('hashchange', render);
    // re-label when the language changes (any select on the page that changes language)
    document.addEventListener('change', e => { if (e.target && e.target.tagName === 'SELECT' && /lang/i.test(e.target.id + ' ' + e.target.className)) setTimeout(render, 0); });
  }
  window.renderNav = () => nav && render();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
