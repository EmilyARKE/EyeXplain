{
const APP = 'EyeXplain';
const KEY = 'tysens-v2';
const TODAY = new Date();
const I = window.INFOS, QUIZ = window.QUIZ;
const RESEAUX = ['Kalixia', 'Santéclair', 'Carte Blanche', 'Itelis', 'Sévéane', 'Actil', 'Aucun', 'Je ne sais pas'];
// Mutuelle → réseau de soins habituel. Sources (déc. 2026) : liste officielle des partenaires Santéclair, sites des mutuelles
// (Macif, Matmut, Mutuelle Générale, AÉSIO, Groupama, Malakoff Humanis…). Le réseau peut varier selon le contrat :
// un tableau de deux réseaux = « selon le contrat ». Format : [nom, réseau(x), autres noms].
const MUTUELLES = [
  // Santéclair
  ['Allianz', 'Santéclair'], ['MAAF', 'Santéclair'], ['MMA', 'Santéclair'], ['GMF', 'Santéclair'], ['Uneo', 'Santéclair'],
  ['MGEFI', 'Santéclair'], ['MGP', 'Santéclair', ['Mutuelle Générale de la Police']], ['Interiale', 'Santéclair'], ['MGAS', 'Santéclair'], ['MGC', 'Santéclair'],
  ['La Banque Postale', 'Santéclair', ['Banque Postale Assurance Santé']], ['BPCE Mutuelle', 'Santéclair'], ['Mutuelle du groupe BNP Paribas', 'Santéclair', ['BNP Paribas']],
  ['SG Santé', 'Santéclair'], ['Areas Assurances', 'Santéclair', ['Areas']], ['MAPA', 'Santéclair'], ['SMABTP', 'Santéclair'], ['Lamie Mutuelle', 'Santéclair', ['Lamie']],
  ['Mutuelle Air France', 'Santéclair', ['MNPAF']], ['Mutuelle Entrain', 'Santéclair', ['Entrain']], ['Mutuelles du Soleil', 'Santéclair'], ['Mutuelle des Pays de Vilaine', 'Santéclair'],
  ['Mutuelle de la Boulangerie', 'Santéclair'], ['Klesia', 'Santéclair', ['PlanSanté Klesia']], ['PlanSanté', 'Santéclair'], ['APGIS', 'Santéclair'], ['Carcept Prev', 'Santéclair', ['Carcept']],
  ['CGRM', 'Santéclair'], ['Cocoon', 'Santéclair'], ['Complévie', 'Santéclair'], ['CPMS', 'Santéclair'], ['Gerep', 'Santéclair'], ['Gestinéo', 'Santéclair'], ['Génération', 'Santéclair'],
  ['Helium', 'Santéclair'], ['Mercer', 'Santéclair'], ['Verspieren', 'Santéclair'], ['WTW', 'Santéclair', ['Willis Towers Watson']], ['Aon', 'Santéclair'], ['Diot', 'Santéclair'],
  ['Meilleurtaux Santé', 'Santéclair', ['Meilleurtaux']], ['Nymphéa Santé', 'Santéclair'], ['Praga', 'Santéclair'], ['SAFIAG', 'Santéclair'], ['Simax', 'Santéclair'], ['SMI', 'Santéclair'],
  ['SPVIE', 'Santéclair'], ['Uniced', 'Santéclair'], ['Vivinter', 'Santéclair'], ['Yonivers', 'Santéclair'], ['Baloo', 'Santéclair'], ['BCAC', 'Santéclair'], ['MSPP', 'Santéclair'],
  ['Crédit Mutuel', ['Santéclair', 'un autre réseau selon votre région']], ['Crédit Mutuel de Bretagne', 'Santéclair', ['Suravenir']], ['Crédit Mutuel du Sud-Ouest', 'Santéclair'], ['Crédit Mutuel Massif Central', 'Santéclair'], ['Novélia', 'Santéclair'],
  // Itelis
  ['AXA', 'Itelis'], ['Matmut', 'Itelis', ['Mutuelle Ociane', 'Ociane']], ['La Mutuelle Générale', 'Itelis', ['Mutuelle Générale']], ['AG2R La Mondiale', ['Itelis', 'un autre réseau'], ['AG2R']],
  // Kalixia
  ['Harmonie Mutuelle', 'Kalixia', ['Harmonie']], ['MGEN', 'Kalixia'], ['Groupe VYV', 'Kalixia', ['VYV']], ['Acheel', 'Kalixia'],
  ['Malakoff Humanis', ['Kalixia', 'Santéclair'], ['Malakoff', 'Humanis']], ['AÉSIO', ['Kalixia', 'Carte Blanche'], ['Aesio']],
  // Sévéane
  ['Groupama', 'Sévéane'], ['Gan', 'Sévéane'], ['PRO BTP', 'Sévéane', ['ProBTP']],
  // Carte Blanche
  ['Macif', 'Carte Blanche', ['Apivia Macif']], ['Apivia', 'Carte Blanche'], ['Swiss Life', 'Carte Blanche', ['SwissLife']], ['Generali', 'Carte Blanche'],
  ['Crédit Agricole', 'Carte Blanche'], ['Pacifica', 'Carte Blanche'], ['Abeille Assurances', 'Carte Blanche', ['Abeille', 'Aviva']], ['Mutualia', 'Carte Blanche'],
  ['MNH', 'Carte Blanche'], ['France Mutuelle', 'Carte Blanche'], ['Cegema', 'Carte Blanche'], ['Sogecap', 'Carte Blanche'], ['Thélem Assurances', 'Carte Blanche', ['Thelem']],
  ['Henner', ['Carte Blanche', 'Santéclair']],
  // Autres réseaux
  ['Alptis', 'Actil']
];
const TYPES = { vl: 'Vision de loin (VL)', vp: 'Vision de près (VP)', prog: 'Progressifs', vlvp: 'VL + VP (2 paires)' };
const PATHOS = ['Diabète', 'Hypertension', 'Cholestérol', 'Glaucome', 'Cataracte', 'Dépression sévère traitée', 'Pathologie de la rétine (décollement, DMLA…)'];
const NIVEAUX = { base: 'Couverture de base', moyenne: 'Couverture moyenne', renforcee: 'Couverture renforcée' };
const FORFAIT_NIVEAU = { uni: { base: 150, moyenne: 250, renforcee: 400 }, prog: { base: 250, moyenne: 400, renforcee: 600 } };
// Prix PAR VERRE. Unifocaux : moyennes terrain données par Emily. Progressifs : 280 / 480 / 750 € la paire, validés par Emily.
const VERRE = { uni: { non: [75, 95, 110], oui: [95, 130, 190] }, prog: { non: [140, 240, 375], oui: [140, 240, 375] } };
const MONTURES = [[80, 'Moins de 100 €'], [150, '100 à 200 €'], [250, 'Plus de 200 €']];
// Prix annuels moyens pour les deux yeux, validés par Emily (déc. 2026).
const SOUPLES = ['journ', 'hebdo', 'bimens', 'mens', 'bimestr', 'trim'];
const LENTILLES = {
  journ: ['Souples journalières', 'Une paire neuve chaque jour, jetée au retrait : elle ne se remet jamais. Aucun produit d\'entretien.', 450, 'Journalières'],
  hebdo: ['Souples hebdomadaires', 'À changer chaque semaine. Nettoyage chaque soir avec un multifonction classique, dans un étui propre. La durée se compte à partir de l\'ouverture, même si vous ne les portez pas tous les jours.', 320, 'Hebdomadaires'],
  bimens: ['Souples bimensuelles', 'À changer toutes les deux semaines. Nettoyage chaque soir avec un multifonction classique, dans un étui propre. La durée se compte à partir de l\'ouverture, même si vous ne les portez pas tous les jours.', 280, 'Bimensuelles'],
  mens: ['Souples mensuelles', 'À changer tous les mois. Nettoyage chaque soir avec un multifonction classique, dans un étui propre. La durée se compte à partir de l\'ouverture, même si vous ne les portez pas tous les jours.', 240, 'Mensuelles'],
  bimestr: ['Souples bimestrielles', 'À changer tous les deux mois. Nettoyage chaque soir avec un multifonction classique, dans un étui propre. La durée se compte à partir de l\'ouverture, même si vous ne les portez pas tous les jours.', 220, 'Bimestrielles'],
  trim: ['Souples trimestrielles', 'À changer tous les trois mois. Nettoyage chaque soir avec un multifonction classique, dans un étui propre. La durée se compte à partir de l\'ouverture, même si vous ne les portez pas tous les jours.', 200, 'Trimestrielles'],
  rigides: ['Rigides', 'Renouvelées chaque année. Déprotéinisant et multifonction spécial lentilles rigides indispensables.', 300],
  autre: ['Lentilles techniques', 'Votre cas demande un suivi particulier : voyez les détails avec votre ophtalmologue.', 0]
};
const OU_TROUVER = {
  'Santéclair': 'Connectez-vous à votre espace MySantéclair, avec les identifiants remis par votre complémentaire santé.',
  'Sévéane': 'Dans votre espace client Groupama : rubrique « Santé & Prévoyance », puis « Localiser un professionnel de santé Sévéane ».',
  'Carte Blanche': 'Dans votre espace assuré, page « Carte Blanche », avec votre numéro d\u2019adhérent.',
  'Kalixia': 'Dans l\u2019espace adhérent de votre complémentaire santé, rubrique « Réseau de soins » ou « Trouver un professionnel de santé ».',
  'Actil': 'Dans l\u2019espace adhérent de votre complémentaire santé, rubrique « Réseau de soins » ou « Actil » : géolocalisez les opticiens partenaires.',
  'Itelis': 'Dans l\u2019espace de votre complémentaire santé partenaire, avec votre numéro d\u2019adhérent : filtrez par métier et par code postal.'
};
const EQUIP = { lunettes: 'Lunettes', lentilles: 'Lentilles', audition: 'Appareils auditifs' };

const fresh = () => ({
  view: 'home', stack: [], tab: 'lunettes', err: '',
  sim: { age: '', ordo: '', type: 'prog', mutuelle: '', reseau: 'Je ne sais pas', info: false, mode: 'connu', forfait: '', niveau: 'moyenne', premiere: false, derniere: '', pathos: [], aucune: false, verres: null, aminci: false, monture: 150, done: false },
  len: { type: 'mens', souples: true, age: '', ordo: '', secu: false, forfait: '100', regles: true, rappel: true },
  aud: { oreilles: 2, prix: 1400, jeune: false, forfait: '600' },
  famille: [], edit: null, rdvFor: null, quiz: { i: 0, pick: null, score: 0, cat: '' },
  a11y: { grand: false, contraste: false }, ville: '', geo: '', welcomed: false, wipeAsk: false, scan: null
});
let S = fresh();
try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && typeof s === 'object') { const f = fresh(); S = Object.assign(f, s, { sim: Object.assign(f.sim, s.sim), len: Object.assign(f.len, s.len), aud: Object.assign(f.aud, s.aud), a11y: Object.assign(f.a11y, s.a11y), quiz: f.quiz, edit: null, rdvFor: null, scan: null }); } } catch (e) {}
if (!S.welcomed) { S.view = 'welcome'; S.stack = []; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const eur = (v) => (v <= 0 ? '0 €' : Math.round(v).toLocaleString('fr-FR') + ' €');
const monthDate = (s) => {
  const t = String(s || '').trim(); let y, m;
  let r = t.match(/^(\d{4})-(\d{1,2})(?:-\d{1,2})?$/); if (r) { y = +r[1]; m = +r[2]; }
  else if ((r = t.match(/^(?:\d{1,2}[\/.\-])?(\d{1,2})[\/.\-](\d{4})$/))) { m = +r[1]; y = +r[2]; }
  else return null;
  return m >= 1 && m <= 12 && y > 1900 ? new Date(y, m - 1, 1) : null;
};
// Date complète (jour compris) : AAAA-MM-JJ ou JJ/MM/AAAA. Une ancienne saisie mois/année reste acceptée (1er du mois).
const dayDate = (v) => {
  const t = String(v || '').trim(); let y, m, d, r;
  if ((r = t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/))) { y = +r[1]; m = +r[2]; d = +r[3]; }
  else if ((r = t.match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4})$/))) { d = +r[1]; m = +r[2]; y = +r[3]; }
  else { const md = monthDate(t); return md; }
  const x = new Date(y, m - 1, d);
  return y > 1900 && x.getMonth() === m - 1 && x.getDate() === d ? x : null;
};
const hasDay = (v) => /^(\d{4}-\d{1,2}-\d{1,2}|\d{1,2}[\/.\-]\d{1,2}[\/.\-]\d{4})$/.test(String(v || '').trim()) && !!dayDate(v);
const addYearsDay = (d, n) => { const x = new Date(d.getFullYear() + n, d.getMonth(), d.getDate()); if (x.getDate() !== d.getDate()) x.setDate(0); return x; };
const addMonthsDay = (d, n) => { const x = new Date(d.getFullYear(), d.getMonth() + n, d.getDate()); if (x.getDate() !== d.getDate()) x.setDate(0); return x; };
// Pathologie + ordonnance de moins de 6 mois : lunettes possibles, mais l'opticien ne peut pas modifier la prescription.
const ordoRecente = () => { const o = hasDay(S.sim.ordo) ? dayDate(S.sim.ordo) : null; return !!o && o <= TODAY && TODAY < addMonthsDay(o, 6); };
const PATHO_RECENT = { title: 'Vous pouvez faire vos lunettes avec cette ordonnance', text: 'Vous avez vu l\'ophtalmologue il y a moins de 6 mois : votre opticien peut réaliser vos lunettes avec son ordonnance. En revanche, avec ce que vous avez coché, il ne pourra pas modifier la correction. Si votre vue a changé, retournez voir l\'ophtalmologue.' };
const PATHO_NOTE = 'Si vous avez vu l\'ophtalmologue il y a moins de 6 mois, vous pouvez faire vos lunettes avec son ordonnance, mais l\'opticien ne pourra pas modifier la correction.';
const fmtDay = (d) => (d ? (d.getDate() === 1 ? '1er ' + d.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }) : d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })) : 'date inconnue');
const addYears = (d, n) => new Date(d.getFullYear() + n, d.getMonth(), 1);
const addMonths = (d, n) => new Date(d.getFullYear(), d.getMonth() + n, 1);
const fmt = (d) => (d ? d.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }) : 'date inconnue');
const pr = (b) => `aria-pressed="${b ? 'true' : 'false'}"`;
const norm = (t) => String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
// Renvoie [nom, réseau(x)] ou null. Exact (nom ou autre nom) d'abord ; sinon début de nom. Si plusieurs mutuelles
// correspondent avec des réseaux différents, renvoie null pour ne pas deviner.
const findReseau = (name) => {
  const n = norm(name); if (n.length < 2) return null;
  const keys = (m) => [m[0], ...(m[2] || [])].map(norm);
  const exact = MUTUELLES.find((m) => keys(m).includes(n)); if (exact) return exact;
  if (n.length < 3) return null;
  const c = MUTUELLES.filter((m) => keys(m).some((k) => k.startsWith(n) || (k.length >= 3 && n.startsWith(k))));
  if (!c.length) return null;
  const nets = new Set(c.map((m) => [].concat(m[1]).join('|')));
  return nets.size === 1 ? c[0] : null;
};
const validite = (age) => (age < 16 ? 1 : age <= 42 ? 5 : 3);
// Ordonnance de lentilles : 1 an avant 16 ans, 3 ans à partir de 16 ans (sauf mention contraire de l'ophtalmologue).
const validiteLen = (age) => (age < 16 ? 1 : 3);
const ICON_BACK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';

