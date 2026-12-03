const UI = {};
const $ = id => document.getElementById(id);

let naissanceCourante = null;
let genreChoisi = "f";
let diffChoisie = "normal";
let indexLogRendu = 0;
let dernierAgeRendu = -1;

const euro = n => Math.round(n).toLocaleString("fr-FR") + " €";

// ecrans
UI.ecran = function (id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  $(id).classList.add("active");
};

// creation
UI.nouvelleNaissance = function () {
  naissanceCourante = Engine.tirerNaissance();
  UI.rendreNaissance();
};

UI.rendreNaissance = function () {
  const n = naissanceCourante;
  if (!n) return;
  $("birth-preview").innerHTML = Engine.accorder(`
    <h4>${n.origine.ville}, ${n.origine.pays}</h4>
    <div class="origin">${n.famille.label}</div>
    <div class="desc">${n.origine.note}<br>${n.famille.note}</div>
    <div class="birth-traits">
      ${n.traits.map(t => `<span class="tag ${t.bon ? "good" : "bad"}">${t.label}</span>`).join("")}
    </div>`, genreChoisi);
};

const HINTS = {
  easy:"Tu vieillis moins vite et l'argent rentre plus facilement.",
  normal:"Le monde ne te fait pas de cadeau, mais il ne t'en veut pas non plus.",
  hard:"Salaires plus bas, corps plus fragile, et la mort qui ne prévient pas."
};

UI.initCreation = function () {
  $("gender-chips").addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    $("gender-chips").querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    b.classList.add("active");
    genreChoisi = b.dataset.gender;
    UI.rendreNaissance();
  });
  $("diff-chips").addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    $("diff-chips").querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    b.classList.add("active");
    diffChoisie = b.dataset.diff;
    $("diff-hint").textContent = HINTS[diffChoisie];
  });
  $("btn-reroll-birth").addEventListener("click", UI.nouvelleNaissance);
  $("btn-reroll-name").addEventListener("click", () => {
    const g = genreChoisi === "x" ? (Math.random() < 0.5 ? "f" : "m") : genreChoisi;
    $("input-name").value = (g === "f" ? DATA.prenomsF : DATA.prenomsM)[
      Math.floor(Math.random() * DATA.prenomsF.length)];
  });
  $("btn-back-title").addEventListener("click", () => UI.ecran("screen-title"));
  $("btn-start").addEventListener("click", () => {
    Engine.nouvelleVie({
      naissance: naissanceCourante,
      genre: genreChoisi,
      prenom: $("input-name").value,
      diff: diffChoisie
    });
    indexLogRendu = 0; dernierAgeRendu = -1;
    $("feed").innerHTML = "";
    UI.ecran("screen-game");
    UI.sync();
  });
};

// HUD
const COULEURS = {
  sante:"#5fbf7a", intel:"#5b8dd9", charisme:"#c77dd9",
  physique:"#d98b4a", apparence:"#d9a441", bonheur:"#e8d16a"
};

UI.renderHUD = function () {
  const S = Engine.etat();
  $("hud-name").textContent = `${S.prenom} ${S.nom}`;

  let sub = `${S.age} an${S.age > 1 ? "s" : ""} · ${S.origine.ville}`;
  if (S.etudiant && S.edu.filiere) sub += ` · ${S.edu.filiere.label}`;
  else if (S.edu.niveau > 0 && !S.job) sub += ` · ${DATA.niveauxLabel[S.edu.niveau]}`;
  $("hud-sub").textContent = sub;

  $("bars").innerHTML = Engine.stats.map(k => {
    const v = Math.round(S.stats[k]);
    return `<div class="bar">
      <div class="bar-head"><span>${Engine.statLabels[k]}</span><span>${v}</span></div>
      <div class="bar-track"><div class="bar-fill" style="width:${v}%;background:${COULEURS[k]}"></div></div>
    </div>`;
  }).join("");

  $("hud-money").textContent = euro(S.argent);
  $("hud-money").style.color = S.argent < 0 ? "var(--bad)" : "var(--gold)";

  let droite;
  if (S.flags.prison > 0) droite = `En détention · ${S.flags.prison} an${S.flags.prison > 1 ? "s" : ""}`;
  else if (S.job) droite = `${Engine.titreJob()} · ${euro(S.salaire)}/an`;
  else if (S.flags.retraite) droite = `Retraité{e} · ${euro(S.pension)}/an`;
  else if (S.etudiant) droite = "Étudiant{e}";
  else if (S.age < 16) droite = S.genre === "f" ? "Écolière" : "Écolier";
  else droite = "Sans emploi";
  $("hud-job").textContent = Engine.accorder(`${droite}  ·  ${S.pa} action${S.pa > 1 ? "s" : ""}`);
};

