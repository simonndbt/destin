const Engine = {};
let S = null; // etat courant

const CLE_SAUVEGARDE = "destin.sauvegarde.v1";

// outils
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pick = a => a[Math.floor(Math.random() * a.length)];
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const chance = p => Math.random() < p;

function pondere(liste, cle) {
  let total = 0;
  liste.forEach(o => total += (o[cle] || 1));
  let r = Math.random() * total;
  for (const o of liste) {
    r -= (o[cle] || 1);
    if (r <= 0) return o;
  }
  return liste[liste.length - 1];
}

const DIFFS = {
  easy:   { mortalite:0.7,  revenu:1.15, usure:0.8, label:"Douce" },
  normal: { mortalite:1.0,  revenu:1.0,  usure:1.0, label:"Réaliste" },
  hard:   { mortalite:1.4,  revenu:0.85, usure:1.25, label:"Cruelle" }
};

Engine.stats = ["sante", "intel", "charisme", "physique", "apparence", "bonheur"];
Engine.statLabels = {
  sante:"Santé", intel:"Intelligence", charisme:"Charisme",
  physique:"Physique", apparence:"Apparence", bonheur:"Bonheur"
};

Engine.tirerNaissance = function () {
  const origine = pondere(DATA.origines, "w");
  const famille = pondere(DATA.famillesTypes, "w");

  const bons = DATA.traits.filter(t => t.bon);
  const mauvais = DATA.traits.filter(t => !t.bon);
  const traits = [];
  traits.push(pick(bons));
  if (chance(0.55)) {
    let m = pick(mauvais);
    traits.push(m);
  }
  if (chance(0.22)) {
    let b2 = pick(bons.filter(t => t.id !== traits[0].id));
    if (b2) traits.push(b2);
  }
  return { origine, famille, traits };
};

Engine.nouvelleVie = function (opts) {
  const n = opts.naissance;
  const genre = opts.genre === "x" ? (chance(0.5) ? "f" : "m") : opts.genre;
  const prenom = (opts.prenom || "").trim() ||
    pick(genre === "f" ? DATA.prenomsF : DATA.prenomsM);
  const nom = pick(DATA.noms);
  const diff = opts.diff || "normal";

  S = {
    v: 1,
    prenom, nom, genre, diff,
    origine: n.origine,
    famille: n.famille,
    traits: n.traits.slice(),

    age: 0,
    vivant: true,
    cause: null,
    anneeNaissance: 1990 + rnd(0, 20),

    stats: { sante:0, intel:0, charisme:0, physique:0, apparence:0, bonheur:0 },
    argent: 0,
    salaire: 0,
    stress: 0,
    pension: 0,

    edu: { niveau:0, filiere:null, reste:0, echecs:0 },
    etudiant: false,

    job: null,
    biens: [],
    relations: [],
    enfants: [],

    flags: {},
    vus: {},
    log: [],
    jalons: [],

    pa: 0, // points d'action restants cette annee
    faits: {}, // actions deja faites cette annee
    faitsPrec: {}, // celles de l'annee precedente, lues pendant la resolution
    file: [] // evenements en attente de resolution
  };

  // stats de depart
  Engine.stats.forEach(k => S.stats[k] = rnd(38, 62));
  S.stats.sante += rnd(8, 18);
  S.stats.bonheur = clamp(58 + S.famille.bonheur, 8, 96);
  const modsFam = S.famille.mods || {};
  for (const k in modsFam) S.stats[k] += modsFam[k];
  S.traits.forEach(t => { for (const k in t.mods) S.stats[k] += t.mods[k]; });
  Engine.stats.forEach(k => S.stats[k] = clamp(S.stats[k], 3, 97));

  // argent de depart selon le milieu
  S.argent = [0, 0, 300, 1500, 6000][S.origine.tier] || 0;

  // parents
  const pereVivant = chance(0.96), mereVivante = chance(0.97);
  if (mereVivante) S.relations.push(Engine.creerRelation("parent", "Ta mère", rnd(22, 38), rnd(58, 88)));
  if (pereVivant && S.famille.id !== "mono") S.relations.push(Engine.creerRelation("parent", "Ton père", rnd(24, 42), rnd(45, 82)));
  if (S.famille.id === "nombreuse") {
    for (let i = 0; i < rnd(2, 4); i++) {
      S.relations.push(Engine.creerRelation("fratrie", (chance(0.5) ? "Ta sœur " : "Ton frère ") +
        pick(chance(0.5) ? DATA.prenomsF : DATA.prenomsM), rnd(-6, 8), rnd(40, 85)));
    }
  } else if (chance(0.62)) {
    S.relations.push(Engine.creerRelation("fratrie", (chance(0.5) ? "Ta sœur " : "Ton frère ") +
      pick(chance(0.5) ? DATA.prenomsF : DATA.prenomsM), rnd(-5, 6), rnd(40, 85)));
  }

  Engine.journal(`Tu nais à ${S.origine.ville}, ${S.origine.pays}. ${S.origine.note}`, "big");
  Engine.journal(`${S.famille.label}. ${S.famille.note}`, "");
  S.traits.forEach(t => Engine.journal(`${t.label} : ${t.desc}`, t.bon ? "good" : "bad"));
  Engine.jalon(0, `Naissance à ${S.origine.ville}`);
  S.pa = 2;
  return S;
};

Engine.creerRelation = function (type, nom, age, affection) {
  return {
    id: "r" + Math.random().toString(36).slice(2, 8),
    type, nom, age: Math.max(0, age),
    affection: clamp(affection, 0, 100),
    vivant: true, duree: 0
  };
};

Engine.accorder = function (t, genre) {
  const f = (genre || (S && S.genre)) === "f";
  return String(t)
    .replace(/\{e\}/g, f ? "e" : "")
    .replace(/\{ne\}/g, f ? "ne" : "")
    .replace(/\{se\}/g, f ? "se" : "x");
};

Engine.journal = function (texte, kind, deltas) {
  S.log.push({ age:S.age, texte, kind:kind || "", deltas:deltas || null });
  return S.log[S.log.length - 1];
};
Engine.jalon = function (age, texte) { S.jalons.push({ age, texte }); };