const go = (v) => { S.stack.push(S.view); S.view = v; S.err = ''; };
const back = () => { S.view = S.stack.pop() || 'home'; S.err = ''; };
const reset = (v) => { S.stack = []; S.view = v; S.err = ''; };

const head = (title, crumb) => `<div class="top"><button class="icon" data-act="back" aria-label="Retour">${ICON_BACK}</button><span class="mute">${crumb || ''}</span></div>${title ? `<h1>${title}</h1>` : ''}`;
const prog = (n) => `<div class="top"><button class="icon" data-act="back" aria-label="Retour">${ICON_BACK}</button><div class="progress"><div class="bar"><i style="width:${n / 3 * 100}%"></i></div><span class="mute">${n}/3</span></div></div>`;
const scanbox = (txt, sub) => `<div class="scanbox"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><path d="M8 12h8"/></svg><span>${txt}</span></div><p class="mute small">${sub}</p>`;
const scanBtn = (k, l) => (typeof window.scanButton === 'function' ? window.scanButton(k, l) : '');
const link = (view, text) => `<button class="linkrow" data-go="${view}"><span>${text}</span><span aria-hidden="true">›</span></button>`;

/* ---------- Rappels calculés ---------- */
function rappels() {
  const out = [];
  for (const p of S.famille) {
    const age = Number(p.age), d = monthDate(p.derniere), o = dayDate(p.ordo);
    if (p.equip === 'lunettes' || p.equip === 'lentilles') {
      if (o) {
        const exp = addYearsDay(o, p.equip === 'lentilles' ? validiteLen(age) : validite(age));
        if (TODAY >= exp) out.push({ p, todo: true, title: `${p.prenom} : ordonnance expirée`, text: `Elle a expiré le ${fmtDay(exp)}. Prenez rendez-vous chez l'ophtalmologue.`, rdv: true });
        else if (TODAY >= addMonths(exp, -3)) out.push({ p, todo: true, title: `${p.prenom} : rendez-vous chez l'ophtalmologue`, text: `L'ordonnance expire le ${fmtDay(exp)}.${age < 16 ? ' Avant 16 ans, elle n\'est valable qu\'un an.' : ''} Les délais peuvent être longs : prenez rendez-vous dès maintenant.`, rdv: true });
      }
    }
    if (p.equip === 'lunettes' && d) {
      const next = addYears(d, age < 16 ? 1 : 2);
      if (TODAY >= next) out.push({ p, todo: true, title: `${p.prenom} : renouvellement possible`, text: 'La mutuelle peut à nouveau prendre en charge une paire de lunettes.' });
      else if (age >= 16 && TODAY >= addYears(d, 1)) out.push({ p, todo: true, title: `${p.prenom} : un contrôle de vue pourrait faire gagner du temps`, text: `Les lunettes ont plus d'un an. Si la correction a changé d'au moins 0,50 dioptrie au total, une nouvelle paire est prise en charge sans attendre ${fmt(next)}.` });
      else out.push({ p, todo: false, title: `${p.prenom} : renouvellement de lunettes`, text: `Prise en charge possible en ${fmt(next)}.` });
    }
    if (p.equip === 'lentilles') {
      const c = monthDate(p.commande);
      if (c && TODAY >= addMonths(c, -1)) out.push({ p, todo: true, title: `${p.prenom} : commande de lentilles`, text: `La prochaine commande est prévue en ${fmt(c)}. Pensez au forfait lentilles annuel de la mutuelle.` });
      if (TODAY.getMonth() === 11) out.push({ p, todo: false, title: `${p.prenom} : forfait lentilles ${TODAY.getFullYear() + 1}`, text: 'Le forfait annuel repart à zéro en janvier : pensez à l\'utiliser.' });
    }
    if (p.equip === 'audition') out.push({ p, todo: false, title: `${p.prenom} : contrôle des appareils auditifs`, text: 'Tous les 3 mois chez l\'audioprothésiste : vérification, nettoyage et réglages. Prenez rendez-vous à l\'avance.', rdv: true });
    if (p.equip === 'audition' && d) {
      const next = addYears(d, 4);
      out.push({ p, todo: TODAY >= next, title: `${p.prenom} : appareils auditifs`, text: TODAY >= next ? 'Renouvellement pris en charge possible.' : `Renouvellement pris en charge possible en ${fmt(next)} (tous les 4 ans).` });
    }
  }
  return out;
}