// feed
UI.renderFeed = function () {
  const S = Engine.etat();
  const feed = $("feed");
  for (; indexLogRendu < S.log.length; indexLogRendu++) {
    const l = S.log[indexLogRendu];
    if (l.age !== dernierAgeRendu) {
      dernierAgeRendu = l.age;
      const sep = document.createElement("div");
      sep.className = "year-sep";
      sep.innerHTML = `<span>${l.age === 0 ? "Naissance" : l.age + " ans"}</span>`;
      feed.appendChild(sep);
    }
    const d = document.createElement("div");
    d.className = "entry " + (l.kind || "");
    d.innerHTML = UI.echapper(l.texte) + UI.deltasHTML(l.deltas);
    feed.appendChild(d);
  }
  feed.scrollTop = feed.scrollHeight;
};

UI.echapper = t => Engine.accorder(String(t))
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

UI.deltasHTML = function (d) {
  if (!d) return "";
  const parts = [];
  Engine.stats.forEach(k => {
    if (d[k]) parts.push(`<span class="${d[k] > 0 ? "up" : "down"}">${Engine.statLabels[k]} ${d[k] > 0 ? "+" : ""}${d[k]}</span>`);
  });
  if (d.argent) parts.push(`<span class="${d.argent > 0 ? "up" : "down"}">${d.argent > 0 ? "+" : ""}${euro(d.argent)}</span>`);
  if (d.salaire) parts.push(`<span class="up">salaire +${Math.round(d.salaire * 100)}%</span>`);
  return parts.length ? `<span class="delta">${parts.join("  ")}</span>` : "";
};

// carte evenement
UI.renderEvenement = function () {
  const S = Engine.etat();
  const dock = $("event-dock");
  const ev = Engine.evenementCourant();
  dock.innerHTML = "";
  if (!ev) { $("btn-ageup").disabled = false; return; }
  $("btn-ageup").disabled = true;

  const texte = typeof ev.texte === "function" ? ev.texte(S) : ev.texte;
  const card = document.createElement("div");
  card.className = "event-card";
  card.innerHTML = `
    <div class="ev-title">${UI.echapper(ev.titre || "Un moment")}</div>
    <div class="ev-text">${UI.echapper(texte)}</div>
    <div class="ev-choices"></div>`;

  const zone = card.querySelector(".ev-choices");
  ev.choix.forEach((c, i) => {
    const b = document.createElement("button");
    b.className = "ev-choice";
    let bloque = false, raison = "";

    if (c.cond && !c.cond(S)) { bloque = true; raison = "Tu n'as pas ce qu'il faut pour ça."; }
    if (c.req && c.req.argent !== undefined && S.argent < c.req.argent) {
      bloque = true; raison = `Il te faudrait ${euro(c.req.argent)}.`;
    }

    b.innerHTML = UI.echapper(c.t) + (bloque ? `<span class="cost">${raison}</span>`
                                             : (c.sub ? `<span class="cost">${UI.echapper(c.sub)}</span>` : ""));
    if (bloque) b.classList.add("locked");
    else b.addEventListener("click", () => { Engine.resoudre(i); UI.sync(); });
    zone.appendChild(b);
  });

  dock.appendChild(card);
};

// synchro generale
UI.sync = function () {
  const S = Engine.etat();
  UI.renderHUD();
  UI.renderFeed();

  if (!S.vivant) { UI.fin(); return; }

  UI.renderEvenement();
  Engine.sauver();
  if ($("sheet-backdrop").classList.contains("open") && UI.panneauOuvert) {
    UI.ouvrirPanneau(UI.panneauOuvert, true);
  }
};

// panneaux
UI.panneauOuvert = null;