Engine.appliquer = function (eff) {
  if (!eff) return {};
  const d = {};

  Engine.stats.forEach(k => {
    if (eff[k]) {
      const avant = S.stats[k];
      S.stats[k] = clamp(S.stats[k] + eff[k], 0, 100);
      d[k] = Math.round(S.stats[k] - avant);
    }
  });

  if (eff.argent) { S.argent += eff.argent; d.argent = eff.argent; }
  if (eff.stress) S.stress = clamp(S.stress + eff.stress, 0, 100);
  if (eff.salaire) { S.salaire = Math.round(S.salaire * (1 + eff.salaire)); d.salaire = eff.salaire; }
  if (eff.pensionBonus) S.flags.pensionBonus = (S.flags.pensionBonus || 0) + eff.pensionBonus;

  if (eff.flag) for (const k in eff.flag) S.flags[k] = eff.flag[k];
  if (eff.trait) {
    const t = DATA.traits.find(x => x.id === eff.trait);
    if (t && !S.traits.some(x => x.id === t.id)) {
      S.traits.push(t);
      for (const k in t.mods) S.stats[k] = clamp(S.stats[k] + t.mods[k], 0, 100);
    }
  }

  if (eff.job === null && S.job) Engine.quitterJob("Tu quittes ton poste.");
  if (eff.promo) Engine.promotion();
  if (eff.promoChance && chance(0.5)) Engine.promotion();
  if (eff.competence) { S.flags.competences = (S.flags.competences || 0) + 1; S.stats.intel = clamp(S.stats.intel + 2, 0, 100); }
  if (eff.casier) S.flags.casier = true;
  if (eff.retraite) Engine.partirRetraite();

  if (eff.jobFacile) S.flags.jobFacile = 2;
  if (eff.jobImmediat) Engine.jobImmediat();

  if (eff.relBoost) {
    const c = S.relations.find(r => r.type === "couple");
    if (c) c.affection = clamp(c.affection + eff.relBoost, 0, 100);
  }
  if (eff.relEnd) {
    const i = S.relations.findIndex(r => r.type === "couple");
    if (i >= 0) {
      const c = S.relations[i];
      S.relations.splice(i, 1);
      Engine.jalon(S.age, `Séparation d'avec ${c.nom}`);
      S.flags.marie = false;
    }
  }
  if (eff.relEndAmi) {
    const r = S.relations.find(x => x.id === eff.relEndAmi);
    if (r) S.relations = S.relations.filter(x => x !== r);
  }
  if (eff.nouveauCouple) Engine.nouveauCouple();
  if (eff.naissance) Engine.naissance();

  if (eff.acheteImmo) {
    const b = DATA.biens.find(x => x.id === "t3");
    S.biens.push(Object.assign({}, b));
    S.flags.credit = { reste: 24, annuite: Math.round(b.prix * 0.055) };
    Engine.jalon(S.age, "Achat d'un appartement");
  }
  if (eff.vendImmo) {
    const i = S.biens.findIndex(b => b.cat === "immo");
    if (i >= 0) S.biens.splice(i, 1);
  }

  if (eff.jobId) {
    const m = DATA.metiers.find(x => x.id === eff.jobId);
    if (m) Engine.prendreJob(m);
  }
  if (eff.embauche) Engine.embaucher();

  if (eff.prison) Engine.emprisonner(eff.prison);
  if (eff.prisonReduc) S.flags.prison = Math.max(0, (S.flags.prison || 0) - eff.prisonReduc);
  if (eff.enfantAff) S.enfants.forEach(e => e.affection = clamp(e.affection + eff.enfantAff, 0, 100));

  if (eff.fin) Engine.mourir(eff.fin);
  return d;
};

Engine.filieresDispo = function () {
  return DATA.filieres.filter(f => {
    if (S.edu.niveau >= f.niveau) return false;
    if (f.reqNiveau !== undefined && S.edu.niveau < f.reqNiveau) return false;
    if (S.age < 15 || S.age > 45) return false;
    if (f.id === "cap" && S.age > 20) return false;
    if ((f.id === "bac-pro" || f.id === "bac-gen") && S.age > 20) return false;
    return true;
  });
};

Engine.inscrire = function (fil) {
  if (S.stats.intel < (fil.reqIntel || 0)) return "Ton dossier est refusé. Il te manque du niveau.";
  if (S.argent < fil.cout) return "Tu ne peux pas payer l'inscription.";
  S.argent -= fil.cout;
  S.edu.filiere = fil;
  S.edu.reste = fil.duree;
  S.etudiant = true;
  if (fil.stress) S.stress = clamp(S.stress + fil.stress, 0, 100);
  Engine.journal(`Tu t'inscris en ${fil.label}.`, "good");
  Engine.jalon(S.age, `Entrée en ${fil.label}`);
  return null;
};

Engine.progresserEtudes = function () {
  if (!S.etudiant || !S.edu.filiere) return;
  const f = S.edu.filiere;
  const difficulte = 28 + (f.niveau * 8) + (f.reqIntel || 0) * 0.35;
  const perf = S.stats.intel + (S.faitsPrec.reviser ? 18 : 0) + rnd(-12, 12) - S.stress * 0.18;

  if (perf < difficulte - 18) {
    S.edu.echecs++;
    if (S.edu.echecs >= 2) {
      Engine.journal(`Tu abandonnes ${f.label}. Ce n'était pas fait pour toi, ou pas maintenant.`, "bad");
      S.etudiant = false; S.edu.filiere = null; S.edu.reste = 0; S.edu.echecs = 0;
      S.stats.bonheur = clamp(S.stats.bonheur - 10, 0, 100);
      return;
    }
    Engine.journal(`Année redoublée en ${f.label}.`, "bad");
    S.stats.bonheur = clamp(S.stats.bonheur - 6, 0, 100);
    return;
  }

  S.edu.reste--;
  S.stats.intel = clamp(S.stats.intel + rnd(2, 5), 0, 100);
  if (S.edu.reste <= 0) {
    S.edu.niveau = Math.max(S.edu.niveau, f.niveau);
    S.etudiant = false; S.edu.filiere = null; S.edu.echecs = 0;
    Engine.journal(`Diplômé{e} : ${f.label}. Niveau ${DATA.niveauxLabel[S.edu.niveau]}.`, "big");
    Engine.jalon(S.age, `Diplôme : ${f.label}`);
    S.stats.bonheur = clamp(S.stats.bonheur + 12, 0, 100);
    if (f.id === "medecine") S.flags.medecin = true;
    if (f.id === "droit") S.flags.juriste = true;
  } else {
    Engine.journal(`${f.label} : encore ${S.edu.reste} an${S.edu.reste > 1 ? "s" : ""}.`, "");
  }
};

Engine.entreprises = ["Vallois", "Groupe Ternier", "Sodexa", "Maréchal & Fils", "Norlink",
  "Cabinet Delaunay", "Axilor", "Groupe Perret", "Vermont Industries", "Batisse SA",
  "Néolis", "Compagnie Vasseur", "Orbane", "Ateliers Lombard"];

Engine.offresDispo = function () {
  const bonus = S.flags.jobFacile ? 12 : 0;
  return DATA.metiers.filter(m => {
    if (m.flag && !S.flags[m.flag]) return false;
    if (S.edu.niveau < m.niveau) return false;
    for (const k in (m.req || {})) {
      if (S.stats[k] < m.req[k] - bonus) return false;
    }
    if (m.fam === "crime" && !S.flags.reseau) return false;
    if (S.age > 60) return false;
    return true;
  });
};

