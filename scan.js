/* EyeXplain : lecture des documents (ordonnance, carte de tiers payant), entièrement sur le téléphone.
   La photo est lue localement par Tesseract (moteur de reconnaissance de texte) puis oubliée :
   rien n'est envoyé, rien n'est enregistré à part les valeurs reconnues que l'utilisateur vérifie. */

{
const { render, esc, fmtDay, dayDate, findReseau, MUTUELLES, norm, TODAY, SOUPLES, LENTILLES } = window.EYEX;
// Les fichiers de l'outil de lecture sont à la racine du site, à côté de index.html.
const OCR_BASE = new URL('./', location.href).href;
let tessLoading = null;

function loadTesseract() {
  if (window.Tesseract) return Promise.resolve();
  if (!tessLoading) {
    tessLoading = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = OCR_BASE + 'tesseract.min.js';
      s.onload = resolve;
      s.onerror = () => { tessLoading = null; reject(new Error('Outil de lecture indisponible')); };
      document.head.appendChild(s);
    });
  }
  return tessLoading;
}

// Réduit et passe l'image en niveaux de gris : lecture plus rapide et plus fiable.
async function prepareImage(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    const k = Math.min(1, 2200 / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
    const ctx = c.getContext('2d');
    ctx.filter = 'grayscale(1) contrast(1.35)';
    ctx.drawImage(img, 0, 0, c.width, c.height);
    return c;
  } finally { URL.revokeObjectURL(url); }
}

async function readText(file, onProgress) {
  await loadTesseract();
  const canvas = await prepareImage(file);
  const worker = await window.Tesseract.createWorker('fra', 1, {
    workerPath: OCR_BASE + 'worker.min.js', corePath: OCR_BASE, langPath: OCR_BASE, gzip: true,
    logger: (m) => { if (m.status === 'recognizing text' && onProgress) onProgress(m.progress); }
  });
  try { const { data } = await worker.recognize(canvas); return data.text || ''; }
  finally { await worker.terminate(); canvas.width = canvas.height = 0; }
}

/* ---------- Analyse du texte ---------- */
const MOIS = { janvier: 1, fevrier: 2, mars: 3, avril: 4, mai: 5, juin: 6, juillet: 7, aout: 8, septembre: 9, octobre: 10, novembre: 11, decembre: 12 };
const plain = (t) => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const iso = (y, m, d) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

// Date la plus récente plausible (pas dans le futur, moins de 10 ans).
function findDate(text) {
  const t = plain(text), found = [];
  for (const r of t.matchAll(/\b(\d{1,2})\s*[\/.\-]\s*(\d{1,2})\s*[\/.\-]\s*(\d{4}|\d{2})\b/g)) {
    let y = +r[3]; if (y < 100) y += 2000; found.push([y, +r[2], +r[1]]);
  }
  for (const r of t.matchAll(/\b(\d{1,2})(?:er)?\s+(janvier|fevrier|mars|avril|mai|juin|juillet|aout|septembre|octobre|novembre|decembre)\s+(\d{4})\b/g)) found.push([+r[3], MOIS[r[2]], +r[1]]);
  const min = new Date(TODAY.getFullYear() - 10, TODAY.getMonth(), TODAY.getDate());
  const ok = found.map(([y, m, d]) => ({ y, m, d, x: new Date(y, m - 1, d) }))
    .filter((o) => o.x.getMonth() === o.m - 1 && o.x.getDate() === o.d && o.x <= TODAY && o.x >= min)
    .sort((a, b) => b.x - a.x);
  return ok.length ? iso(ok[0].y, ok[0].m, ok[0].d) : '';
}

const NUM = /[+\-]?\s?\d{1,2}[.,]\d{2}/g;
const cleanNums = (t) => t.replace(/[−–—]/g, '-');
const fmtNum = (s) => { const v = parseFloat(s.replace(/\s/g, '').replace(',', '.')); return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(2).replace('.', ','); };