/* ---------- Écrans ---------- */
// Styles des boutons de l'accueil, ajoutés par le script : ils s'affichent même si une ancienne page index.html est restée en mémoire.
if (!document.getElementById('tiles-css')) { const st = document.createElement('style'); st.id = 'tiles-css'; st.textContent = '.tiles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:4px 0 16px} .tile{-webkit-appearance:none;appearance:none;display:flex;flex-direction:column;align-items:flex-start;gap:12px;min-height:118px;padding:16px 14px;border:0;border-radius:20px;text-align:left;font:inherit;cursor:pointer;background:var(--tb);color:var(--ti)} .tile:active{transform:scale(.98)}.tile:focus-visible{outline:3px solid var(--ti);outline-offset:2px} .tile-ico{width:46px;height:46px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:var(--card);color:var(--ti)} .tile-txt{font-size:16px;font-weight:700;line-height:1.25} .t-teal{--tb:#DDF2EA;--ti:#0B5A45}.t-blue{--tb:#E3EEFA;--ti:#16508C}.t-purple{--tb:#ECEAFD;--ti:#463DA0}.t-pink{--tb:#FAE6EE;--ti:#86304C}.t-amber{--tb:#FBEBD2;--ti:#74450A}.t-coral{--tb:#FBE6DE;--ti:#8C3519} @supports (color: light-dark(#000,#fff)){.t-teal{--tb:light-dark(#DDF2EA,#123A2F);--ti:light-dark(#0B5A45,#8FE0C2)}.t-blue{--tb:light-dark(#E3EEFA,#132C47);--ti:light-dark(#16508C,#9CC5F0)}.t-purple{--tb:light-dark(#ECEAFD,#272350);--ti:light-dark(#463DA0,#C0BAF5)}.t-pink{--tb:light-dark(#FAE6EE,#3E1828);--ti:light-dark(#86304C,#F0A9C3)}.t-amber{--tb:light-dark(#FBEBD2,#3A2A12);--ti:light-dark(#74450A,#F2C77E)}.t-coral{--tb:light-dark(#FBE6DE,#3F1F13);--ti:light-dark(#8C3519,#F3AB8E)}} .linkbtn{background:none;border:0;padding:0;font:inherit;color:var(--acc);text-decoration:underline;cursor:pointer} .tile-wide{flex-direction:row;align-items:center;width:100%;min-height:0;margin:0 0 16px}.tile-sub{font-size:14px;font-weight:500;opacity:.9}.t-green{--tb:#E4F2D9;--ti:#2F5D0E}@supports (color: light-dark(#000,#fff)){.t-green{--tb:light-dark(#E4F2D9,#1E3311);--ti:light-dark(#2F5D0E,#B5DD8C)}} .a-contrast .tile{border:2px solid var(--ti)} '; document.head.appendChild(st); }
const SITE_URL = 'https://eyexplain.vercel.app/';
async function shareApp(btn, text) {
  const msg = text || 'Je te conseille EyeXplain : une appli gratuite qui explique tout sur les lunettes, les lentilles et les appareils auditifs (ordonnance, remboursements, reste à charge).';
  try {
    if (navigator.share) { await navigator.share({ title: 'EyeXplain', text: msg, url: SITE_URL }); return; }
    await navigator.clipboard.writeText(msg + ' ' + SITE_URL);
    const old = btn.textContent; btn.textContent = 'Lien copié : collez-le dans un message'; setTimeout(() => { btn.textContent = old; }, 2500);
  } catch (e) { /* partage annulé */ }
}
const ICO = {"ordo": "<path d=\"M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z\"/><path d=\"M14 3v5h5M9 13h6M9 17h4\"/>", "lun": "<circle cx=\"6.5\" cy=\"14\" r=\"3.5\"/><circle cx=\"17.5\" cy=\"14\" r=\"3.5\"/><path d=\"M10 14c1.3-1 2.7-1 4 0M3 14l1.5-6M21 14l-1.5-6\"/>", "len": "<path d=\"M12 3c3 4 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-7 6-11z\"/>", "aud": "<path d=\"M7 9a5 5 0 0 1 10 0c0 3-2 4-3 5.5S13 18 11 19a2.5 2.5 0 0 1-3.5-1.5\"/><path d=\"M10 9.5a2 2 0 0 1 4 0\"/>", "mag": "<path d=\"M4 10h16l-1.5-5h-13zM5 10v10h14V10M10 20v-5h4v5\"/>", "oeil": "<path d=\"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "urg": "<path d=\"M12 4 2.5 20h19z\"/><path d=\"M12 10v4M12 17v.5\"/>"};
const ico = (k) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg>`;
const tile = (go, k, color, label) => `<button class="tile t-${color}" data-go="${go}"><span class="tile-ico">${ico(k)}</span><span class="tile-txt">${label}</span></button>`;
function home() {
  const todo = rappels().filter((r) => r.todo);
  return `<div class="top"><div class="brand"><img src="logo.svg" alt="" width="32" height="32" style="border-radius:8px">${APP}</div><button class="icon" data-go="access" aria-label="Affichage et lisibilité" style="font-weight:700">Aa</button></div>
  <h1 style="margin:6px 0 4px">Bonjour, que voulez-vous faire ?</h1><p class="mute" style="margin:0 0 14px">Touchez un bouton, on vous guide pas à pas.</p>
  ${todo.length ? `<button class="card clickable" data-nav="rappels"><span class="tag warn">${todo.length} rappel${todo.length > 1 ? 's' : ''}</span><strong>${esc(todo[0].title)}</strong></button>` : ''}
  <div class="tiles">
    ${tile('lire', 'ordo', 'teal', 'Lire mon ordonnance')}
    ${tile(S.sim.done ? 'result' : 'sim1', 'lun', 'blue', 'Combien vont coûter mes lunettes ?')}
    ${tile('lentilles', 'len', 'purple', 'Mes lentilles')}
    ${tile('audition', 'aud', 'pink', 'Mes appareils auditifs')}
    ${tile('sante', 'mag', 'amber', 'Magasin ou ophtalmo ?')}
    ${tile('patho', 'oeil', 'green', 'Santé des yeux')}
  </div>
  <button class="tile tile-wide t-coral" data-go="urgences"><span class="tile-ico">${ico('urg')}</span><span><span class="tile-txt">Quand consulter ?</span><br><span class="tile-sub">Les signes qui doivent vous faire consulter</span></span></button>
  <button class="btn ghost" data-act="share">Partager EyeXplain avec un proche</button>`;
}
function lire() {
  return `${head('Lire mon ordonnance', 'Accueil')}<p class="mute">Quelle ordonnance voulez-vous comprendre ?</p>
  <div class="tiles">
    ${tile('vue', 'lun', 'blue', 'Lunettes')}
    ${tile('ordolen', 'len', 'purple', 'Lentilles')}
    ${tile('ordoaud', 'aud', 'pink', 'Appareils auditifs')}
  </div>`;
}

function sim1() {
  const s = S.sim;
  return `${prog(1)}<h1>Votre ordonnance</h1>
  <div class="card"><div class="grid2">
    <label class="f">Votre âge<input type="number" inputmode="numeric" min="0" max="120" data-k="sim.age" value="${esc(s.age)}" placeholder="Ex. : 34"></label>
    <label class="f">Date de l'ordonnance (jour, mois, année)<input type="date" data-k="sim.ordo" value="${esc(s.ordo)}" placeholder="JJ/MM/AAAA"></label>
  </div></div>
  <div class="card">${scanBtn('ordo', 'Scanner mon ordonnance de lunettes')}</div>
  <div class="card"><h2>Type de verres prescrits</h2><p class="mute">Indiqué sur votre ordonnance.</p>
    <div class="grid2">${Object.entries(TYPES).map(([k, v]) => `<button class="chip sq" data-set="sim.type" data-val="${k}" ${pr(s.type === k)}>${v}</button>`).join('')}</div></div>
  ${S.err ? `<div class="note n-warn" role="alert">${S.err}</div>` : ''}
  <div class="foot"><button class="btn" data-act="next1">Continuer</button></div>`;
}

function suggestHtml() {
  const m = findReseau(S.sim.mutuelle);
  const de = (t) => (/^[aeiouyéèêàâîôûAEIOUYÉÈ]/.test(t) ? 'd’' : 'de ');
  if (m && Array.isArray(m[1])) return `<div class="note n-beige">Selon votre contrat, le réseau ${de(m[0])}${esc(m[0])} peut être <strong>${m[1].map(esc).join('</strong> ou <strong>')}</strong>. Regardez le logo sur votre carte de tiers payant et choisissez-le ci-dessous.</div>`;
  if (m) return `<div class="note n-soft">Réseau habituel ${de(m[0])}${esc(m[0])} : <strong>${esc(m[1])}</strong>, sélectionné ci-dessous. Vérifiez sur votre carte de tiers payant : selon le contrat, le réseau peut être différent.</div>`;
  if (norm(S.sim.mutuelle).length >= 2) return '<div class="note n-beige">Nous ne connaissons pas encore le réseau de cette mutuelle, ou plusieurs mutuelles portent ce nom. Choisissez le réseau ci-dessous à l\'aide de votre carte de tiers payant.</div>';
  return '';
}

function sim2() {
  const s = S.sim;
  return `${prog(2)}<h1>Votre couverture santé</h1>
  <div class="card">${scanBtn('carte', 'Scanner ma carte de tiers payant')}
    <label class="f">Votre mutuelle<input type="text" id="mutuelle" data-k="sim.mutuelle" list="mutuelles" autocomplete="off" value="${esc(s.mutuelle)}" placeholder="Le nom inscrit sur votre carte de tiers payant"></label>
    <datalist id="mutuelles">${MUTUELLES.map(([k]) => `<option value="${esc(k)}"></option>`).join('')}</datalist><div id="suggest">${suggestHtml()}</div></div>
  <div class="card"><div class="row"><h2>Réseau de soins</h2><button class="icon info" data-toggle="sim.info" aria-label="Où trouver mon réseau de soins ?" aria-expanded="${s.info}">i</button></div>
    ${s.info ? '<div class="note n-soft">Sur votre carte de tiers payant, cherchez le nom ou le logo à côté de la ligne « Optique ».</div>' : ''}
    <div class="chips">${RESEAUX.map((r) => `<button class="chip" data-set="sim.reseau" data-val="${esc(r)}" ${pr(s.reseau === r)}>${r}</button>`).join('')}</div></div>
  <div class="card"><h2>Votre forfait optique</h2>
    <div class="seg" role="group" aria-label="Forfait"><button data-set="sim.mode" data-val="connu" ${pr(s.mode === 'connu')}>Je le connais</button><button data-set="sim.mode" data-val="niveau" ${pr(s.mode === 'niveau')}>Je ne sais pas</button></div>
    ${s.mode === 'connu' ? `<label class="f">Montant pour une paire de lunettes (€)<input type="number" inputmode="numeric" min="0" data-k="sim.forfait" value="${esc(s.forfait)}" placeholder="Ex. : 300"></label><p class="mute small">Dans le tableau de garanties de votre contrat, ligne « Optique » ou « Lunettes ».</p>`
    : `<div class="chips">${Object.entries(NIVEAUX).map(([k, v]) => `<button class="chip" data-set="sim.niveau" data-val="${k}" ${pr(s.niveau === k)}>${v}</button>`).join('')}</div><p class="mute small">Le résultat sera une estimation approximative.</p>`}</div>
  <div class="card"><h2>Vos dernières lunettes</h2><label class="check"><input type="checkbox" data-check="sim.premiere" ${s.premiere ? 'checked' : ''}> C'est ma première paire</label>
    ${s.premiere ? '' : `<label class="f">Date d'achat<input type="month" data-k="sim.derniere" value="${esc(s.derniere)}" placeholder="MM/AAAA"></label>`}</div>
  <div class="foot"><button class="btn" data-go="sim3">Continuer</button></div>`;
}

function santeBlock() {
  return `<div class="card" style="padding:6px 16px">${PATHOS.map((p) => `<label class="check"><input type="checkbox" data-patho="${esc(p)}" ${S.sim.pathos.includes(p) ? 'checked' : ''}> ${p}</label>`).join('')}<label class="check"><input type="checkbox" data-patho="__aucune" ${S.sim.aucune ? 'checked' : ''}> <strong>Rien de tout ça</strong></label></div>
  <div class="note n-red"><strong>Urgence :</strong> baisse brutale de la vue, douleur à l'œil ou éclairs lumineux ? Consultez un ophtalmologue ou les urgences sans attendre (15 ou 112).</div>
  <p class="mute small">Ceci est une orientation, pas un diagnostic. Vos réponses restent sur votre téléphone.</p>`;
}
const sim3 = () => `${prog(3)}<h1>Magasin ou ophtalmo ?</h1><p class="mute">Cochez ce qui vous concerne.</p>${santeBlock()}${link('urgences', 'Quand consulter ? Les signes à surveiller')}<div class="foot"><button class="btn" data-act="finish">Voir mon résultat</button></div>`;
const sante = () => { const any = S.sim.pathos.length; const none = !any && !S.sim.aucune; return `${head('Magasin ou ophtalmo ?')}<p class="mute">Cochez ce qui vous concerne. Nous vous indiquons où faire contrôler votre vue.</p>${santeBlock()}
  ${none ? '' : `<div class="status ${any ? (ordoRecente() ? 'n-soft' : 'n-warn') : 'n-ok'}" id="verdict"><div><b>${any ? (ordoRecente() ? PATHO_RECENT.title : 'Direction l\'ophtalmologue') : 'Un contrôle en magasin est possible'}</b><span>${any ? (ordoRecente() ? PATHO_RECENT.text : 'Avec ce que vous avez coché, l\'opticien vous renverrait de toute façon vers l\'ophtalmologue. ' + PATHO_NOTE) : 'Dès 16 ans et tant que votre ordonnance est valable, votre opticien peut recontrôler votre vue.'}</span></div></div>`}${link('urgences', 'Quand consulter ? Les signes à surveiller')}`; };

function compute() {
  const s = S.sim, age = Number(s.age), ordo = dayDate(s.ordo), val = validite(age);
  const expire = ordo ? addYearsDay(ordo, val) : null, ordoOk = expire ? TODAY < expire : false;
  const der = monthDate(s.derniere), per = age < 16 ? 1 : 2;
  let renouv;
  if (s.premiere || !der) renouv = { cls: 'n-ok', title: 'Votre mutuelle peut prendre en charge une paire', text: s.premiere ? 'C\'est votre première paire.' : 'Indiquez la date de vos dernières lunettes pour un résultat précis.' };
  else { const next = addYears(der, per);
    if (TODAY >= next) renouv = { cls: 'n-ok', title: 'Vous pouvez renouveler vos lunettes', text: `Vos dernières lunettes datent de plus de ${per === 1 ? '1 an' : '2 ans'}.` };
    else if (age >= 16 && TODAY >= addYears(der, 1)) renouv = { cls: 'n-soft', title: `Prochaine prise en charge : ${fmt(next)}`, text: 'Vos lunettes ont plus d\'un an : si votre correction a changé d\'au moins 0,50 dioptrie au total (en additionnant les deux yeux), vous pouvez renouveler dès maintenant. Exemple : addition +1,25 puis +1,50 aux deux yeux = 0,50 au total.' };
    else renouv = { cls: 'n-beige', title: `Prochaine prise en charge : ${fmt(next)}`, text: age < 6 ? 'Avant 6 ans, renouvellement possible dès 6 mois si la monture n\'est plus adaptée au visage (certaines mutuelles ne remboursent alors pas la monture).' : `Une paire est prise en charge tous les ${per === 1 ? 'ans' : '2 ans'}, sauf si la vue a changé.` }; }
  let orient;
  if (s.pathos.length && ordoRecente()) orient = Object.assign({ cls: 'n-soft' }, PATHO_RECENT);
  else if (s.pathos.length) orient = { cls: 'n-warn', title: 'Direction l\'ophtalmologue', text: 'Avec ce que vous avez coché, l\'opticien vous renverrait de toute façon vers l\'ophtalmologue. Autant prendre rendez-vous directement. ' + PATHO_NOTE };
  else if (age < 16) orient = { cls: 'n-warn', title: 'Direction l\'ophtalmologue ou l\'orthoptiste', text: 'Avant 16 ans, l\'ordonnance n\'est valable qu\'un an et le contrôle se fait en général chez l\'ophtalmologue ou l\'orthoptiste.' };
  else if (!ordoOk) orient = { cls: 'n-warn', title: 'Une nouvelle ordonnance est nécessaire', text: `Votre ordonnance a expiré le ${fmtDay(expire)} : prenez rendez-vous chez l'ophtalmologue.` };
  else orient = { cls: 'n-ok', title: 'Un contrôle de vue en magasin est possible', text: `Votre ordonnance est valable jusqu'au ${fmtDay(expire)} : votre opticien peut recontrôler votre vue et adapter vos verres.` };
  const kind = s.verres || (s.type === 'prog' ? 'prog' : 'uni');
  const known = s.mode === 'connu' && Number(s.forfait) > 0;
  const forfait = known ? Number(s.forfait) : FORFAIT_NIVEAU[kind][s.niveau];
  const rembM = Math.min(s.monture, 100, forfait), racM = s.monture - rembM;
  const gammes = VERRE[kind][s.aminci && kind === 'uni' ? 'oui' : 'non'].map((pv, i) => { const v = pv * 2; const racV = Math.max(0, v - Math.max(0, forfait - rembM)); return { nom: ['Entrée de gamme', 'Milieu de gamme', 'Haut de gamme'][i], pv, v, racV, racM, total: racV + racM, plus: i === 2 }; });
  return { age, renouv, orient, kind, forfait, known, gammes };
}