Engine.lieuJob = function () {
  if (!S.job) return "";
  return S.job.entreprise ? "chez " + S.job.entreprise : "à ton compte";
};

Engine.prendreJob = function (m) {
  const variation = 0.88 + Math.random() * 0.3;
  const experience = 1 + Math.min(0.5, (S.flags.competences || 0) * 0.05);
  S.job = {
    id: m.id, titre: m.titre, fam: m.fam,
    entreprise: m.clubs ? pick(DATA.clubs[m.clubs]) : (m.flag ? null : pick(Engine.entreprises)),
    base: Math.round(m.base * variation * experience * DIFFS[S.diff].revenu),
    grade: 0, annees: 0,
    echelons: m.echelons, stressAn: m.stress, prestige: m.prestige
  };
  S.salaire = S.job.base;
  S.flags.jobFacile = 0;
  const lieu = Engine.lieuJob();
  const nom = Engine.metierNom(m.titre);
  Engine.journal(`${m.flag ? "Tu te lances comme" : "Embauché{e} comme"} ${nom} ${lieu}. ${S.salaire.toLocaleString("fr-FR")} euros par an.`, "big");
  Engine.jalon(S.age, `${nom} ${lieu}`);
};

Engine.jobImmediat = function () {
  const faciles = DATA.metiers.filter(m => m.niveau === 0 && !m.flag);
  Engine.prendreJob(pick(faciles));
};

// embauche sur le meilleur poste actuellement accessible
Engine.embaucher = function () {
  const offres = Engine.offresDispo().filter(m => !m.flag);
  if (!offres.length) { Engine.jobImmediat(); return; }
  offres.sort((a, b) => b.base - a.base);
  Engine.prendreJob(offres[0]);
};

// intitule de metier accorde au personnage
Engine.metierNom = function (t) {
  if (!t || !S || S.genre !== "f") return t;
  return DATA.feminin[t] || t;
};

Engine.titreJob = function () {
  if (!S.job) return null;
  const suffixe = S.job.echelons[S.job.grade];
  return Engine.metierNom(suffixe ? suffixe : S.job.titre);
};

Engine.promotion = function () {
  if (!S.job) return false;
  if (S.job.grade >= S.job.echelons.length - 1) {
    S.salaire = Math.round(S.salaire * 1.06);
    Engine.journal("Plus d'échelon au-dessus. Juste une revalorisation.", "");
    return false;
  }
  S.job.grade++;
  S.salaire = Math.round(S.salaire * (1.18 + Math.random() * 0.12));
  const t = Engine.titreJob();
  Engine.journal(`Promotion : ${t}. ${S.salaire.toLocaleString("fr-FR")} euros par an.`, "good");
  Engine.jalon(S.age, `Promotion : ${t}`);
  S.stress = clamp(S.stress + 8, 0, 100);
  return true;
};

Engine.quitterJob = function (msg) {
  if (!S.job) return;
  Engine.journal(msg || `Tu quittes ton poste de ${Engine.titreJob()}.`, "bad");
  S.flags.dernierSalaire = S.salaire;
  S.job = null;
  S.salaire = 0;
};

Engine.partirRetraite = function () {
  const bonus = 1 + (S.flags.pensionBonus || 0);
  const reference = S.salaire || S.flags.dernierSalaire || 12000;
  S.pension = Math.round(reference * 0.52 * bonus);
  S.job = null;
  S.salaire = 0;
  S.flags.retraite = true;
  S.stress = clamp(S.stress - 40, 0, 100);
  Engine.journal(`Retraite. Pension : ${S.pension.toLocaleString("fr-FR")} euros par an.`, "big");
  Engine.jalon(S.age, "Départ à la retraite");
};

Engine.nouveauCouple = function () {
  const genrePartenaire = chance(0.5) ? "f" : "m";
  const nom = pick(genrePartenaire === "f" ? DATA.prenomsF : DATA.prenomsM);
  const r = Engine.creerRelation("couple", nom, S.age + rnd(-5, 5), rnd(55, 80));
  S.relations.push(r);
  Engine.journal(`Tu es en couple avec ${nom}.`, "good");
  Engine.jalon(S.age, `En couple avec ${nom}`);
  return r;
};

Engine.nouvelAmi = function () {
  const g = chance(0.5) ? "f" : "m";
  const nom = pick(g === "f" ? DATA.prenomsF : DATA.prenomsM);
  const r = Engine.creerRelation("ami", nom, S.age + rnd(-8, 8), rnd(45, 75));
  S.relations.push(r);
  return r;
};

Engine.naissance = function () {
  const g = chance(0.5) ? "f" : "m";
  const nom = pick(g === "f" ? DATA.prenomsF : DATA.prenomsM);
  S.enfants.push({ id:"e" + Math.random().toString(36).slice(2, 7), nom, genre:g, age:0, affection:88, vivant:true });
  Engine.journal(`Naissance de ${nom}.`, "big");
  Engine.jalon(S.age, `Naissance de ${nom}`);
  S.stats.bonheur = clamp(S.stats.bonheur + 14, 0, 100);
  S.stress = clamp(S.stress + 14, 0, 100);
};

Engine.coutVie = function () {
  if (S.age < 18 && !S.flags.autonome) return 0;

  // incompressible : se loger, manger, se deplacer
  let fixe = S.age < 25 ? 7500 : 9000;
  fixe *= (0.75 + S.origine.tier * 0.08);

  const rev = Engine.revenus();
  if (rev < fixe) fixe = Math.max(4500, rev * 0.92);

  const train = Math.max(0, rev - fixe) * 0.72;

  let total = fixe + train;
  total += S.enfants.filter(e => e.age < 22).length * 3800;
  S.biens.forEach(b => total += b.entretien || 0);
  if (S.flags.credit && S.flags.credit.reste > 0) total += S.flags.credit.annuite;
  if (S.flags.fumeur) total += 2200;

  return Math.round(total * (S.diff === "hard" ? 1.12 : S.diff === "easy" ? 0.9 : 1));
};

Engine.revenus = function () {
  let r = 0;
  if (S.job) r += S.salaire;
  if (S.flags.retraite) r += S.pension;
  if (!S.job && !S.flags.retraite && S.age >= 18 && !S.etudiant) r += S.flags.aDejaTravaille ? 7600 : 6300; // allocations
  S.biens.forEach(b => { if (b.rend) r += Math.round(b.prix * b.rend * 0.3); });
  return Math.round(r * DIFFS[S.diff].revenu);
};