UI.ouvrirPanneau = function (nom, silencieux) {
  UI.panneauOuvert = nom;
  const S = Engine.etat();
  const titres = { ecole:"Études", travail:"Travail", relations:"Relations", activites:"Activités", argent:"Argent" };
  $("sheet-title").textContent = titres[nom] || nom;
  $("sheet-body").innerHTML = Engine.accorder(UI["panneau_" + nom](S));
  if (!silencieux) $("sheet-backdrop").classList.add("open");
  UI.brancherPanneau();
};

UI.fermerPanneau = function () {
  $("sheet-backdrop").classList.remove("open");
  UI.panneauOuvert = null;
};

// bouton d'action generique
UI.boutonAction = function (cle) {
  const a = Engine.actions[cle];
  if (!a || (a.cond && !a.cond())) return "";
  // en cellule on n'affiche pas ce qui n'est pas atteignable depuis l'intérieur
  if (Engine.etat().flags.prison > 0 && Engine.actionsDetention.indexOf(cle) === -1) return "";
  const dispo = Engine.peutAgir(cle);
  const cout = a.cout ? a.cout() : 0;
  let raison = "";
  if (!dispo) {
    if (Engine.etat().faits[cle]) raison = "Déjà fait cette année";
    else if (Engine.etat().pa <= 0) raison = "Plus d'action cette année";
    else if (cout && Engine.etat().argent < cout) raison = "Trop cher";
  }
  return `<button class="opt ${dispo ? "" : "locked"}" data-action="${cle}" ${dispo ? "" : "disabled"}>
    <div class="opt-title"><span>${a.label}</span>${cout ? `<span class="opt-price">${euro(cout)}</span>` : ""}</div>
    <div class="opt-desc">${raison || a.desc}</div>
  </button>`;
};

// Etudes
UI.panneau_ecole = function (S) {
  let h = "";
  if (S.flags.prison > 0) {
    return `<div class="sheet-note">En détention. Il reste ${S.flags.prison} an${S.flags.prison > 1 ? "s" : ""}.
      Les seules choses qui font passer le temps sont dans ta tête.</div>`
      + UI.boutonAction("lire") + UI.boutonAction("seFormer");
  }
  if (S.etudiant && S.edu.filiere) {
    h += `<div class="sheet-note">En cours : <b>${S.edu.filiere.label}</b>. Il reste ${S.edu.reste} an${S.edu.reste > 1 ? "s" : ""}.
      Ton niveau actuel : ${DATA.niveauxLabel[S.edu.niveau]}.</div>`;
  } else {
    h += `<div class="sheet-note">Niveau actuel : <b>${DATA.niveauxLabel[S.edu.niveau]}</b>.</div>`;
    const dispo = Engine.filieresDispo();
    if (dispo.length) {
      h += `<div class="group-label">S'inscrire</div>`;
      dispo.forEach(f => {
        const ok = S.stats.intel >= (f.reqIntel || 0) && S.argent >= f.cout;
        const manque = S.stats.intel < (f.reqIntel || 0)
          ? `Demande ${f.reqIntel} d'intelligence (tu as ${Math.round(S.stats.intel)})`
          : (S.argent < f.cout ? `Il te faudrait ${euro(f.cout)}` : "");
        h += `<button class="opt ${ok ? "" : "locked"}" data-filiere="${f.id}" ${ok ? "" : "disabled"}>
          <div class="opt-title"><span>${f.label}</span>${f.cout ? `<span class="opt-price">${euro(f.cout)}</span>` : ""}</div>
          <div class="opt-desc">${f.duree} an${f.duree > 1 ? "s" : ""}. ${f.desc}${manque ? `<br><b>${manque}</b>` : ""}</div>
        </button>`;
      });
    } else if (S.age < 15) {
      h += `<div class="sheet-empty">Tu es encore à l'école. Les vrais choix arrivent vers quinze ans.</div>`;
    } else {
      h += `<div class="sheet-empty">Plus rien à faire de ce côté. Tu es allé au bout de ce qui t'était accessible.</div>`;
    }
  }
  h += `<div class="group-label">Cette année</div>`;
  h += UI.boutonAction("reviser") + UI.boutonAction("lire") + UI.boutonAction("seFormer");
  return h;
};