function eyeLine(lines, re) {
  const l = lines.find((x) => re.test(plain(x)));
  if (!l) return '';
  const nums = (cleanNums(l).match(NUM) || []).map(fmtNum);
  const axe = (l.match(/(\d{1,3})\s*°/) || [])[1];
  if (!nums.length) return '';
  return (nums.length >= 2 && axe ? `${nums[0]} (${nums[1]})` : nums.join(' ')) + (axe ? ` axe ${axe}°` : '');
}

function parseOrdonnance(text) {
  const t = plain(text), lines = String(text).split(/\n+/);
  const out = { date: findDate(text), od: eyeLine(lines, /\b(od|o\.d|oeil droit|œil droit)\b/), og: eyeLine(lines, /\b(og|o\.g|oeil gauche|œil gauche)\b/) };
  const add = (cleanNums(t).match(/add(?:ition)?\.?\s*[:=]?\s*(\+?\s?\d[.,]\d{2})/) || [])[1];
  if (add) out.add = fmtNum(add);
  if (add || /progressi|multifocal|degressi/.test(t)) out.type = 'prog';
  else if (/(vl|vision de loin|loin).{0,30}(vp|vision de pres|pres)|deux paires|2 paires/.test(t)) out.type = 'vlvp';
  else if (/vision de pres|lecture|\bvp\b/.test(t) && !/vision de loin|\bvl\b/.test(t)) out.type = 'vp';
  else if (/vision de loin|\bvl\b/.test(t)) out.type = 'vl';
  return out;
}

// Quelques lentilles très courantes (le Contaguide servira de référence complète plus tard).
const LENS_PRODUCTS = [
  [/1[\s-]?day|one[\s-]?day|oneday|daily|dailies|journali|myday|precision ?1|total ?1\b|clariti 1/, 'journ'],
  [/oasys(?!.*1)|2[\s-]?week|bimensuel|15 jours|deux semaines|2 semaines|biweekly/, 'bimens'],
  [/hebdo|7 jours|weekly/, 'hebdo'],
  [/bimestriel|2 mois|deux mois/, 'bimestr'],
  [/trimestriel|3 mois|trois mois/, 'trim'],
  [/mensuel|monthly|30 jours|biofinity|air ?optix|proclear|purevision|total ?30|soflens/, 'mens'],
  [/rigide|lrpg|perm[eé]able au gaz|orthok/, 'rigides']
];
function parseLentilles(text) {
  const t = plain(text);
  const hit = LENS_PRODUCTS.find(([re]) => re.test(t));
  return { date: findDate(text), type: hit ? hit[1] : '', secu: /keratocone|anisometropie|aphakie|myopie forte|\bLPP\b/i.test(t) };
}

const NETWORK_WORDS = [[/kalixia|kalivia/, 'Kalixia'], [/sante ?clair/, 'Santéclair'], [/carte ?blanche/, 'Carte Blanche'], [/itelis/, 'Itelis'], [/seveane/, 'Sévéane'], [/actil/, 'Actil']];
function parseCarte(text) {
  const t = plain(text), tn = norm(text), words = new Set(t.split(/[^a-z0-9]+/));
  const net = NETWORK_WORDS.find(([re]) => re.test(t));
  let best = null;
  for (const m of MUTUELLES) {
    for (const k of [m[0], ...(m[2] || [])]) {
      const nk = norm(k);
      const ok = nk.length >= 5 ? tn.includes(nk) : words.has(nk);
      if (ok && (!best || nk.length > best.len)) best = { m, len: nk.length };
    }
  }
  return { reseau: net ? net[1] : '', mutuelle: best ? best.m[0] : '' };
}