Engine.acheterBien = function (b) {
  if (S.argent < b.prix) return "Pas assez d'argent.";
  S.argent -= b.prix;
  S.biens.push(Object.assign({}, b));
  S.stats.bonheur = clamp(S.stats.bonheur + b.bonheur, 0, 100);
  Engine.journal(`Achat : ${b.label}. ${b.desc}`, "good");
  if (b.cat === "immo") Engine.jalon(S.age, `Achat : ${b.label}`);
  if (b.cat === "vehicule") S.flags.vehicule = true;
  return null;
};

Engine.vendreBien = function (i) {
  const b = S.biens[i];
  if (!b) return;
  const valeur = Math.round(b.prix * (0.55 + Math.random() * 0.35));
  S.argent += valeur;
  S.biens.splice(i, 1);
  Engine.journal(`Tu vends ${b.label} pour ${valeur.toLocaleString("fr-FR")} euros.`, "");
};

Engine.anneeSuivante = function () {
  if (!S.vivant) return;
  S.age++;
  S.faitsPrec = S.faits;
  S.faits = {};
  S.pa = S.age < 6 ? 1 : (S.age < 14 ? 2 : 3);
  if (S.flags.prison > 0) { Engine.anneeDetention(); return; }
  const D = DIFFS[S.diff];

  // croissance et usure
  if (S.age <= 17) {
    S.stats.physique = clamp(S.stats.physique + rnd(1, 4), 0, 100);
    S.stats.intel = clamp(S.stats.intel + rnd(1, 3), 0, 100);
    if (S.age >= 12) S.stats.charisme = clamp(S.stats.charisme + rnd(0, 2), 0, 100);
  } else if (S.age >= 30) {
    const usure = ((S.age - 28) / 16) * D.usure;
    S.stats.physique = clamp(S.stats.physique - usure * rnd(1, 2) * 0.6, 0, 100);
    S.stats.sante = clamp(S.stats.sante - usure * 0.8, 0, 100);
    if (S.age >= 38) S.stats.apparence = clamp(S.stats.apparence - usure * 0.45, 0, 100);
  }
  if (S.flags.fumeur) S.stats.sante = clamp(S.stats.sante - 1.6 * D.usure, 0, 100);
  if (S.flags.chronique) S.stats.sante = clamp(S.stats.sante - 1.1, 0, 100);
  if (S.stress > 60) {
    S.stats.sante = clamp(S.stats.sante - (S.stress - 60) * 0.06, 0, 100);
    S.stats.bonheur = clamp(S.stats.bonheur - (S.stress - 60) * 0.09, 0, 100);
  }
  S.stress = clamp(S.stress - 4, 0, 100);

  // le bonheur revient doucement vers un point d'equilibre
  const equilibre = 46 + (S.traits.some(t => t.id === "resilient") ? 10 : 0)
                       - (S.traits.some(t => t.id === "anxieux") ? 10 : 0);
  S.stats.bonheur += (equilibre - S.stats.bonheur) * 0.09;
  S.stats.bonheur = clamp(S.stats.bonheur, 0, 100);

  // ecole
  if (S.age === 6) Engine.journal("Premier jour d'école.", "");
  if (S.age === 11) Engine.journal("Entrée au collège.", "");
  if (S.age === 15 && S.edu.niveau === 0) {
    if (S.stats.intel > 34) { S.edu.niveau = 1; Engine.journal("Brevet obtenu.", "good"); }
    else Engine.journal("Brevet raté. Ça n'a jamais tué personne.", "bad");
  }
  if (S.age === 17 && !S.etudiant && S.edu.niveau < 2) {
    const f = DATA.filieres.find(x => x.id === (S.stats.intel > 50 ? "bac-gen" : "bac-pro"));
    S.edu.filiere = f; S.edu.reste = 1; S.etudiant = true;
    Engine.journal(`Tu es orienté{e} d'office en ${f.label}.`, "");
  }
  if (S.etudiant) Engine.progresserEtudes();

  // travail
  if (S.job) {
    S.job.annees++;
    S.flags.aDejaTravaille = true;
    S.stress = clamp(S.stress + S.job.stressAn * 0.35, 0, 100);
    S.salaire = Math.round(S.salaire * (1.012 + Math.random() * 0.018));
    if (S.job.annees >= 4 && chance(0.13 + S.stats.charisme / 900)) Engine.promotion();
    if (chance(0.02) && S.age > 45) Engine.quitterJob("Ton poste est supprimé.");
  }
  if (S.age >= 67 && !S.flags.retraite && (S.job || S.flags.aDejaTravaille)) Engine.partirRetraite();

  // finances
  const rev = Engine.revenus();
  const cout = Engine.coutVie();
  S.argent += rev - cout;
  if (S.flags.credit && S.flags.credit.reste > 0) S.flags.credit.reste--;
  if (rev || cout) {
    Engine.journal(
      `Bilan de l'année : ${rev.toLocaleString("fr-FR")} euros de revenus, ${cout.toLocaleString("fr-FR")} de dépenses.`,
      rev - cout >= 0 ? "" : "bad"
    );
  }
  if (S.argent < -6000) {
    if (!S.flags.surendette) {
      Engine.journal("Interdit bancaire. Tout devient compliqué.", "bad");
      S.stats.bonheur = clamp(S.stats.bonheur - 12, 0, 100);
      S.flags.surendette = true;
    } else {
      S.stats.bonheur = clamp(S.stats.bonheur - 3, 0, 100);
    }
  } else if (S.flags.surendette && S.argent > 0) {
    Engine.journal("Tu repasses au-dessus de zéro. Ça a pris des années.", "good");
    S.flags.surendette = false;
    S.stats.bonheur = clamp(S.stats.bonheur + 8, 0, 100);
  }

  // relations
  S.relations.forEach(r => {
    r.age++; r.duree++;
    if (r.type === "couple") {
      const derive = (S.stats.bonheur > 55 ? rnd(-2, 4) : rnd(-6, 2)) - (S.stress > 70 ? 3 : 0);
      r.affection = clamp(r.affection + derive, 0, 100);
    } else {
      r.affection = clamp(r.affection + rnd(-4, 2), 0, 100);
    }
  });
  const partenaire = S.relations.find(r => r.type === "couple");
  if (partenaire && partenaire.affection < 12 && chance(0.5)) {
    Engine.journal(`${partenaire.nom} met fin à votre relation.`, "bad");
    Engine.jalon(S.age, `Séparation d'avec ${partenaire.nom}`);
    S.relations = S.relations.filter(r => r !== partenaire);
    S.flags.marie = false;
    S.stats.bonheur = clamp(S.stats.bonheur - 16, 0, 100);
  }
  S.relations.filter(r => r.type === "parent" && r.vivant).forEach(p => {
    const risque = p.age > 92 ? 0.35 : p.age > 82 ? 0.14 : p.age > 72 ? 0.06 : p.age > 62 ? 0.02 : 0.005;
    if (chance(risque)) {
      p.vivant = false;
      Engine.journal(`${p.nom} est mort${p.nom.includes("mère") ? "e" : ""}. ${p.age} ans.`, "bad");
      Engine.jalon(S.age, `Décès de ${p.nom.toLowerCase()}`);
      S.stats.bonheur = clamp(S.stats.bonheur - 22, 0, 100);
      if (chance(0.4)) { const h = rnd(3000, 30000); S.argent += h; Engine.journal(`Héritage : ${h.toLocaleString("fr-FR")} euros.`, ""); }
    }
  });
  S.relations = S.relations.filter(r => r.vivant);
  S.enfants.forEach(e => {
    e.age++;
    if (e.age === 18) Engine.journal(`${e.nom} a dix-huit ans.`, "");
    if (e.age === 22 && chance(0.7)) Engine.journal(`${e.nom} quitte la maison.`, "");
    e.affection = clamp(e.affection + (S.faitsPrec.famille ? 6 : rnd(-3, 2)), 0, 100);
  });

  // micro-evenement d'ambiance
  const flav = FLAVOR.filter(f => S.age >= f.min && S.age <= f.max && !S.vus["f" + f.t]);
  if (flav.length && chance(0.45)) {
    const f = pick(flav);
    S.vus["f" + f.t] = true;
    Engine.journal(f.t, "");
  }

  // mortalite
  if (Engine.testMort()) return;

  // evenements de l'annee
  Engine.remplirFile();
};