// Travail
UI.panneau_travail = function (S) {
  let h = "";
  if (S.flags.prison > 0) {
    return `<div class="sheet-empty">Tu es en détention.<br>
      Le travail attendra ta sortie, dans ${S.flags.prison} an${S.flags.prison > 1 ? "s" : ""}.</div>`;
  }
  if (S.flags.retraite) {
    return `<div class="sheet-empty">Tu es à la retraite. Pension de ${euro(S.pension)} par an.<br>
      C'était long et maintenant c'est fini.</div>`;
  }
  if (S.job) {
    h += `<div class="sheet-note">
      <b>${Engine.titreJob()}</b> ${Engine.lieuJob()}<br>
      ${euro(S.salaire)} par an · ${S.job.annees} an${S.job.annees > 1 ? "s" : ""} d'ancienneté ·
      échelon ${S.job.grade + 1}/${S.job.echelons.length}<br>
      Stress : ${Math.round(S.stress)} / 100
    </div>`;
    h += UI.boutonAction("bosser") + UI.boutonAction("augmentation") + UI.boutonAction("demissionner");
    if (S.age >= 62) h += `<button class="opt" data-retraite="1">
      <div class="opt-title"><span>Partir à la retraite</span></div>
      <div class="opt-desc">Pension estimée : ${euro(Math.round(S.salaire * 0.52))} par an.</div></button>`;
  } else {
    const offres = Engine.offresDispo();
    if (S.age < 16) {
      h += `<div class="sheet-empty">Tu es trop jeune pour travailler.</div>`;
    } else if (!offres.length) {
      h += `<div class="sheet-empty">Aucune offre ne correspond à ton profil.<br>
        Il faudrait des études, de l'expérience, ou revoir tes critères.</div>`;
    } else {
      h += `<div class="sheet-note">Offres accessibles avec ton profil (${DATA.niveauxLabel[S.edu.niveau]}).</div>`;
      offres.slice(0, 14).forEach(m => {
        h += `<button class="opt" data-metier="${m.id}">
          <div class="opt-title"><span>${Engine.metierNom(m.titre)}</span><span class="opt-price">${euro(m.base)}/an</span></div>
          <div class="opt-desc">${DATA.niveauxLabel[m.niveau]} · stress ${m.stress}/40</div>
        </button>`;
      });
    }
  }
  return h;
};

// Relations
UI.panneau_relations = function (S) {
  let h = "";
  const carte = (nom, meta, aff) => `
    <div class="rel-card">
      <div class="rel-av">${UI.echapper(nom.replace(/^(Ta|Ton) /, "").charAt(0).toUpperCase())}</div>
      <div class="rel-info">
        <div class="rel-name">${UI.echapper(nom)}</div>
        <div class="rel-meta">${meta}</div>
        <div class="rel-bar"><i style="width:${aff}%;background:${aff > 55 ? "var(--good)" : aff > 25 ? "var(--gold)" : "var(--bad)"}"></i></div>
      </div>
    </div>`;

  const couple = S.relations.find(r => r.type === "couple");
  if (couple) {
    h += `<div class="group-label">Couple</div>`;
    h += carte(couple.nom, `${couple.age} ans · ${couple.duree} an${couple.duree > 1 ? "s" : ""} ensemble${S.flags.marie ? " · marié{e}" : ""}`, couple.affection);
  }
  if (S.enfants.length) {
    h += `<div class="group-label">Enfants</div>`;
    S.enfants.forEach(e => h += carte(e.nom, `${e.age} an${e.age > 1 ? "s" : ""}`, e.affection));
  }
  const autres = S.relations.filter(r => r.type !== "couple");
  if (autres.length) {
    h += `<div class="group-label">Proches</div>`;
    autres.forEach(r => h += carte(r.nom, `${r.age} ans · ${r.type === "parent" ? "parent" : r.type === "fratrie" ? "fratrie" : "ami"}`, r.affection));
  }
  if (!couple && !autres.length && !S.enfants.length) {
    h += `<div class="sheet-empty">Personne. Ça arrive, et ça se répare.</div>`;
  }

  h += `<div class="group-label">Cette année</div>`;
  ["famille", "rencontrer", "marier", "enfant", "rompre"].forEach(a => h += UI.boutonAction(a));
  return h;
};