const EXPL = {
  uni: ['En unifocaux (vision de loin ou de près), la gamme change surtout la finesse du verre et la qualité des traitements.', ['Verre standard, aminci si besoin, durci et antireflet simple.', 'Verre plus fin et plus léger, antireflet de meilleure qualité.', 'Verre très fin, net jusqu\'au bord, antireflet premium et options.']],
  prog: ['En progressifs, la gamme change surtout la largeur des zones où vous voyez net, et la facilité d\'adaptation.', ['Zones nettes plus étroites, flou sur les côtés, adaptation de quelques semaines.', 'Zones nettes plus larges, passage plus doux entre loin et près.', 'Verres personnalisés selon vos mesures : champs très larges, adaptation rapide.']]
};

function result() {
  const R = compute(), s = S.sim;
  const typeTxt = { vl: 'Une paire de vision de loin', vp: 'Une paire de vision de près', prog: 'Une paire de verres progressifs', vlvp: 'Deux paires, une de loin et une de près' }[s.type];
  const reseau = s.reseau !== 'Aucun' && s.reseau !== 'Je ne sais pas' ? s.reseau : '';
  return `${head('', 'Votre résultat')}
  <div class="status ${R.renouv.cls}"><div><b>${R.renouv.title}</b><span>${R.renouv.text}</span></div></div>
  <div class="status ${R.orient.cls}"><div><b>${R.orient.title}</b><span>${R.orient.text}</span></div></div>
  <h1>Ce qu'il vous reste à payer</h1>
  <div class="card accent"><div class="row"><div><span class="tag acc">Le moins cher</span><h2 style="margin-top:6px">100 % Santé</h2></div><div style="text-align:right"><div class="big acc-t">0 €</div><span class="mute small">la paire</span></div></div>
    <p class="mute">${typeTxt}, comme sur votre ordonnance, avec une monture au choix parmi au moins 17 modèles.</p>
    <div class="note n-beige">Verres d'entrée de gamme : amincis au minimum selon votre correction, avec des traitements de base.</div></div>
  <div class="card"><h2>Panier libre${reseau ? `, chez un opticien ${esc(reseau)}` : ''}</h2>
    <p class="mute">Reste à charge verres et monture compris, avec un forfait de ${eur(R.forfait)}${R.known ? '' : ' (estimation)'}.</p>
    <div class="seg" role="group" aria-label="Type de verres"><button data-set="sim.verres" data-val="uni" ${pr(R.kind === 'uni')}>Unifocaux</button><button data-set="sim.verres" data-val="prog" ${pr(R.kind === 'prog')}>Progressifs</button></div>
    ${R.kind === 'uni' ? `<strong class="small">Verres amincis ?</strong><div class="grid2"><button class="chip sq" data-set="sim.aminci" data-val="" data-bool="1" ${pr(!s.aminci)}>Non</button><button class="chip sq" data-set="sim.aminci" data-val="1" data-bool="1" ${pr(s.aminci)}>Oui</button></div><p class="mute small">L'amincissement est surtout utile pour les fortes corrections ou les montures percées ou à fil nylon.</p>` : ''}
    <strong class="small">Prix de la monture que vous visez</strong>
    <div class="chips">${MONTURES.map(([v, l]) => `<button class="chip" data-set="sim.monture" data-val="${v}" data-num="1" ${pr(s.monture === v)}>${l}</button>`).join('')}</div>
    ${R.gammes.map((g) => `<div class="gamme"><div class="row"><strong>${g.nom}</strong><span class="mute small">Verres ≈ ${eur(g.pv)}${g.plus ? ' ou plus' : ''} par verre, soit ${eur(g.v)} la paire · monture ≈ ${eur(s.monture)}</span></div><div class="trio"><div><small>Reste verres</small><strong>${eur(g.racV)}</strong></div><div><small>Reste monture</small><strong>${eur(g.racM)}</strong></div><div class="tot"><small>Total à payer</small><strong>${eur(g.total)}</strong></div></div></div>`).join('')}
    ${s.type === 'vlvp' ? '<div class="note n-soft">Avec une ordonnance VL + VP, le calcul est pour une paire.</div>' : ''}
    <div class="note n-beige"><strong>Monture :</strong> sauf contrat particulier, la mutuelle la rembourse jusqu'à 100 € maximum, parfois moins.</div>
    <div class="note n-soft"><strong>Le montant exact ?</strong> Demandez un devis : l'opticien fait une demande de prise en charge à votre mutuelle.</div></div>
  <div class="card"><h2>Quelle différence entre les gammes ?</h2><p class="mute">${EXPL[R.kind][0]}</p>${EXPL[R.kind][1].map((t, i) => `<div class="li"><strong>${['Entrée', 'Milieu', 'Haut'][i]} de gamme</strong><span class="mute">${t}</span></div>`).join('')}</div>
  <div class="card"><h2>Et les marques de verres ?</h2><div class="li"><strong>Grands fabricants internationaux</strong><span class="mute">Les technologies les plus récentes, souvent les verres les plus chers.</span></div><div class="li"><strong>Marques propres des enseignes</strong><span class="mute">Souvent fabriquées par de grands verriers, bon rapport qualité-prix.</span></div><div class="li"><strong>Fabricants indépendants</strong><span class="mute">Parfois français, savoir-faire et prix intermédiaires.</span></div></div>
  <div class="card"><h2>Le panier mixte</h2><p class="mute">Monture 100 % Santé avec verres en panier libre, ou monture libre avec verres 100 % Santé : vous pouvez combiner.</p></div>
  ${R.age < 16 ? link('freination', 'Pour un enfant myope : les verres de freination') : ''}
  ${link('traitements', 'Durci, antireflet, lumière bleue : les traitements')}
  ${link('solaires', 'Teinte, polarisé, miroité : les options solaires')}
  <div class="note n-beige"><strong>Nota bene.</strong> Lunettes de soleil prises en charge seulement sur mention médicale. Verres photochromiques pris en charge comme des verres correcteurs, dans la limite du forfait. En 100 % Santé, rarement d'offre de seconde paire.</div>
  <div class="note n-beige">Prix moyens constatés en magasin, pour une correction courante : ils peuvent être bien plus élevés avec une forte correction et les options (photochromique, antireflet premium…). Chez un opticien du réseau, les remises annoncées peuvent aller jusqu'à 40 % sur les verres.</div>
  <div class="foot"><button class="btn" data-go="carte">Trouver un opticien du réseau</button><button class="btn ghost" data-act="addself">Ajouter à ma famille pour les rappels</button><button class="btn ghost" data-act="resetsim">Recommencer une simulation</button></div>`;
}

function lenValid() {
  const l = S.len, age = Number(l.age), o = hasDay(l.ordo) ? dayDate(l.ordo) : null;
  if (!(age > 0) || !o) return '<div class="note n-beige">Indiquez votre âge et la date complète de l’ordonnance pour connaître sa validité.</div>';
  const exp = addYearsDay(o, validiteLen(age));
  return TODAY < exp ? `<div class="note n-ok">Votre ordonnance de lentilles est valable jusqu’au <strong>${fmtDay(exp)}</strong>.</div>` : `<div class="note n-warn">Votre ordonnance de lentilles a expiré le <strong>${fmtDay(exp)}</strong> : une nouvelle prescription est nécessaire.</div>`;
}
function lentilles() {
  if (!LENTILLES[S.len.type]) S.len.type = 'mens';
  const l = S.len, info = LENTILLES[l.type], prix = info[2], forfait = Number(l.forfait) || 0;
  return `${head('Vos lentilles', 'Lentilles')}
  <div class="card">${scanBtn('len', 'Scanner mon ordonnance de lentilles')}</div>
  <div class="card"><h2>Votre ordonnance de lentilles</h2><p class="mute small">Elle n’a pas la même durée de validité qu’une ordonnance de lunettes.</p>
    <div class="grid2"><label class="f">Votre âge<input type="number" inputmode="numeric" min="1" max="120" data-k="len.age" value="${esc(l.age)}"></label>
    <label class="f">Date de l’ordonnance<input type="date" data-k="len.ordo" value="${esc(l.ordo)}" placeholder="JJ/MM/AAAA"></label></div>
    <div id="lenvalid">${lenValid()}</div>
    <p class="mute small">Avant 16 ans : valable 1 an. À partir de 16 ans : valable 3 ans (contre 5 ans pour des lunettes entre 16 et 42 ans), sauf mention contraire de l’ophtalmologue.</p></div>
  <div class="note n-ok"><strong>Les lentilles d’essai sont gratuites en magasin.</strong> Votre opticien vous les fait tester avant tout achat.</div>
  <div class="card"><h2>Type de lentilles prescrit</h2><p class="mute small">Indiqué sur votre ordonnance.</p>
    <button class="chip sq wide" data-toggle="len.souples" aria-expanded="${!!l.souples}" ${pr(SOUPLES.includes(l.type))}>Lentilles souples <span aria-hidden="true">${l.souples ? '▴' : '▾'}</span></button>
    ${l.souples ? `<div class="grid2 sub">${SOUPLES.map((k) => `<button class="chip sq" data-set="len.type" data-val="${k}" ${pr(l.type === k)}>${LENTILLES[k][3]}</button>`).join('')}</div>` : ''}
    <div class="grid2">${['rigides', 'autre'].map((k) => `<button class="chip sq" data-set="len.type" data-val="${k}" ${pr(l.type === k)}>${LENTILLES[k][0]}</button>`).join('')}</div>
    <div class="note n-soft"><strong>${info[0]}</strong><br>${info[1]}</div></div>
  <div class="card n-red-card"><div class="row"><h2>Les règles d'or</h2><button class="icon info red" data-toggle="len.regles" aria-label="Afficher les règles d'or" aria-expanded="${l.regles}">i</button></div>
    ${l.regles ? `<div class="li"><span><strong>Jamais d'eau :</strong> pas de douche, de piscine ni de plage avec vos lentilles.</span></div><div class="li"><span><strong>Ne dormez jamais avec</strong>, même pour une sieste.</span></div><div class="li"><span><strong>Lavez-vous toujours les mains</strong> avant et après la pose comme le retrait.</span></div><div class="note n-red">L'eau du robinet au contact des lentilles ou de l'œil sous lentille est très dangereuse : risque d'infection grave.</div>` : ''}</div>
  <div class="card"><h2>Les lentilles en bref</h2><div class="li"><strong>Rigides</strong><span class="mute">Renouvelées chaque année. Déprotéinisant et multifonction spécial rigides.</span></div><div class="li"><strong>Souples</strong><span class="mute">Journalières (jetées au retrait), ou à renouveler chaque semaine, toutes les deux semaines, chaque mois, tous les deux ou trois mois.</span></div><div class="li"><strong>Produits</strong><span class="mute">Le multifonction classique convient très bien. L'oxydant : sur conseil de votre opticien, pour des usages particuliers.</span></div><p class="mute small">D'autres lentilles plus techniques se voient avec l'ophtalmologue.</p></div>
  <div class="card"><h2>L'ophtalmo a-t-il indiqué un cas particulier (kératocône, forte myopie…) ?</h2>
    <div class="grid2"><button class="chip sq" data-set="len.secu" data-val="1" data-bool="1" ${pr(l.secu)}>Oui</button><button class="chip sq" data-set="len.secu" data-val="" data-bool="1" ${pr(!l.secu)}>Non</button></div>
    <div class="note ${l.secu ? 'n-ok' : 'n-beige'}">${l.secu ? 'Dans votre cas, la Sécurité sociale et votre mutuelle peuvent toutes les deux rembourser vos lentilles.' : 'La Sécurité sociale ne rembourse pas vos lentilles : seule votre mutuelle les prend en charge, avec son forfait.'}</div></div>
  ${prix ? `<div class="card accent"><h2>Votre estimation sur un an</h2>
    <label class="f">Forfait lentilles annuel de votre mutuelle (€)<input type="number" inputmode="numeric" min="0" data-k="len.forfait" value="${esc(l.forfait)}"></label>
    <div class="row"><span>Lentilles chez un opticien du réseau</span><strong>≈ ${eur(prix)}</strong></div>
    ${l.secu ? '<div class="row ok-t"><span>Sécurité sociale</span><strong>selon le devis</strong></div>' : ''}
    <div class="row ok-t"><span>Forfait mutuelle</span><strong>− ${eur(Math.min(forfait, prix))}</strong></div>
    <div class="row"><strong>Reste à charge${l.secu ? ' (au plus)' : ''}</strong><span class="big">${eur(prix - forfait)}</span></div>
    <p class="mute small">Le forfait lentilles est annuel : il se remet à zéro chaque année, pensez à l'utiliser. Prix moyens constatés.</p></div>` : ''}
  <label class="card check" style="padding:14px 16px"><input type="checkbox" data-check="len.rappel" ${l.rappel ? 'checked' : ''}> Me prévenir avant la fin de ma boîte (ajoutez un proche en lentilles dans Famille)</label>
  <div class="card"><h2>Bon à savoir</h2><p><strong>Vos lentilles n’ont pas toujours la même correction que vos lunettes.</strong></p><p class="mute small">Vos lunettes sont posées un peu devant vos yeux, alors que vos lentilles sont directement sur l’œil. C’est comme une loupe : son effet change quand on la rapproche ou qu’on l’éloigne. Ce petit écart suffit à modifier la correction, surtout quand elle est forte. Votre ordonnance de lunettes ne suffit donc pas toujours pour commander des lentilles : votre opticien ou votre ophtalmologue fera le bon calcul.</p></div>
  <div class="foot"><button class="btn" data-go="carte">Trouver un opticien du réseau</button></div>`;
}

const GAMMES_AUD = [
  [1300, 'Entrée de gamme', 'Bon confort dans le calme et en petit comité. Réduction du bruit simple, peu de réglages automatiques.', 2350],
  [1400, 'Milieu de gamme', 'Meilleure compréhension dans le bruit (restaurant, réunion, famille). L’appareil s’adapte tout seul à l’environnement.', 2550],
  [1550, 'Haut de gamme', 'Le son le plus naturel, même dans les situations les plus difficiles. Connexion au téléphone et à la télévision, réglages fins depuis une application.', 2850]
];
function audition() {
  if (!GAMMES_AUD.some((g) => g[0] === S.aud.prix)) S.aud.prix = 1400;
  const a = S.aud, n = a.oreilles, p = a.prix, f = Number(a.forfait) || 0;
  const secuU = a.jeune ? 840 : 240, plafond = a.jeune ? 1400 : 950;
  const secu = secuU * n, mut = Math.max(0, Math.min(f * n, p * n - secu)), reste = Math.max(0, p * n - secu - mut);
  return `${head('Vos appareils auditifs', 'Audition')}
  <div class="card"><h2>Votre situation</h2>
    <label class="check"><input type="checkbox" data-check="aud.jeune" ${a.jeune ? 'checked' : ''}> Moins de 20 ans, ou personne aveugle (cécité)</label>
    <p class="mute small">Dans ces deux cas, la Sécurité sociale rembourse beaucoup plus (840 € au lieu de 240 € par oreille). Un enfant a besoin de bien entendre pour apprendre à parler et suivre à l’école ; une personne aveugle s’appuie sur son audition pour se repérer et rester autonome.</p>
    <div class="grid2"><button class="chip sq" data-set="aud.oreilles" data-val="1" data-num="1" ${pr(n === 1)}>Une oreille</button><button class="chip sq" data-set="aud.oreilles" data-val="2" data-num="1" ${pr(n === 2)}>Deux oreilles</button></div>
    <label class="f">Forfait audition de votre mutuelle, par appareil (€)<input type="number" inputmode="numeric" min="0" data-k="aud.forfait" value="${esc(a.forfait)}"></label></div>
  <div class="card accent"><div class="row"><div><span class="tag acc">Le moins cher</span><h2 style="margin-top:6px">100 % Santé (classe 1)</h2></div><div class="big acc-t">0 €</div></div>
    <p class="mute">Prix plafonné à ${eur(plafond)} par oreille, entièrement pris en charge par la Sécu et la mutuelle. Des appareils performants au quotidien : conversation, télévision, téléphone.</p></div>
  <div class="card"><h2>Prix libre (classe 2) : choisissez une gamme</h2><p class="mute small">Prix moyens constatés par appareil. Demandez toujours un devis. Plus la gamme monte, plus l’appareil vous aide à comprendre dans les situations difficiles.</p>
    ${GAMMES_AUD.map(([v, t, d, cat]) => `<button class="gamme${p === v ? ' on' : ''}" data-set="aud.prix" data-val="${v}" data-num="1" ${pr(p === v)}><span class="row"><strong>${t}</strong><strong>≈ ${eur(v)}</strong></span><span class="mute small">${d}</span></button>`).join('')}
    <h2 style="margin-top:14px">Votre estimation (${n === 1 ? 'une oreille' : 'deux oreilles'})</h2>
    <div class="row"><span>Prix des appareils</span><strong>${eur(p * n)}</strong></div>
    <div class="row ok-t"><span>Sécurité sociale (${eur(secuU)} par oreille)</span><strong>− ${eur(secu)}</strong></div>
    <div class="row ok-t"><span>Mutuelle</span><strong>− ${eur(mut)}</strong></div>
    <div class="row"><strong>Reste à charge</strong><span class="big">${eur(reste)}</span></div>
    <p class="mute small">${a.jeune ? 'Avant 20 ans ou en cas de cécité, la base de remboursement est de 1 400 € par oreille, remboursée à 60 %.' : 'La Sécu rembourse 60 % d\'une base de 400 € par oreille, soit 240 €, quelle que soit la classe.'}</p></div>
  <div class="card"><h2>Les différentes formes</h2><div class="li"><strong>Contour d'oreille</strong><span class="mute">Derrière l'oreille, robuste et facile à manipuler.</span></div><div class="li"><strong>Contour à écouteur déporté</strong><span class="mute">Plus discret, le modèle le plus courant.</span></div><div class="li"><strong>Intra-auriculaire</strong><span class="mute">Sur mesure, presque invisible, plus délicat à manipuler.</span></div></div>
  <div class="card"><h2>Piles ou rechargeable ?</h2><div class="li"><strong>À piles</strong><span class="mute">Pas de chargeur, mais un budget piles d'environ 70 € par an.</span></div><div class="li"><strong>Rechargeable</strong><span class="mute">Sur son chargeur la nuit, plus de piles à manipuler.</span></div></div>
  <div class="card"><h2>Bien entretenir ses appareils</h2>${['Nettoyez-les chaque jour avec un chiffon doux et sec, jamais à l\'eau.', 'Retirez-les pour la douche, la piscine et le sèche-cheveux.', 'À piles : ouvrez le tiroir de la pile la nuit.', 'Rangez-les à l\'abri de la chaleur, de l\'humidité et des animaux.', 'Changez les filtres et embouts encrassés.', ].map((t) => `<div class="li">✓ ${t}</div>`).join('')}
    <div class="note n-ok"><strong>Tous les 3 mois : rendez-vous chez votre audioprothésiste.</strong> Il vérifie, nettoie et règle vos appareils. Pensez à prendre rendez-vous à l’avance.</div></div>
  <div class="note n-soft">Les appareils doivent être prescrits par un médecin. Le devis comprend toujours une offre 100 % Santé. Prise en charge tous les 4 ans par oreille.</div>
  <span class="tag">Prix moyens constatés</span>`;
}

function famille() {
  const rs = rappels();
  return `<h1>Ma famille</h1><p class="mute">Suivez les équipements et ordonnances de chacun, avec des rappels au bon moment.</p>
  ${S.famille.length ? S.famille.map((p) => { const r = rs.find((x) => x.p === p && x.todo); return `<button class="card clickable" data-edit="${esc(p.id)}"><div class="row"><strong>${esc(p.prenom)} · ${esc(p.age)} ans</strong><span class="mute small">Modifier</span></div><span class="mute">${EQUIP[p.equip]}</span>${r ? `<span class="tag warn">${esc(r.title.split(' : ')[1])}</span>` : '<span class="tag okk">Rien à faire pour l\'instant</span>'}</button>`; }).join('') : '<div class="card"><span class="mute">Aucun proche pour l\'instant.</span></div>'}
  <button class="btn dashed" data-act="newperson">+ Ajouter un proche</button>
  <div class="note n-soft">Ces informations restent uniquement sur ce téléphone.</div>`;
}

function person() {
  const p = S.edit;
  return `${head(p.id ? 'Modifier' : 'Ajouter un proche')}
  <div class="card">
    <label class="f">Prénom<input type="text" data-k="edit.prenom" value="${esc(p.prenom)}" placeholder="Ex. : Léa"></label>
    <label class="f">Âge<input type="number" inputmode="numeric" min="0" max="120" data-k="edit.age" value="${esc(p.age)}"></label>
    <strong class="small">Équipement</strong>
    <div class="chips">${Object.entries(EQUIP).map(([k, v]) => `<button class="chip" data-set="edit.equip" data-val="${k}" ${pr(p.equip === k)}>${v}</button>`).join('')}</div>
    ${p.equip !== 'audition' ? `<label class="f">Date de l'ordonnance<input type="date" data-k="edit.ordo" value="${esc(p.ordo)}" placeholder="JJ/MM/AAAA"></label>` : ''}
    <label class="f">${p.equip === 'audition' ? 'Date des appareils actuels' : p.equip === 'lentilles' ? 'Date de la dernière commande' : 'Date des lunettes actuelles'}<input type="month" data-k="edit.derniere" value="${esc(p.derniere)}"></label>
    ${p.equip === 'lentilles' ? `<label class="f">Prochaine commande prévue<input type="month" data-k="edit.commande" value="${esc(p.commande)}"></label>` : ''}
  </div>
  ${S.err ? `<div class="note n-warn" role="alert">${S.err}</div>` : ''}
  <div class="foot"><button class="btn" data-act="saveperson">Enregistrer</button>${p.id ? '<button class="btn ghost danger" data-act="delperson">Supprimer</button>' : ''}</div>`;
}

function calLink(r) {
  const d = r.p.rdv; if (!d || !d.date) return '';
  const start = (d.date + 'T' + (d.time || '09:00')).replace(/[-:]/g, '') + '00';
  const endD = new Date(d.date + 'T' + (d.time || '09:00')); endD.setMinutes(endD.getMinutes() + 30);
  const pad = (x) => String(x).padStart(2, '0');
  const end = `${endD.getFullYear()}${pad(endD.getMonth() + 1)}${pad(endD.getDate())}T${pad(endD.getHours())}${pad(endD.getMinutes())}00`;
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('Ophtalmologue : ' + r.p.prenom) + '&dates=' + start + '/' + end + (d.prat ? '&location=' + encodeURIComponent(d.prat) : '');
}

function rappelsView() {
  const rs = rappels(), todo = rs.filter((r) => r.todo), later = rs.filter((r) => !r.todo);
  const card = (r) => {
    const open = S.rdvFor === r.p.id && r.rdv;
    const rdv = r.p.rdv && r.p.rdv.date;
    return `<div class="card ${r.todo ? 'warn-b' : ''}"><strong>${esc(r.title)}</strong><span class="mute">${esc(r.text)}</span>
      ${r.rdv ? (rdv ? `<div class="note n-ok"><strong>Rendez-vous le ${new Date(r.p.rdv.date + 'T12:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}${r.p.rdv.time ? ' à ' + esc(r.p.rdv.time.replace(':', ' h ')) : ''}</strong>${r.p.rdv.prat ? ' · ' + esc(r.p.rdv.prat) : ''}</div><a class="btn light-b" href="${esc(calLink(r))}" target="_blank" rel="noopener">Ajouter à mon agenda Google</a><button class="btn ghost" data-act="clearrdv" data-id="${esc(r.p.id)}">Modifier le rendez-vous</button>`
        : open ? `<div class="grid2"><label class="f">Date<input type="date" id="rdv-date"></label><label class="f">Heure<input type="time" id="rdv-time"></label></div><label class="f">Praticien (facultatif)<input type="text" id="rdv-prat" placeholder="Ex. : Dr Martin"></label><button class="btn" data-act="saverdv" data-id="${esc(r.p.id)}">Enregistrer le rendez-vous</button>`
        : `<button class="btn" data-act="openrdv" data-id="${esc(r.p.id)}">J'ai pris rendez-vous</button>`) : ''}
    </div>`;
  };
  return `<h1>Mes rappels</h1>
  ${rs.length ? '' : `<div class="card"><span class="mute">Aucun rappel pour l'instant. Ajoutez vos proches dans Famille : les rappels sont calculés à partir de leurs âges, ordonnances et dates d'équipement.</span><button class="btn" data-nav="famille">Aller à Ma famille</button></div>`}
  ${todo.length ? `<span class="label">À faire</span>${todo.map(card).join('')}` : ''}
  ${later.length ? `<span class="label">À venir</span>${later.map(card).join('')}` : ''}`;
}

function carte() {
  const r = S.sim.reseau !== 'Aucun' && S.sim.reseau !== 'Je ne sais pas' ? S.sim.reseau : '';
  const q = encodeURIComponent(`opticien ${S.ville}`.trim());
  return `${head('Opticiens près de vous', r ? 'Réseau ' + esc(r) : '')}
  ${r ? `<div class="card accent"><h2>Les opticiens partenaires ${esc(r)}</h2>
    <p class="mute">Les réseaux de soins ne publient pas leur liste d'opticiens : elle est réservée aux assurés, dans l'espace adhérent de la mutuelle, qui propose une carte des partenaires.</p>
    <div class="note n-soft"><strong>Où la trouver :</strong> ${esc(OU_TROUVER[r] || '')}</div>
    <p class="mute small">Bientôt dans l'appli : la carte des seuls opticiens ${esc(r)}, grâce à un partenariat avec le réseau.</p></div>`
  : `<div class="card"><h2>Votre réseau de soins</h2><p class="mute">Indiquez votre mutuelle ou votre réseau dans la simulation pour savoir où trouver ses opticiens partenaires.</p><button class="btn light-b" data-go="sim2">Indiquer mon réseau</button></div>`}
  <div class="card"><h2>Tous les opticiens autour de vous</h2><p class="mute small">Partenaires ou non de votre réseau. Votre position n'est pas enregistrée.</p>
    <button class="btn" data-act="geo">Me localiser</button>${S.geo ? `<div class="note n-beige">${esc(S.geo)}</div>` : ''}
    <label class="f">Ou cherchez par ville ou code postal<input type="text" data-k="ville" value="${esc(S.ville)}" placeholder="Ex. : Brest, 29200"></label>
    <a class="btn light-b" href="https://www.google.com/maps/search/${q}" target="_blank" rel="noopener">Voir sur la carte</a></div>
  <div class="note n-beige">Dans tous les cas, annoncez votre réseau à l'opticien avant le devis.</div>`;
}

