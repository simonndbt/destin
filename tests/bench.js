const fs = require("fs");
const path = require("path");

const RACINE = path.join(__dirname, "..");
const FICHIERS = ["data.js", "content.js", "content-arcs.js",
                  "content-carrieres.js", "content-ages.js", "content-sports.js",
                  "oracle.js", "engine.js"];

const src = FICHIERS
  .filter(f => fs.existsSync(path.join(RACINE, f)))
  .map(f => fs.readFileSync(path.join(RACINE, f), "utf8"))
  .join("\n;\n");

const { Engine, EVENTS, DATA } = new Function(src + "; return { Engine, EVENTS, DATA };")();

const VIES = parseInt(process.argv[2], 10) || 8000;
const MARQUEURS_VALIDES = ["{e}", "{ne}", "{se}"];

// identifiants attendus, mis a jour a chaque lot
const ATTENDUS = ["ar-classes", "ar-opex", "ar-camarade", "ar-officier", "ar-blesse", "ar-reconversion",
                  "me-internat", "me-garde", "me-erreur", "me-patient", "me-burnout", "me-orientation",
                  "cu-apprenti", "cu-brigade", "cu-ouvrir", "cu-etoile", "cu-fin",
                  "po-militant", "po-liste", "po-mairie", "po-campagne", "po-affaire", "po-national",
                  "pe-fratrie", "pe-garde", "pe-maladie", "pe-dispute", "pe-demenagement",
                  "pe-doudou", "pe-mots", "pe-parc",
                  "enf-instit", "enf-cantine", "enf-anniversaire", "enf-ecran", "enf-colonie",
                  "enf-argentpoche", "enf-betise", "enf-musique", "enf-classe", "enf-nouveau",
                  "enf-recre", "enf-secret",
                  "ado-corps", "ado-ami", "ado-jeux", "ado-conduite",
                  "ado-engagement", "ado-grandparent", "ado-bulletin", "ado-fugue",
                  "re-lundi", "re-corps", "re-assoc", "re-arnaque", "re-voyage", "re-jardin",
                  "re-medecin", "re-enfantloin", "re-heritage", "re-permis", "re-aidant", "re-numerique",
                  "ga-ehpad", "ga-testament", "ga-souvenir", "ga-chute", "ga-visite",
                  "ga-lettre", "ga-vendre", "ga-anniversaire", "ga-necro", "ga-sommeil",
                  "tr-voiture", "tr-bilan", "tr-routine", "tr-vacances",
                  "tr-panne", "tr-invitation", "tr-animal", "tr-nuit",
                  "te-academie", "te-junior", "te-circuit", "te-percee", "te-fin",
                  "cy-club", "cy-contrat", "cy-produit", "cy-chute", "cy-grandtour", "cy-fin",
                  "bo-salle", "bo-amateur", "bo-pro", "bo-titre", "bo-coups", "bo-fin",
                  "ha-selection", "ha-pro", "ha-epaule", "ha-monte", "ha-fin",
                  "sp-licence", "sp-clubadulte", "sp-dimanche", "sp-blessure35",
                  "sp-veterans", "sp-benevole", "sp-defi", "sp-salle", "sp-arret",
                  "sp-expro-corps", "sp-expro-argent", "sp-expro-reconnu"];

// politique de jeu du joueur simule
const POIDS = { illegal: 0.05, loto: 0.2, esthetique: 0.15,
                medecin: 0.45, sport: 0.6, therapie: 0.4, reviser: 1 };
// toutes les annees ne sont pas jouees a fond
const FLANERIE = 0.2;

function choixValide(ev, S, anomalies) {
  const ok = [];
  ev.choix.forEach((c, i) => {
    if (c.cond && !c.cond(S)) return;
    if (c.req && c.req.argent !== undefined && S.argent < c.req.argent) return;
    ok.push(i);
  });
  if (!ok.length) { anomalies.choixTousBloques.push(ev.id); return 0; }
  return ok[Math.floor(Math.random() * ok.length)];
}