// mortalite
Engine.testMort = function () {
  const D = DIFFS[S.diff];
  let p = 0.0004;
  if (S.age > 45) p = 0.0012 * Math.pow(1.085, S.age - 45);
  const facteurSante = 1 + (60 - S.stats.sante) / 55;
  p *= Math.max(0.35, facteurSante) * D.mortalite;
  if (S.flags.sequelles) p *= 1.3;
  if (S.age > 100) p += 0.25;

  if (chance(p)) {
    const causes = S.age < 40
      ? ["un accident de la route", "une rupture d'anévrisme", "une noyade stupide", "un accident du travail"]
      : S.age < 70
      ? ["un infarctus", "un cancer diagnostiqué trop tard", "un AVC", "une chute dans l'escalier"]
      : ["un arrêt cardiaque pendant ton sommeil", "une pneumonie", "la vieillesse, simplement", "une complication après une opération de routine"];
    Engine.mourir(pick(causes));
    return true;
  }

  if (S.stats.sante <= 0) { Engine.mourir("un corps qui a fini par lâcher"); return true; }
  if (S.stats.bonheur <= 2 && S.age > 14 && chance(0.05)) {
    Engine.mourir("un geste que personne n'a vu venir");
    return true;
  }
  return false;
};

Engine.mourir = function (cause) {
  S.vivant = false;
  S.cause = cause;
  Engine.journal(`Tu meurs à ${S.age} ans. Cause : ${cause}.`, "big");
  Engine.jalon(S.age, "Fin");
  Engine.effacerSauvegarde();
};

Engine.eligibles = function () {
  const dedans = S.flags.prison > 0;
  return EVENTS.filter(e => {
    if (!!e.prison !== dedans) return false; // le dehors et le dedans ne se mélangent pas
    if (S.age < e.min || S.age > e.max) return false;
    if (e.once !== false && S.vus[e.id]) return false;
    if (e.cond && !e.cond(S)) return false;
    return true;
  });
};

Engine.remplirFile = function () {
  S.file = [];
  const nb = S.age < 5 ? 0 : (S.age < 12 ? 1 : rnd(1, 2));

  for (let i = 0; i < nb; i++) {
    const pool = Engine.eligibles().filter(e => !S.file.some(f => f.id === e.id));

    const prendreEcrit = pool.length > 0 &&
      (Math.random() < 0.72 || S.age < 18 || S.flags.prison > 0);
    if (prendreEcrit) {
      const e = pondere(pool, "w");
      S.vus[e.id] = true;
      S.file.push(e);
    } else {
      const g = S.flags.prison > 0 ? null : Oracle.generer(S);
      if (g) S.file.push(g);
      else if (pool.length) { const e = pondere(pool, "w"); S.vus[e.id] = true; S.file.push(e); }
    }
  }
};

Engine.evenementCourant = function () {
  while (S.file.length) {
    const e = S.file[0];
    if (e.cond && !e.cond(S)) { S.file.shift(); continue; }
    return e;
  }
  return null;
};

Engine.resoudre = function (indexChoix) {
  const ev = Engine.evenementCourant();
  if (!ev) return null;
  S.file.shift();
  const c = ev.choix[indexChoix];
  if (!c) return null;

  Engine.journal(c.t, "choice");

  let eff = c.eff || {};
  let txt = c.txt || "";
  if (c.res && c.res.length) {
    const r = pondere(c.res, "p");
    eff = Object.assign({}, c.eff || {}, r.eff || {});
    txt = r.txt || txt;
  }
  const deltas = Engine.appliquer(eff);
  const kind = Engine.tonalite(deltas);
  if (txt) Engine.journal(txt, kind, deltas);
  return { texte:txt, deltas };
};

Engine.tonalite = function (d) {
  let somme = 0;
  Engine.stats.forEach(k => { if (d[k]) somme += d[k]; });
  if (d.argent) somme += d.argent > 0 ? 2 : -2;
  return somme > 2 ? "good" : somme < -2 ? "bad" : "";
};