/* ---------- Interface ---------- */
function scanUI(kind) {
  const sc = window.EYEX.S().scan && window.EYEX.S().scan.kind === kind ? window.EYEX.S().scan : null;
  let status = '';
  if (sc && sc.status === 'busy') status = `<div class="note n-soft" id="scanstat" role="status">Lecture en cours sur votre téléphone… <strong>${sc.pct || 0} %</strong></div>`;
  else if (sc && sc.status === 'done') status = `<div class="note ${sc.items.length ? 'n-ok' : 'n-beige'}" role="status">${sc.items.length ? `<strong>Voici ce que nous avons lu. Vérifiez et corrigez si besoin :</strong><br>${sc.items.map(esc).join('<br>')}` : 'Nous n’avons pas réussi à lire ce document. Essayez une photo bien à plat, nette et éclairée, ou saisissez les informations ci-dessous.'}</div>`;
  else if (sc && sc.status === 'error') status = `<div class="note n-beige" role="status">${esc(sc.msg)}</div>`;
  return status;
}
function scanButton(kind, label) {
  const busy = window.EYEX.S().scan && window.EYEX.S().scan.status === 'busy';
  return `<label class="scanbox scanbtn${busy ? ' busy' : ''}"><input type="file" accept="image/*" data-scan="${kind}" ${busy ? 'disabled' : ''} hidden><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><circle cx="12" cy="12" r="3"/></svg><span>${label}</span></label>
  ${scanUI(kind)}<p class="mute small">Prenez une photo ou choisissez-en une. Elle est lue directement sur votre téléphone, puis oubliée : elle n’est ni envoyée ni conservée. La première fois, l’outil de lecture se télécharge (quelques Mo).</p>`;
}

const TYPE_LABEL = { vl: 'vision de loin', vp: 'vision de près', prog: 'verres progressifs', vlvp: 'deux paires (loin et près)' };
function applyScan(kind, text) {
  const items = [];
  if (kind === 'ordo') {
    const r = parseOrdonnance(text);
    if (r.date) { window.EYEX.S().sim.ordo = r.date; items.push(`Date de l’ordonnance : ${fmtDay(dayDate(r.date))}`); }
    if (r.type) { window.EYEX.S().sim.type = r.type; items.push(`Type de verres : ${TYPE_LABEL[r.type]}`); }
    if (r.od) items.push(`Œil droit : ${r.od}`);
    if (r.og) items.push(`Œil gauche : ${r.og}`);
    if (r.add) items.push(`Addition : ${r.add}`);
  } else if (kind === 'carte') {
    const r = parseCarte(text);
    if (r.mutuelle) { window.EYEX.S().sim.mutuelle = r.mutuelle; items.push(`Mutuelle : ${r.mutuelle}`); }
    const viaName = !r.reseau && r.mutuelle ? findReseau(r.mutuelle) : null;
    const res = r.reseau || (viaName && !Array.isArray(viaName[1]) ? viaName[1] : '');
    if (res) { window.EYEX.S().sim.reseau = res; items.push(`Réseau de soins : ${res}${r.reseau ? ' (lu sur la carte)' : ' (réseau habituel de cette mutuelle)'}`); }
  } else if (kind === 'len') {
    const r = parseLentilles(text);
    if (r.date) { window.EYEX.S().len.ordo = r.date; items.push(`Date de l’ordonnance : ${fmtDay(dayDate(r.date))}`); }
    if (r.type) { window.EYEX.S().len.type = r.type; if (SOUPLES.includes(r.type)) window.EYEX.S().len.souples = true; items.push(`Type de lentilles : ${LENTILLES[r.type][0]}`); }
    if (r.secu) { window.EYEX.S().len.secu = true; items.push('Mention d’un cas particulier : la Sécurité sociale peut participer'); }
  }
  return items;
}

async function runScan(input) {
  const kind = input.dataset.scan, file = input.files && input.files[0];
  input.value = '';
  if (!file) return;
  window.EYEX.S().scan = { kind, status: 'busy', pct: 0, items: [] }; render();
  try {
    const text = await readText(file, (p) => {
      const pct = Math.round(p * 100); if (window.EYEX.S().scan) window.EYEX.S().scan.pct = pct;
      const el = document.getElementById('scanstat'); if (el) el.querySelector('strong').textContent = pct + ' %';
    });
    window.EYEX.S().scan = { kind, status: 'done', items: applyScan(kind, text) };
  } catch (e) {
    window.EYEX.S().scan = { kind, status: 'error', items: [], msg: 'La lecture n’a pas pu se faire sur cet appareil. Saisissez les informations ci-dessous, ou réessayez depuis l’application installée sur votre téléphone.' };
  }
  render();
}

window.scanButton = scanButton;
document.addEventListener('change', (e) => { if (e.target.dataset && e.target.dataset.scan) runScan(e.target); });
render();
}