function infos() {
  const items = [['donnees', 'Vos données et votre vie privée'], ['urgences', 'Quand consulter ? Les signes à surveiller'], ['patho', 'Santé des yeux : les maladies fréquentes'], ['grossesse', 'Grossesse et vision'], ['devis', 'Comprendre et comparer un devis'], ['aides', 'Les aides pour payer ses lunettes'], ['casse', 'Lunettes cassées ou perdues'], ['traitements', 'Les traitements de verres'], ['solaires', 'Seconde paire et solaires'], ['freination', 'Freination de la myopie'], ['conseils', 'Conseils pour vos yeux'], ['vue', 'Lire son ordonnance'], ['chirurgie', 'Se faire opérer pour ne plus porter de lunettes (myopie, hypermétropie, astigmatisme)'], ['cataracte', 'L’opération de la cataracte'], ['securite', 'Lunettes de sécurité au travail'], ['lexique', 'Le petit lexique'], ['quiz', 'Vrai ou faux ?'], ['access', 'Affichage et lisibilité']];
  return `<h1>Infos et conseils</h1><p class="mute">Tout ce qu'il faut savoir sur vos lunettes, vos lentilles, votre audition et vos yeux.</p><div class="card list">${items.map(([k, t]) => link(k, t)).join('')}</div>
  <button class="btn ghost" data-act="share">Partager EyeXplain avec un proche</button>
  <p class="mute small" style="text-align:center"><button class="linkbtn" data-go="mentions">Mentions légales</button> · <button class="linkbtn" data-go="confidentialite">Politique de confidentialité</button></p>`;
}