Engine.actions = {
  reviser: {
    label:"Réviser", desc:"Des heures de travail en plus. Ça se paye en fatigue.",
    cond:() => S.etudiant,
    run() { S.faits.reviser = true; S.stats.intel = clamp(S.stats.intel + rnd(3, 6), 0, 100); S.stats.bonheur = clamp(S.stats.bonheur - 3, 0, 100);
      return "Tu bosses sérieusement cette année."; }
  },
  lire: {
    label:"Lire", desc:"Moins spectaculaire que le reste, plus durable.",
    cond:() => S.age >= 7,
    run() { S.stats.intel = clamp(S.stats.intel + rnd(1, 3), 0, 100); S.stats.bonheur = clamp(S.stats.bonheur + 2, 0, 100);
      return "Quelques livres, dont un qui compte."; }
  },
  sport: {
    label:"Faire du sport", desc:"Le corps répond encore. Profites-en.",
    cond:() => S.age >= 6,
    run() {
      const g = S.age < 45 ? rnd(3, 6) : rnd(1, 3);
      S.stats.physique = clamp(S.stats.physique + g, 0, 100);
      S.stats.sante = clamp(S.stats.sante + Math.round(g * 0.8), 0, 100);
      S.stats.apparence = clamp(S.stats.apparence + 1, 0, 100);
      S.stress = clamp(S.stress - 8, 0, 100);
      return "Trois séances par semaine, tenues presque toute l'année.";
    }
  },
  sortir: {
    label:"Sortir", desc:"Coûte de l'argent, rapporte du monde.",
    cond:() => S.age >= 14,
    cout:() => S.age < 18 ? 60 : 500,
    run() {
      const c = S.age < 18 ? 60 : 500;
      S.argent -= c;
      S.stats.bonheur = clamp(S.stats.bonheur + rnd(5, 10), 0, 100);
      S.stats.charisme = clamp(S.stats.charisme + rnd(1, 4), 0, 100);
      S.stress = clamp(S.stress - 10, 0, 100);
      if (chance(0.25)) { const a = Engine.nouvelAmi(); return `Bonne année sociale. Tu rencontres ${a.nom}.`; }
      return "Des soirées, des gens, un peu de légèreté.";
    }
  },
  medecin: {
    label:"Voir un médecin", desc:"Bilan complet et ce qu'il faut derrière.",
    cond:() => S.age >= 10,
    cout:() => 400,
    run() {
      S.argent -= 400;
      const g = rnd(6, 14);
      S.stats.sante = clamp(S.stats.sante + g, 0, 100);
      if (S.flags.fumeur && chance(0.4)) { S.flags.fumeur = false; return "Tu arrêtes de fumer. Cette fois c'est la bonne."; }
      return "Bilan fait, traitements suivis, tout est remis à plat.";
    }
  },
  esthetique: {
    label:"Chirurgie esthétique", desc:"Résultat non garanti.",
    cond:() => S.age >= 20,
    cout:() => 4500,
    run() {
      S.argent -= 4500;
      if (chance(0.75)) { S.stats.apparence = clamp(S.stats.apparence + rnd(8, 18), 0, 100); S.stats.bonheur = clamp(S.stats.bonheur + 6, 0, 100);
        return "Le résultat est bon. On te dit que tu as l'air reposé."; }
      S.stats.apparence = clamp(S.stats.apparence - rnd(6, 14), 0, 100);
      S.stats.bonheur = clamp(S.stats.bonheur - 12, 0, 100);
      return "Raté. Il faudra une reprise, et elle ne réglera pas tout.";
    }
  },
  famille: {
    label:"Passer du temps en famille", desc:"Ce n'est pas mesurable et ça compte quand même.",
    cond:() => S.relations.length > 0 || S.enfants.length > 0,
    run() {
      S.faits.famille = true;
      S.relations.forEach(r => r.affection = clamp(r.affection + rnd(4, 9), 0, 100));
      S.enfants.forEach(e => e.affection = clamp(e.affection + rnd(4, 9), 0, 100));
      S.stats.bonheur = clamp(S.stats.bonheur + 5, 0, 100);
      return "Des repas, des appels, des trajets. Personne ne le remarque sauf eux.";
    }
  },
  bosser: {
    label:"Se donner à fond au travail", desc:"Monte les chances de promotion, use le reste.",
    cond:() => !!S.job,
    run() {
      S.stress = clamp(S.stress + 14, 0, 100);
      S.stats.bonheur = clamp(S.stats.bonheur - 4, 0, 100);
      if (chance(0.34)) { Engine.promotion(); return "Le travail fourni est vu et récompensé."; }
      S.salaire = Math.round(S.salaire * 1.03);
      return "Beaucoup d'heures. Une petite reconnaissance.";
    }
  },
  demissionner: {
    label:"Démissionner", desc:"Sans rien derrière.",
    cond:() => !!S.job,
    run() { Engine.quitterJob("Tu démissionnes."); S.stress = clamp(S.stress - 30, 0, 100); S.stats.bonheur = clamp(S.stats.bonheur + 6, 0, 100);
      return "Le soulagement dure environ six semaines."; }
  },
  loto: {
    label:"Jouer au loto", desc:"L'espérance de gain est mauvaise. Tu le sais.",
    cond:() => S.age >= 18,
    cout:() => 200,
    run() {
      S.argent -= 200;
      const r = Math.random();
      if (r < 0.00004) { S.argent += 2000000; Engine.jalon(S.age, "Gagnant{e} au loto"); return "Deux millions d'euros. Ta vie vient de se couper en deux."; }
      if (r < 0.004) { S.argent += 12000; return "Douze mille euros. Tu n'y croyais plus."; }
      if (r < 0.09) { S.argent += 300; return "Trois cents euros. Rentabilisé, à peine."; }
      return "Rien, comme les autres années.";
    }
  },
  bourse: {
    label:"Placer en bourse", desc:"Sur un an c'est un pari, sur vingt c'est une méthode.",
    cond:() => S.age >= 18 && S.argent > 2000,
    run() {
      const mise = Math.round(S.argent * 0.4);
      S.argent -= mise;
      const perf = 0.74 + Math.random() * 0.62;
      const retour = Math.round(mise * perf);
      S.argent += retour;
      const d = retour - mise;
      return d >= 0
        ? `Tu places ${mise.toLocaleString("fr-FR")} euros et tu en récupères ${retour.toLocaleString("fr-FR")}.`
        : `Tu places ${mise.toLocaleString("fr-FR")} euros et tu en reperds ${Math.abs(d).toLocaleString("fr-FR")}.`;
    }
  },
  illegal: {
    label:"Gagner de l'argent illégalement", desc:"Rapporte vite. Coûte cher quand ça tourne mal.",
    cond:() => S.age >= 15,
    run() {
      const gain = rnd(1500, 9000);
      const risque = 0.24 - S.stats.intel / 700;
      if (chance(risque)) {
        S.flags.casier = true;
        S.stats.bonheur = clamp(S.stats.bonheur - 14, 0, 100);
        if (S.job && chance(0.6)) Engine.quitterJob("Ton employeur apprend l'affaire et te licencie.");
        if (chance(0.35)) {
          const ans = rnd(1, 3);
          Engine.emprisonner(ans);
          return `Interpellé{e}. ${ans} an${ans > 1 ? "s" : ""} ferme.`;
        }
        S.argent -= 3000;
        return "Garde à vue, amende, casier. Tu t'en sors de justesse.";
      }
      S.argent += gain;
      S.flags.reseau = true;
      return `${gain.toLocaleString("fr-FR")} euros, sans facture et sans témoin.`;
    }
  },
  rencontrer: {
    label:"Chercher quelqu'un", desc:"Applications, sorties, présentations d'amis.",
    cond:() => S.age >= 16 && !S.relations.some(r => r.type === "couple"),
    run() {
      const p = 0.28 + S.stats.charisme / 260 + S.stats.apparence / 400;
      if (chance(p)) { const r = Engine.nouveauCouple(); return `Après quelques essais, ça accroche avec ${r.nom}.`; }
      S.stats.bonheur = clamp(S.stats.bonheur - 4, 0, 100);
      return "Des rendez-vous qui ne mènent à rien. C'est fatigant.";
    }
  },
  enfant: {
    label:"Essayer d'avoir un enfant", desc:"Change tout, dans les deux sens.",
    cond:() => S.relations.some(r => r.type === "couple") && S.age >= 20 && S.age <= 46 && S.enfants.length < 5,
    run() {
      const p = S.age < 35 ? 0.72 : S.age < 41 ? 0.42 : 0.16;
      if (chance(p)) { Engine.naissance(); return "L'année se termine autrement que prévu."; }
      S.stats.bonheur = clamp(S.stats.bonheur - 6, 0, 100);
      return "Ça ne vient pas. Encore.";
    }
  },
  marier: {
    label:"Se marier", desc:"Une fête, des papiers, et un engagement.",
    cond:() => !S.flags.marie && S.relations.some(r => r.type === "couple" && r.affection > 58) && S.argent > 4000,
    run() {
      S.argent -= 4000;
      S.flags.marie = true;
      const c = S.relations.find(r => r.type === "couple");
      c.affection = clamp(c.affection + 12, 0, 100);
      S.stats.bonheur = clamp(S.stats.bonheur + 18, 0, 100);
      Engine.jalon(S.age, `Mariage avec ${c.nom}`);
      return `Mariage avec ${c.nom}. Quatre-vingts personnes et un discours trop long.`;
    }
  },
  therapie: {
    label:"Voir un psy", desc:"Cher, lent, et la seule chose qui marche vraiment sur certains sujets.",
    cond:() => S.age >= 12,
    cout:() => 900,
    run() {
      S.argent -= 900;
      S.stats.bonheur = clamp(S.stats.bonheur + rnd(10, 18), 0, 100);
      S.stress = clamp(S.stress - 22, 0, 100);
      if (S.traits.some(t => t.id === "anxieux") && chance(0.3)) {
        S.traits = S.traits.filter(t => t.id !== "anxieux");
        S.stats.bonheur = clamp(S.stats.bonheur + 8, 0, 100);
        return "Après deux ans, l'angoisse de fond n'est plus le décor par défaut.";
      }
      return "Une heure par semaine à démonter des mécanismes que tu croyais être ta personnalité.";
    }
  },
  seFormer: {
    label:"Se former", desc:"Une compétence de plus. Ça se voit au moment des augmentations.",
    cond:() => S.age >= 16,
    cout:() => 1200,
    run() {
      S.argent -= 1200;
      S.stats.intel = clamp(S.stats.intel + rnd(3, 6), 0, 100);
      S.flags.competences = (S.flags.competences || 0) + 1;
      if (S.job) S.salaire = Math.round(S.salaire * 1.04);
      return "Des soirées et des week-ends. Personne ne le remarque avant deux ans.";
    }
  },
  benevolat: {
    label:"S'engager quelque part", desc:"Une association, un club, une cause. Ça remplit ce que l'argent ne remplit pas.",
    cond:() => S.age >= 14,
    run() {
      S.stats.bonheur = clamp(S.stats.bonheur + rnd(5, 10), 0, 100);
      S.stats.charisme = clamp(S.stats.charisme + rnd(2, 5), 0, 100);
      if (chance(0.3)) { const a = Engine.nouvelAmi(); return `Tu donnes du temps et tu rencontres ${a.nom}.`; }
      return "Tu donnes du temps à quelque chose qui te dépasse. Ça fait plus d'effet que prévu.";
    }
  },
  arreterFumer: {
    label:"Arrêter de fumer", desc:"Difficile la première fois. Et la troisième.",
    cond:() => !!S.flags.fumeur,
    run() {
      if (chance(0.45 + S.stats.intel / 400)) {
        S.flags.fumeur = false;
        S.stats.sante = clamp(S.stats.sante + 8, 0, 100);
        S.stats.bonheur = clamp(S.stats.bonheur - 4, 0, 100);
        return "Trois semaines infernales puis plus rien. Tu as arrêté.";
      }
      S.stats.bonheur = clamp(S.stats.bonheur - 5, 0, 100);
      return "Six jours. Tu recommences un soir sans réfléchir.";
    }
  },
  voyage: {
    label:"Partir en voyage", desc:"Le seul achat qui rapporte encore vingt ans plus tard.",
    cond:() => S.age >= 18,
    cout:() => 1800,
    run() {
      S.argent -= 1800;
      S.stats.bonheur = clamp(S.stats.bonheur + rnd(10, 18), 0, 100);
      S.stats.intel = clamp(S.stats.intel + rnd(1, 4), 0, 100);
      S.stats.charisme = clamp(S.stats.charisme + rnd(1, 3), 0, 100);
      S.stress = clamp(S.stress - 16, 0, 100);
      return "Trois semaines ailleurs. Tu reviens avec des idées que tu n'avais pas en partant.";
    }
  },
  augmentation: {
    label:"Demander une augmentation", desc:"Le pire qui puisse arriver est un non.",
    cond:() => !!S.job && !!S.job.entreprise && S.job.annees >= 1 &&
               S.age - (S.flags.derniereDemande !== undefined ? S.flags.derniereDemande : -99) >= 3,
    run() {
      S.flags.derniereDemande = S.age;
      const p = 0.22 + S.stats.charisme / 340 + Math.min(0.15, S.job.annees * 0.02)
              + Math.min(0.12, (S.flags.competences || 0) * 0.03);
      if (chance(p)) {
        const g = 0.05 + Math.random() * 0.08;
        S.salaire = Math.round(S.salaire * (1 + g));
        S.stats.bonheur = clamp(S.stats.bonheur + 8, 0, 100);
        return `Accordée. ${Math.round(g * 100)} pour cent de plus, soit ${S.salaire.toLocaleString("fr-FR")} euros par an.`;
      }
      S.stats.bonheur = clamp(S.stats.bonheur - 6, 0, 100);
      return "Refusée. On te parle de contexte, de gel des salaires, et du prochain exercice.";
    }
  },
  parloir: {
    label:"Demander des parloirs", desc:"Garder un lien avec le dehors coûte de l'énergie et en rapporte.",
    cond:() => S.flags.prison > 0 && S.relations.length > 0,
    run() {
      S.faits.parloir = true;
      S.relations.forEach(r => r.affection = clamp(r.affection + 6, 0, 100));
      S.stats.bonheur = clamp(S.stats.bonheur + 8, 0, 100);
      return "Quarante-cinq minutes par semaine. C'est ce qui découpe le temps.";
    }
  },
  rompre: {
    label:"Rompre", desc:"Autant le faire proprement.",
    cond:() => S.relations.some(r => r.type === "couple"),
    run() {
      const c = S.relations.find(r => r.type === "couple");
      S.relations = S.relations.filter(r => r !== c);
      S.flags.marie = false;
      S.stats.bonheur = clamp(S.stats.bonheur - 12, 0, 100);
      Engine.jalon(S.age, `Rupture avec ${c.nom}`);
      return `C'est fini avec ${c.nom}. Il faudra encore partager des affaires pendant des mois.`;
    }
  }
};