function agir(S) {
  const cles = Object.keys(Engine.actions);
  let garde = 0;
  while (S.pa > 0 && garde++ < 12) {
    if (Math.random() < FLANERIE) break;
    if (S.etudiant && Engine.peutAgir("reviser") && Math.random() < 0.7) {
      Engine.agir("reviser");
      continue;
    }
    const possibles = cles.filter(c =>
      Engine.peutAgir(c) && Math.random() < (POIDS[c] === undefined ? 1 : POIDS[c]));
    if (!possibles.length) break;
    Engine.agir(possibles[Math.floor(Math.random() * possibles.length)]);
  }
}

function etudesEtEmploi(S) {
  if (!S.etudiant && !S.job && S.age >= 15 && S.age <= 26 && Math.random() < 0.6) {
    const d = Engine.filieresDispo();
    if (d.length) Engine.inscrire(d[Math.floor(Math.random() * d.length)]);
  }
  if (!S.job && !S.etudiant && S.age >= 18 && S.age < 62) {
    const o = Engine.offresDispo();
    if (o.length) Engine.prendreJob(o[Math.floor(Math.random() * o.length)]);
  }
}

function jouerUneVie(vus, anomalies) {
  Engine.nouvelleVie({
    naissance: Engine.tirerNaissance(),
    genre: Math.random() < 0.5 ? "f" : "m",
    diff: "normal"
  });
  const S = Engine.etat();
  let annees = 0;
  while (S.vivant && annees++ < 130) {
    Engine.anneeSuivante();
    if (!S.vivant) break;
    let ev, garde = 0;
    while ((ev = Engine.evenementCourant()) && garde++ < 20) {
      vus[ev.id] = (vus[ev.id] || 0) + 1;
      Engine.resoudre(choixValide(ev, S, anomalies));
    }
    agir(S);
    etudesEtEmploi(S);
  }
  const patrimoine = S.argent + S.biens.reduce((t, b) => t + (b.prix || 0), 0);
  for (const l of S.log) {
    const rendu = Engine.accorder(l.texte, S.genre);
    if (rendu.indexOf("{") !== -1) anomalies.marqueurs.push(l.texte.slice(0, 60));
  }
  return { age: S.age, patrimoine };
}