function infoPage(key) {
  const P = I[key];
  const lines = (arr, cls) => (arr || []).map((t) => `<span class="${cls || 'mute'}">${cls === 'plus' ? '<b class="acc-t">+</b> ' : cls === 'moins' ? '<b class="red-t">−</b> ' : cls === 'chk' ? '<b class="acc-t">✓</b> ' : ''}${esc(t)}</span>`).join('');
  const body = P.blocks.map((b) => {
    if (b.t === 'h2') return `<h2 style="margin-top:6px">${esc(b.text)}</h2>`;
    if (b.t === 'link') return link(b.go, esc(b.text));
    if (b.t === 'small') return `<p class="mute small">${esc(b.text)}</p>`;
    if (b.t === 'note') return `<div class="note n-${b.kind}">${esc(b.text)}</div>`;
    if (b.t === 'legend') return '<div class="chips"><span class="tag red">Urgences tout de suite</span><span class="tag warn">Consulter rapidement</span><span class="tag okk">Rendez-vous classique</span></div>';
    if (b.t === 'sym') return `<div class="card n-${b.kind}"><strong>${esc(b.title)}</strong>${b.items.map(([sy, todo]) => `<div class="li"><strong>${esc(sy)}</strong>${todo ? `<span><b>Que faire :</b> ${esc(todo)}</span>` : ''}</div>`).join('')}<span><strong>${esc(b.foot)}</strong></span></div>`;
    if (b.t === 'urg') return `<div class="card n-${b.kind}"><strong>${esc(b.title)}</strong>${b.items.map(([n, q, s]) => `<div class="li"><strong>${esc(n)}</strong><span>${esc(q)} <b>${n.startsWith('Choc') ? 'Que faire :' : 'Signes :'}</b> ${esc(s)}</span></div>`).join('')}<span><strong>${esc(b.foot)}</strong></span></div>`;
    if (b.t === 'lexique') return `<div class="card list">${b.items.map(([t, d]) => `<div class="li"><strong>${esc(t)}</strong><span class="mute">${esc(d)}</span></div>`).join('')}</div>`;
    return `<div class="card">${b.title ? `<div class="row"><h2>${esc(b.title)}</h2>${b.badge ? `<span class="tag okk">${esc(b.badge)}</span>` : ''}</div>` : ''}${lines(b.lines)}${lines(b.check, 'chk')}${lines(b.plus, 'plus')}${lines(b.moins, 'moins')}${b.link ? link(b.link[0], esc(b.link[1])) : ''}</div>`;
  }).join('');
  return `${head(esc(P.title), 'Infos')}${P.intro ? `<p class="mute">${esc(P.intro)}</p>` : ''}${body}`;
}