Engine.actionsDetention = ["lire", "sport", "seFormer", "parloir"];

Engine.peutAgir = function (cle) {
  const a = Engine.actions[cle];
  if (!a) return false;
  if (S.flags.prison > 0 && Engine.actionsDetention.indexOf(cle) === -1) return false;
  if (S.pa <= 0) return false;
  if (S.faits[cle]) return false;
  if (a.cond && !a.cond()) return false;
  if (a.cout && S.argent < a.cout()) return false;
  return true;
};

Engine.agir = function (cle) {
  if (!Engine.peutAgir(cle)) return null;
  const a = Engine.actions[cle];
  S.pa--;
  S.faits[cle] = true;
  const txt = a.run();
  const j = Engine.journal(txt, "");
  return txt;
};

// Entrer en detention coute le poste et les etudes en cours, toujours.
Engine.emprisonner = function (ans) {
  S.flags.prison = (S.flags.prison || 0) + ans;
  S.flags.casier = true;
  if (S.job) Engine.quitterJob("Ta condamnation te coûte ton poste.");
  if (S.etudiant) {
    Engine.journal(`Tes études s'arrêtent là.`, "bad");
    S.etudiant = false; S.edu.filiere = null; S.edu.reste = 0;
  }
  Engine.jalon(S.age, `Condamné{e} à ${ans} an${ans > 1 ? "s" : ""} ferme`);
};