// integrite statique du corpus
const anomalies = { marqueurs: [], choixTousBloques: [], ids: [], accolades: [] };
const compteIds = {};
for (const e of EVENTS) {
  compteIds[e.id] = (compteIds[e.id] || 0) + 1;
  const textes = [e.titre, e.texte];
  for (const c of e.choix || []) {
    textes.push(c.t, c.txt);
    for (const r of c.res || []) textes.push(r.txt);
  }
  for (const t of textes) {
    if (t === undefined || t === null) continue;
    const morceaux = typeof t === "function"
      ? (String(t).match(/`(?:[^`\\]|\\.)*`|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g) || [])
      : [String(t)];
    for (const morceau of morceaux) {
      const trouves = morceau.replace(/\$\{[^}]*\}/g, "").match(/\{[^}]*\}/g) || [];
      for (const m of trouves) {
        if (MARQUEURS_VALIDES.indexOf(m) === -1) anomalies.accolades.push(e.id + " : " + m);
      }
    }
  }
}
for (const id in compteIds) if (compteIds[id] > 1) anomalies.ids.push(id);

// simulation
const mediane = a => { const b = a.slice().sort((x, y) => x - y); return b[Math.floor(b.length / 2)]; };
const vus = {};

function unePasse(vies) {
  const ages = [], patrimoines = [];
  for (let i = 0; i < vies; i++) {
    const r = jouerUneVie(vus, anomalies);
    ages.push(r.age);
    patrimoines.push(r.patrimoine);
  }
  return {
    vies: vies,
    ageMedianDeces: mediane(ages),
    partMortsAvant50: +(ages.filter(a => a < 50).length / vies * 100).toFixed(1),
    patrimoineMedian: mediane(patrimoines),
    evenements: EVENTS.length,
    jamaisVus: EVENTS.map(e => e.id).filter(id => !vus[id])
  };
}

const iBase = process.argv.indexOf("--baseline");
if (iBase !== -1) {
  const passes = parseInt(process.argv[iBase + 1], 10) || 3;
  const rapports = [];
  for (let i = 0; i < passes; i++) rapports.push(unePasse(VIES));
  const moy = k => rapports.reduce((t, r) => t + r[k], 0) / passes;
  const reference = {
    vies: VIES,
    passes: passes,
    ageMedianDeces: Math.round(moy("ageMedianDeces")),
    partMortsAvant50: +moy("partMortsAvant50").toFixed(1),
    patrimoineMedian: Math.round(moy("patrimoineMedian")),
    evenements: EVENTS.length
  };
  fs.writeFileSync(path.join(__dirname, "baseline.json"), JSON.stringify(reference, null, 2) + "\n");
  console.log("Reference refaite sur " + passes + " passes de " + VIES + " vies :");
  console.log(JSON.stringify(reference, null, 2));
  process.exit(0);
}

const rapport = unePasse(VIES);
console.log(JSON.stringify(rapport, null, 2));

let echec = false;
function controle(nom, ok, detail) {
  console.log((ok ? "OK   " : "ECHEC") + "  " + nom + (ok ? "" : "  " + detail));
  if (!ok) echec = true;
}
controle("aucun identifiant en double", anomalies.ids.length === 0, anomalies.ids.join(", "));
controle("aucune accolade inconnue", anomalies.accolades.length === 0, anomalies.accolades.slice(0, 5).join(" ; "));
controle("aucun marqueur non resolu", anomalies.marqueurs.length === 0, anomalies.marqueurs.slice(0, 3).join(" ; "));
controle("chaque evenement se declenche", rapport.jamaisVus.length === 0, rapport.jamaisVus.join(", "));
controle("aucun evenement sans choix jouable",
  anomalies.choixTousBloques.length === 0,
  [...new Set(anomalies.choixTousBloques)].join(", "));

const manquants = ATTENDUS.filter(id => !EVENTS.some(e => e.id === id));
controle("les evenements du lot existent", manquants.length === 0, manquants.join(", "));

const sansFeminin = [];
const vusLibelles = {};
for (const m of DATA.metiers) {
  for (const lib of [m.titre].concat(m.echelons.filter(Boolean))) {
    if (vusLibelles[lib]) continue;
    vusLibelles[lib] = true;
    if (!DATA.feminin[lib] && DATA.epicenes.indexOf(lib) === -1) sansFeminin.push(lib);
  }
}
controle("chaque intitule de metier s'accorde", sansFeminin.length === 0,
  sansFeminin.join(", ") + " (ajouter a DATA.feminin, ou a DATA.epicenes si identique au feminin)");

const cheminBase = path.join(__dirname, "baseline.json");
let base = null;
if (fs.existsSync(cheminBase)) {
  try { base = JSON.parse(fs.readFileSync(cheminBase, "utf8")); } catch (e) { base = null; }
}
if (base) {
  const ecart = (a, b) => Math.abs(a - b);
  controle("age median dans la tolerance (2 ans)",
    ecart(rapport.ageMedianDeces, base.ageMedianDeces) <= 2,
    rapport.ageMedianDeces + " contre " + base.ageMedianDeces);
  controle("morts avant 50 ans dans la tolerance (1 point)",
    ecart(rapport.partMortsAvant50, base.partMortsAvant50) <= 1,
    rapport.partMortsAvant50 + " contre " + base.partMortsAvant50);
  controle("patrimoine median dans la tolerance (10 %)",
    ecart(rapport.patrimoineMedian, base.patrimoineMedian) <= base.patrimoineMedian * 0.1,
    rapport.patrimoineMedian + " contre " + base.patrimoineMedian);
} else {
  console.log("Pas de baseline.json, aucun controle d'equilibrage.");
}

process.exit(echec ? 1 : 0);