// Activites
UI.panneau_activites = function (S) {
  let h = `<div class="sheet-note">Il te reste <b>${S.pa}</b> action${S.pa > 1 ? "s" : ""} avant l'année suivante.`;
  if (S.flags.prison > 0) h += `<br><b>En détention : ${S.flags.prison} an${S.flags.prison > 1 ? "s" : ""} restant${S.flags.prison > 1 ? "s" : ""}.</b>`;
  h += `</div>`;

  const corps = ["sport", "medecin", "arreterFumer", "esthetique"];
  const tete = ["lire", "therapie", "seFormer"];
  const monde = ["sortir", "voyage", "benevolat", "parloir", "illegal"];

  const bloc = (titre, cles) => {
    const inner = cles.map(c => UI.boutonAction(c)).join("");
    return inner ? `<div class="group-label">${titre}</div>${inner}` : "";
  };

  const tout = bloc("Le corps", corps) + bloc("La tête", tete) + bloc("Le reste", monde);
  h += tout || `<div class="sheet-empty">Rien à faire à ton âge.</div>`;
  return h;
};

// Argent
UI.panneau_argent = function (S) {
  const rev = Engine.revenus(), cout = Engine.coutVie();
  let h = `<div class="sheet-note">
    Solde : <b>${euro(S.argent)}</b><br>
    Revenus annuels : ${euro(rev)} · Dépenses : ${euro(cout)}<br>
    Balance : <b style="color:${rev - cout >= 0 ? "var(--good)" : "var(--bad)"}">${euro(rev - cout)}</b> par an
  </div>`;

  if (S.biens.length) {
    h += `<div class="group-label">Ce que tu possèdes</div>`;
    S.biens.forEach((b, i) => {
      h += `<button class="opt" data-vendre="${i}">
        <div class="opt-title"><span>${b.label}</span><span class="opt-price">vendre</span></div>
        <div class="opt-desc">Entretien : ${euro(b.entretien)} par an</div>
      </button>`;
    });
  }

  if (S.age >= 18) {
    h += `<div class="group-label">Acheter</div>`;
    DATA.biens.forEach(b => {
      const ok = S.argent >= b.prix;
      h += `<button class="opt ${ok ? "" : "locked"}" data-bien="${b.id}" ${ok ? "" : "disabled"}>
        <div class="opt-title"><span>${b.label}</span><span class="opt-price">${euro(b.prix)}</span></div>
        <div class="opt-desc">${b.desc} Entretien ${euro(b.entretien)}/an.</div>
      </button>`;
    });
    h += `<div class="group-label">Cette année</div>`;
    h += UI.boutonAction("bourse") + UI.boutonAction("loto");
  } else {
    h += `<div class="sheet-empty">Tu n'as pas encore la main sur ton argent.</div>`;
  }
  return h;
};

// branchements
UI.brancherPanneau = function () {
  const body = $("sheet-body");

  body.querySelectorAll("[data-action]").forEach(b => {
    b.addEventListener("click", () => {
      const txt = Engine.agir(b.dataset.action);
      if (txt !== null) UI.sync();
    });
  });

  body.querySelectorAll("[data-filiere]").forEach(b => {
    b.addEventListener("click", () => {
      const f = DATA.filieres.find(x => x.id === b.dataset.filiere);
      const err = Engine.inscrire(f);
      if (err) { b.querySelector(".opt-desc").innerHTML = `<b>${err}</b>`; return; }
      UI.sync();
    });
  });

  body.querySelectorAll("[data-metier]").forEach(b => {
    b.addEventListener("click", () => {
      const m = DATA.metiers.find(x => x.id === b.dataset.metier);
      Engine.prendreJob(m);
      UI.sync();
    });
  });

  body.querySelectorAll("[data-bien]").forEach(b => {
    b.addEventListener("click", () => {
      const bien = DATA.biens.find(x => x.id === b.dataset.bien);
      const err = Engine.acheterBien(bien);
      if (!err) UI.sync();
    });
  });

  body.querySelectorAll("[data-vendre]").forEach(b => {
    b.addEventListener("click", () => { Engine.vendreBien(parseInt(b.dataset.vendre, 10)); UI.sync(); });
  });

  body.querySelectorAll("[data-retraite]").forEach(b => {
    b.addEventListener("click", () => { Engine.partirRetraite(); UI.sync(); });
  });
};