const QUIZ_CAT = { lunettes: 'Lunettes', lentilles: 'Lentilles', audition: 'Audition' };
function quiz() {
  if (!QUIZ[S.tab]) S.tab = 'lunettes';
  if (S.quiz.cat !== S.tab) S.quiz = { i: 0, pick: null, score: 0, cat: S.tab };
  const q = S.quiz, list = QUIZ[q.cat];
  const seg = `<div class="seg" role="group" aria-label="Thème du quiz">${Object.keys(QUIZ_CAT).map((k) => `<button data-tab="${k}" ${pr(q.cat === k)}>${QUIZ_CAT[k]}</button>`).join('')}</div>`;
  if (q.i >= list.length) return `${head('Vrai ou faux ?')}${seg}<div class="hero"><h1>${q.score} / ${list.length}</h1><p>${q.score === list.length ? 'Parfait, vous connaissez le sujet !' : 'Vous en savez maintenant un peu plus.'}</p><button class="btn light" data-act="share" data-text="J’ai eu ${q.score}/${list.length} au quiz « Vrai ou faux » d’EyeXplain sur ${{ lunettes: 'les lunettes', lentilles: 'les lentilles', audition: 'l’audition' }[q.cat]}. À toi de jouer !">Défier un proche</button><button class="btn light" data-act="quizreset">Recommencer</button></div>`;
  const [text, ans, expl] = list[q.i], picked = q.pick;
  const st = (v) => (picked === null ? '' : v === ans ? 'good' : picked === v ? 'bad' : '');
  return `${head('', `${QUIZ_CAT[q.cat]} · question ${q.i + 1} sur ${list.length}`)}${seg}
  <div class="quiz"><span class="tag light">Vrai ou faux ?</span><h1>${esc(text)}</h1>
    <div class="grid2"><button class="qbtn ${st(true)}" data-ans="1" ${picked !== null ? 'disabled' : ''}>Vrai</button><button class="qbtn ${st(false)}" data-ans="0" ${picked !== null ? 'disabled' : ''}>Faux</button></div>
    ${picked !== null ? `<div class="card"><strong class="${picked === ans ? 'acc-t' : 'red-t'}">${picked === ans ? 'Bien joué !' : 'Raté, mais vous le savez maintenant'}</strong><span class="mute">${esc(expl)}</span></div><button class="btn light" data-act="quiznext">Question suivante</button>` : ''}</div>`;
}

function access() {
  const sw = (k, on, label, desc) => `<div class="row" style="padding:10px 0"><div><strong>${label}</strong><br><span class="mute small">${desc}</span></div><button class="switch" role="switch" aria-checked="${on}" aria-label="${label}" data-toggle="a11y.${k}"><span></span></button></div>`;
  return `${head('Affichage et lisibilité', 'Réglages')}<div class="card">${sw('grand', S.a11y.grand, 'Grande taille de texte', 'Tous les textes de l\'appli s\'agrandissent')}${sw('contraste', S.a11y.contraste, 'Contraste renforcé', 'Couleurs plus marquées, plus lisibles')}</div>
  <div class="note n-beige">L'appli suit aussi la taille de texte choisie dans les réglages de votre téléphone.</div>`;
}