Engine.anneeDetention = function () {
  S.pa = 2;

  S.stats.bonheur = clamp(S.stats.bonheur - 9, 0, 100);
  S.stats.sante = clamp(S.stats.sante - 3, 0, 100);
  S.stats.charisme = clamp(S.stats.charisme - 2, 0, 100);
  S.stats.physique = clamp(S.stats.physique + 2, 0, 100);
  S.stress = clamp(S.stress + 6, 0, 100);

  S.relations.forEach(r => {
    r.age++; r.duree++;
    r.affection = clamp(r.affection - (S.faitsPrec.parloir ? 2 : 9), 0, 100);
  });
  S.enfants.forEach(e => { e.age++; e.affection = clamp(e.affection - 7, 0, 100); });

  const partenaire = S.relations.find(r => r.type === "couple");
  if (partenaire && partenaire.affection < 20 && chance(0.4)) {
    Engine.journal(`${partenaire.nom} ne viendra plus. La lettre est arrivée un mardi.`, "bad");
    S.relations = S.relations.filter(r => r !== partenaire);
    S.flags.marie = false;
    S.stats.bonheur = clamp(S.stats.bonheur - 14, 0, 100);
  }

  // aucun revenu, mais ce qui t'appartient continue de coûter
  let charges = 0;
  S.biens.forEach(b => charges += b.entretien || 0);
  if (S.flags.credit && S.flags.credit.reste > 0) {
    charges += S.flags.credit.annuite;
    S.flags.credit.reste--;
  }
  if (charges) {
    S.argent -= charges;
    Engine.journal(`${charges.toLocaleString("fr-FR")} euros de charges qui tombent pendant que tu es dedans.`, "bad");
  }

  if (Engine.testMort()) return;

  Engine.remplirFile();

  S.flags.prison--;
  if (S.flags.prison <= 0) {
    S.flags.prison = 0;
    Engine.journal("Libéré{e}. Tu sors avec un sac, un casier et un trou dans ton parcours.", "big");
    Engine.jalon(S.age, "Sortie de détention");
    S.stats.bonheur = clamp(S.stats.bonheur + 12, 0, 100);
  } else {
    Engine.journal(`Encore ${S.flags.prison} an${S.flags.prison > 1 ? "s" : ""} à purger.`, "bad");
  }
};

Engine.score = function () {
  const bonheurMoyen = S.stats.bonheur;
  const patrimoine = S.argent + S.biens.reduce((t, b) => t + b.prix * 0.7, 0);
  const carriere = S.job ? S.job.prestige * 8 + S.job.grade * 6 : (S.flags.retraite ? 30 : 8);
  const liens = S.relations.reduce((t, r) => t + r.affection, 0) / 100
              + S.enfants.reduce((t, e) => t + e.affection, 0) / 100;

  const brut =
      bonheurMoyen * 3.2
    + Math.min(220, Math.log10(Math.max(1, patrimoine)) * 42)
    + carriere * 2.2
    + Math.min(140, liens * 26)
    + Math.min(120, S.age * 1.25)
    + S.edu.niveau * 12
    + S.jalons.length * 3;

  return Math.round(clamp(brut / 10, 0, 999));
};

Engine.mention = function (sc) {
  if (sc >= 120) return "Une vie hors norme";
  if (sc >= 100) return "Une très belle vie";
  if (sc >= 82)  return "Une vie réussie";
  if (sc >= 66)  return "Une vie correcte";
  if (sc >= 50)  return "Une vie ordinaire";
  if (sc >= 35)  return "Une vie difficile";
  return "Une vie qu'on préfère oublier";
};

Engine.sauver = function () {
  if (!S || !S.vivant) return;
  try {
    const copie = JSON.parse(JSON.stringify(S));
    copie.file = []; // les evenements contiennent des fonctions
    copie.edu = { niveau:S.edu.niveau, filiereId:S.edu.filiere ? S.edu.filiere.id : null,
                  reste:S.edu.reste, echecs:S.edu.echecs };
    localStorage.setItem(CLE_SAUVEGARDE, JSON.stringify(copie));
  } catch (e) { /* stockage indisponible, on joue sans */ }
};

Engine.charger = function () {
  try {
    const brut = localStorage.getItem(CLE_SAUVEGARDE);
    if (!brut) return false;
    const o = JSON.parse(brut);
    if (!o || o.v !== 1) return false;
    o.edu = {
      niveau:o.edu.niveau,
      filiere:o.edu.filiereId ? DATA.filieres.find(f => f.id === o.edu.filiereId) : null,
      reste:o.edu.reste, echecs:o.edu.echecs || 0
    };
    o.traits = o.traits.map(t => DATA.traits.find(x => x.id === t.id) || t);
    o.faits = o.faits || {};
    o.faitsPrec = o.faitsPrec || {};
    o.file = [];
    S = o;
    Engine.remplirFile();
    return true;
  } catch (e) { return false; }
};

Engine.aSauvegarde = function () {
  try { return !!localStorage.getItem(CLE_SAUVEGARDE); } catch (e) { return false; }
};
Engine.effacerSauvegarde = function () {
  try { localStorage.removeItem(CLE_SAUVEGARDE); } catch (e) {}
};

Engine.etat = () => S;