// fin de partie
UI.fin = function () {
  const S = Engine.etat();
  const sc = Engine.score();
  const naissance = S.anneeNaissance;
  const mort = naissance + S.age;

  const metier = S.job ? Engine.titreJob() : (S.flags.retraite ? "Retraité{e}" : "Sans emploi");
  const patrimoine = S.argent + S.biens.reduce((t, b) => t + b.prix * 0.7, 0);

  $("end-wrap").innerHTML = `
    <div class="end-name">${UI.echapper(S.prenom + " " + S.nom)}</div>
    <div class="end-dates">${naissance} — ${mort}</div>
    <p class="epitaph">${Engine.accorder("Mort{e}")} à ${S.age} ans, ${UI.echapper(S.cause)}.<br>${DATA.epitaphes[Math.floor(Math.random() * DATA.epitaphes.length)]}</p>

    <div class="end-score">${sc}</div>
    <div class="end-score-label">${Engine.mention(sc)}</div>

    <div class="end-grid">
      <div class="end-cell"><div class="k">Métier final</div><div class="v">${UI.echapper(metier)}</div></div>
      <div class="end-cell"><div class="k">Diplôme</div><div class="v">${DATA.niveauxLabel[S.edu.niveau]}</div></div>
      <div class="end-cell"><div class="k">Patrimoine</div><div class="v">${euro(patrimoine)}</div></div>
      <div class="end-cell"><div class="k">Enfants</div><div class="v">${S.enfants.length}</div></div>
      <div class="end-cell"><div class="k">Bonheur final</div><div class="v">${Math.round(S.stats.bonheur)} / 100</div></div>
      <div class="end-cell"><div class="k">Proches restants</div><div class="v">${S.relations.length}</div></div>
    </div>

    <div class="group-label">Ce qu'il en reste</div>
    <div class="end-milestones">
      ${S.jalons.map(j => `<div class="ms"><b>${j.age}</b><span>${UI.echapper(j.texte)}</span></div>`).join("")}
    </div>

    <button class="btn btn-primary" id="btn-rejouer" style="width:100%">Une autre vie</button>`;

  $("btn-rejouer").addEventListener("click", () => {
    UI.nouvelleNaissance();
    UI.ecran("screen-create");
  });
  UI.fermerPanneau();
  UI.ecran("screen-end");
};

// demarrage
UI.init = function () {
  UI.initCreation();

  $("btn-new").addEventListener("click", () => {
    UI.nouvelleNaissance();
    UI.ecran("screen-create");
  });

  const btnRep = $("btn-continue");
  if (!Engine.aSauvegarde()) { btnRep.style.display = "none"; }
  btnRep.addEventListener("click", () => {
    if (Engine.charger()) {
      indexLogRendu = 0; dernierAgeRendu = -1;
      $("feed").innerHTML = "";
      UI.ecran("screen-game");
      UI.sync();
    } else {
      btnRep.style.display = "none";
    }
  });

  $("btn-ageup").addEventListener("click", () => {
    Engine.anneeSuivante();
    UI.sync();
  });

  $("actionbar").addEventListener("click", e => {
    const b = e.target.closest(".act[data-panel]");
    if (!b) return;
    UI.ouvrirPanneau(b.dataset.panel);
  });

  $("sheet-close").addEventListener("click", UI.fermerPanneau);
  $("sheet-backdrop").addEventListener("click", e => {
    if (e.target === $("sheet-backdrop")) UI.fermerPanneau();
  });

  $("btn-menu").addEventListener("click", () => {
    if (confirm("Abandonner cette vie et revenir au menu ?")) {
      UI.fermerPanneau();
      UI.ecran("screen-title");
      $("btn-continue").style.display = Engine.aSauvegarde() ? "" : "none";
    }
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") UI.fermerPanneau();
    if (e.key === " " && $("screen-game").classList.contains("active") && !$("btn-ageup").disabled) {
      e.preventDefault(); $("btn-ageup").click();
    }
  });
};

document.addEventListener("DOMContentLoaded", UI.init);