const PRIVACY = [
  ['Vos réponses ne sont pas envoyées', 'Vos réponses, votre mutuelle et les informations sur votre famille ne sont envoyées à aucun serveur. Pas de compte, pas d’inscription, pas d’adresse e-mail.'],
  ['Des visites comptées anonymement', 'Pour améliorer l’application, nous comptons seulement les visites, sans cookie et sans savoir qui vous êtes : pays, type d’appareil et navigateur.'],
  ['Tout reste sur votre téléphone', 'Ce que vous saisissez reste uniquement dans votre téléphone, pour que vous retrouviez votre famille et vos rappels. Personne d’autre n’y a accès, pas même nous.'],
  ['Vos documents ne sont pas gardés', 'Quand vous scannez une ordonnance ou votre carte de mutuelle, la photo est lue directement sur votre téléphone, puis oubliée. Elle n’est ni envoyée ni conservée.'],
  ['Vous gardez la main', 'Vous pouvez tout effacer à tout moment dans Infos, rubrique « Vos données ». Supprimer l’application efface aussi tout.']
];
const privacyList = () => PRIVACY.map(([t, x]) => `<div class="li"><strong>${t}</strong><span class="mute">${x}</span></div>`).join('');
function welcome() {
  return `<div style="text-align:center;padding-top:12px"><img src="logo.svg" alt="" width="88" height="88" style="border-radius:22px"><h1 style="margin-top:14px">Bienvenue sur ${APP}</h1><p class="mute">Lunettes, lentilles, audition et mutuelle : on vous explique tout, simplement.</p></div>
  <div class="card"><h2>Vos données restent chez vous</h2>${privacyList()}</div>
  <div class="note n-soft">${APP} vous informe et vous oriente. Il ne remplace pas l’avis de votre opticien, de votre audioprothésiste ou de votre médecin.</div>
  <button class="btn" data-act="welcome">J’ai compris, commencer</button>
  <p class="mute small" style="text-align:center">En continuant, vous acceptez les <button class="linkbtn" data-act="welcome-legal" data-to="mentions">mentions légales</button> et la <button class="linkbtn" data-act="welcome-legal" data-to="confidentialite">politique de confidentialité</button>.</p>`;
}
function donnees() {
  return `${head('Vos données', 'Infos')}
  <div class="card">${privacyList()}</div>
  <button class="btn ghost" data-act="rewelcome">Revoir la page d’accueil</button>
  <div class="card"><h2>Effacer toutes mes données</h2><p class="mute small">Votre famille, vos rappels et vos réponses seront supprimés de ce téléphone. C’est définitif. L’application repartira de zéro, comme au premier lancement.</p>
  ${S.wipeAsk ? '<div class="note n-red">Vous êtes sûr(e) ? Tout sera effacé.</div><button class="btn" style="background:#B3261E;color:#fff" data-act="wipe">Oui, tout effacer</button><button class="btn ghost" data-act="wipecancel">Annuler</button>' : '<button class="btn ghost" data-act="wipeask">Effacer toutes mes données</button>'}</div>`;
}
const VIEWS = { welcome, donnees, lire, home, sim1, sim2, sim3, result, sante, lentilles, audition, famille, person, rappels: rappelsView, carte, infos, quiz, access };
const NAV = [['home', 'Accueil', '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'], ['famille', 'Famille', '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.5-5.5 6.5-5.5s5.5 2 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.5c2.5 0 4.5 1.5 5.5 4.5"/>'], ['rappels', 'Rappels', '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/>'], ['quiz', 'Quiz', '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.7M12 17v.5"/>'], ['infos', 'Infos', '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>']];
const ROOT_OF = { donnees: 'infos', lire: 'home', quiz: 'quiz', home: 'home', famille: 'famille', rappels: 'rappels', infos: 'infos' };

const app = document.getElementById('app'), nav = document.getElementById('nav');
function render() {
  document.documentElement.classList.toggle('a-big', !!S.a11y.grand);
  document.documentElement.classList.toggle('a-contrast', !!S.a11y.contraste);
  try { app.innerHTML = I[S.view] ? infoPage(S.view) : (VIEWS[S.view] || home)(); }
  catch (err) { app.innerHTML = `<h1>Oups, un souci d'affichage</h1><p class="mute">Vérifiez les dates saisies (mois et année), puis réessayez.</p><button class="btn" data-act="back">Revenir en arrière</button><p class="mute small">${esc(err && err.message)}</p>`; }
  const root = S.stack.length ? (S.stack.find((v) => ROOT_OF[v]) || 'home') : (ROOT_OF[S.view] || 'home');
  const n = rappels().filter((r) => r.todo).length;
  if (S.scan && S.scan.status !== 'busy' && S.scan.view && S.scan.view !== S.view) S.scan = null;
  if (S.scan && !S.scan.view) S.scan.view = S.view;
  nav.hidden = S.view === 'welcome';
  if (S.view !== 'donnees') S.wipeAsk = false;
  nav.innerHTML = NAV.map(([k, l, svg]) => `<button data-nav="${k}" ${k === root ? 'aria-current="page"' : ''}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">${svg}</svg><span>${l}</span>${k === 'rappels' && n ? `<i class="badge">${n}</i>` : ''}</button>`).join('');
  save();
}

const setPath = (path, val) => { const [a, b] = path.split('.'); if (b === undefined) S[a] = val; else S[a][b] = val; };
const getPath = (path) => { const [a, b] = path.split('.'); return b === undefined ? S[a] : S[a][b]; };

document.addEventListener('input', (e) => {
  const k = e.target.dataset.k; if (!k) return;
  setPath(k, e.target.value);
  if (k === 'len.age' || k === 'len.ordo') { const el = document.getElementById('lenvalid'); if (el) el.innerHTML = lenValid(); }
  if (k === 'sim.mutuelle') {
    const m = findReseau(S.sim.mutuelle); if (m) S.sim.reseau = Array.isArray(m[1]) ? 'Je ne sais pas' : m[1];
    const sg = document.getElementById('suggest'); if (sg) sg.innerHTML = suggestHtml();
    document.querySelectorAll('[data-set="sim.reseau"]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.val === S.sim.reseau ? 'true' : 'false'));
  }
  save();
});
document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.dataset.check) { setPath(t.dataset.check, t.checked); render(); }
  else if (t.dataset.patho) {
    const p = t.dataset.patho;
    if (p === '__aucune') { S.sim.aucune = t.checked; if (t.checked) S.sim.pathos = []; }
    else { S.sim.pathos = t.checked ? [...new Set([...S.sim.pathos, p])] : S.sim.pathos.filter((x) => x !== p); if (t.checked) S.sim.aucune = false; }
    render();
  }
  else if (t.dataset.k && (t.type === 'number' || t.type === 'text') && /len\.|aud\./.test(t.dataset.k)) render();
});
document.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset; let top = false;
  if (d.nav) { reset(d.nav); top = true; }
  else if (d.go) { go(d.go); top = true; }
  else if (d.tab) S.tab = d.tab;
  else if (d.set) setPath(d.set, d.bool ? !!d.val : d.num ? Number(d.val) : d.val);
  else if (d.toggle) setPath(d.toggle, !getPath(d.toggle));
  else if (d.ans !== undefined) { const ans = QUIZ[S.quiz.cat][S.quiz.i][1]; S.quiz.pick = d.ans === '1'; if (S.quiz.pick === ans) S.quiz.score++; }
  else if (d.edit) { const p = S.famille.find((x) => x.id === d.edit); S.edit = Object.assign({}, p); go('person'); top = true; }
  else if (d.act) {
    const a = d.act; top = true;
    if (a === 'back') back();
    else if (a === 'share') { shareApp(b, d.text); return; }
    else if (a === 'rewelcome') { reset('welcome'); }
    else if (a === 'welcome-legal') { S.welcomed = true; reset('infos'); go(d.to); }
    else if (a === 'welcome') { S.welcomed = true; reset('home'); }
    else if (a === 'wipeask') { S.wipeAsk = true; top = false; }
    else if (a === 'wipecancel') { S.wipeAsk = false; top = false; }
    else if (a === 'wipe') { try { localStorage.removeItem(KEY); } catch (e) {} S = fresh(); reset('welcome'); }
    else if (a === 'next1') { if (!(Number(S.sim.age) > 0 && hasDay(S.sim.ordo))) { S.err = 'Indiquez votre âge et la date complète de votre ordonnance (jour, mois et année, par exemple 14/03/2025) pour continuer.'; } else go('sim2'); }
    else if (a === 'finish') { S.sim.done = true; go('result'); }
    else if (a === 'resetsim') { S.sim = fresh().sim; reset('sim1'); }
    else if (a === 'addself') { S.edit = { id: '', prenom: 'Moi', age: S.sim.age, equip: 'lunettes', ordo: S.sim.ordo, derniere: S.sim.premiere ? '' : S.sim.derniere, commande: '' }; go('person'); }
    else if (a === 'newperson') { S.edit = { id: '', prenom: '', age: '', equip: 'lunettes', ordo: '', derniere: '', commande: '' }; go('person'); }
    else if (a === 'saveperson') { const p = S.edit; if (!p.prenom.trim() || !(Number(p.age) >= 0 && p.age !== '')) { S.err = 'Indiquez au moins le prénom et l\'âge.'; } else { if (!p.id) { p.id = 'p' + Date.now(); S.famille.push(p); } else S.famille = S.famille.map((x) => (x.id === p.id ? Object.assign(x, p) : x)); S.edit = null; reset('famille'); } }
    else if (a === 'delperson') { S.famille = S.famille.filter((x) => x.id !== S.edit.id); S.edit = null; reset('famille'); }
    else if (a === 'openrdv') { S.rdvFor = d.id; top = false; }
    else if (a === 'saverdv') { const p = S.famille.find((x) => x.id === d.id); const dt = document.getElementById('rdv-date').value; if (p && dt) { p.rdv = { date: dt, time: document.getElementById('rdv-time').value, prat: document.getElementById('rdv-prat').value }; S.rdvFor = null; } top = false; }
    else if (a === 'clearrdv') { const p = S.famille.find((x) => x.id === d.id); if (p) { p.rdv = null; S.rdvFor = p.id; } top = false; }
    else if (a === 'quiznext') { S.quiz.i++; S.quiz.pick = null; }
    else if (a === 'quizreset') S.quiz = { i: 0, pick: null, score: 0, cat: S.tab };
    else if (a === 'geo') {
      top = false;
      if (!navigator.geolocation) S.geo = 'La localisation n\'est pas disponible ici : cherchez par ville.';
      else { S.geo = 'Recherche de votre position…'; navigator.geolocation.getCurrentPosition((pos) => { const { latitude: la, longitude: lo } = pos.coords; S.geo = ''; render(); const a2 = document.querySelector('a[href*="google.com/maps"]'); if (a2) { a2.href = `https://www.google.com/maps/search/opticien/@${la},${lo},14z`; a2.textContent = 'Voir les opticiens autour de moi'; } }, () => { S.geo = 'Localisation refusée ou indisponible ici : cherchez par ville. Dans la version installée, la carte s\'ouvrira directement.'; render(); }, { timeout: 8000 }); }
    }
  } else return;
  render();
  if (top) window.scrollTo(0, 0);
});
render();
window.EYEX = { S: () => S, render, esc, fmtDay, dayDate, findReseau, MUTUELLES, norm, TODAY, SOUPLES, LENTILLES };
}
