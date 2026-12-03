const Oracle = {};

// outils
Oracle.pick = a => a[Math.floor(Math.random() * a.length)];
Oracle.rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

Oracle.unProche = s => {
  const c = s.relations.filter(r => r.vivant);
  return c.length ? Oracle.pick(c).nom : "quelqu'un que tu connais mal";
};

Oracle.echelle = s => Math.max(1, Math.round((s.salaire || 18000) / 20000 * 10) / 10);

// fragments
const FRAG = {
  lieuTravail: ["l'open space", "la salle de pause", "le parking", "un couloir", "la réunion du lundi", "un déjeuner d'équipe"],
  objet: ["un carton de vieux dossiers", "une machine à café en panne", "un tableau blanc jamais effacé", "une plante morte", "un badge qui ne marche plus"],
  ville: ["le centre-ville", "la zone commerciale", "le quartier de la gare", "la rue derrière chez toi", "un bar sans nom"],
  inconnu: ["un type en costume mal coupé", "une femme pressée", "un ancien camarade de classe", "un voisin que tu évites", "quelqu'un de beaucoup plus jeune"],
  motif: ["un service", "un conseil", "de l'argent", "ton avis", "un coup de main", "une signature"]
};

// gabarits
// chaque gabarit : {id, min, max, w, cond, build(s) -> evenement}
Oracle.gabarits = [

  { id:"g-travail-tension", min:20, max:64, w:12, cond:s=>!!s.job&&!!s.job.entreprise,
    build(s){
      const lieu = Oracle.pick(FRAG.lieuTravail);
      const k = Oracle.echelle(s);
      return {
        titre:"Travail",
        texte:`Dans ${lieu}, ton responsable te demande de reprendre le travail de quelqu'un d'autre. Ce n'est pas ton poste et tout le monde le sait.`,
        choix:[
          { t:"Accepter sans discuter", eff:{bonheur:-5, stress:8, charisme:3},
            txt:"C'est fait. On te redemandera, forcément." },
          { t:"Poser tes conditions", cond:x=>x.stats.charisme>45, res:[
            {p:6, txt:"Ça passe. On note que tu n'es pas un pigeon.", eff:{charisme:6, bonheur:4}},
            {p:4, txt:"Ça crispe. Ambiance froide pendant deux mois.", eff:{bonheur:-8, stress:10}}
          ]},
          { t:"Refuser net", eff:{bonheur:2, charisme:-4, stress:-4},
            txt:"On confie le dossier à un autre, qui s'en souviendra aussi." }
        ],
        _k:k
      };
    }
  },

  { id:"g-argent-opportunite", min:19, max:70, w:11,
    build(s){
      const k = Oracle.echelle(s);
      const mise = Math.round(600 * k / 100) * 100 || 500;
      const gain = mise * Oracle.rnd(2, 4);
      return {
        titre:"Argent",
        texte:`${Oracle.pick(FRAG.inconnu).replace(/^un[e]? /,'Un')} te parle d'un placement qu'il présente comme sûr. Ça demande ${mise} euros et un peu de confiance.`,
        choix:[
          { t:`Investir ${mise} euros`, req:{argent:mise}, eff:{argent:-mise}, res:[
            {p:4, txt:`Ça rapporte. ${gain} euros sur ton compte quatorze mois plus tard.`, eff:{argent:gain, bonheur:9}},
            {p:3, txt:"Rendement nul mais capital récupéré. Du temps perdu.", eff:{argent:mise, bonheur:-3}},
            {p:3, txt:"Plus de nouvelles. Le numéro ne répond plus.", eff:{bonheur:-11, intel:4}}
          ]},
          { t:"Demander à voir les documents", cond:x=>x.stats.intel>50, res:[
            {p:6, txt:"Il n'en a pas. Tu viens d'éviter une belle arnaque.", eff:{intel:5, bonheur:4}},
            {p:4, txt:"Tout est carré. Tu n'investis pas quand même, par prudence.", eff:{intel:2}}
          ]},
          { t:"Refuser", eff:{}, txt:"Tu n'y penses plus au bout de trois jours." }
        ]
      };
    }
  },

  { id:"g-rencontre", min:16, max:75, w:11, cond:s=>!s.relations.some(r=>r.type==="couple"),
    build(s){
      const lieu = Oracle.pick(FRAG.ville);
      return {
        titre:"Rencontre",
        texte:`Dans ${lieu}, une conversation démarre pour rien et dure une heure et demie. À la fin, il y a ce silence où quelqu'un doit proposer quelque chose.`,
        choix:[
          { t:"Proposer de se revoir", res:[
            {p:6, txt:"Oui, tout de suite, sans hésiter.", eff:{nouveauCouple:true, bonheur:16, charisme:5}},
            {p:4, txt:"Un peut-être poli qui ne donnera rien.", eff:{bonheur:-6}}
          ]},
          { t:"Laisser filer", eff:{bonheur:-4, intel:1},
            txt:"Tu y repenses le soir, dans le métro." },
          { t:"Proposer sans en avoir l'air", cond:x=>x.stats.charisme>55, res:[
            {p:7, txt:"C'est fluide. Vous vous revoyez le jeudi suivant.", eff:{nouveauCouple:true, bonheur:14, charisme:4}},
            {p:3, txt:"Le message n'est pas passé. Chacun rentre chez soi.", eff:{bonheur:-3}}
          ]}
        ]
      };
    }
  },

  { id:"g-sante-signal", min:28, max:88, w:10, cond:s=>s.stats.sante<72,
    build(s){
      const symptome = Oracle.pick([
        "une douleur au dos qui ne part plus",
        "des essoufflements dans les escaliers",
        "un sommeil qui ne répare plus rien",
        "des migraines trois fois par semaine",
        "une fatigue qui ne dépend plus de ce que tu fais"
      ]);
      const cout = Math.round(250 * Oracle.echelle(s));
      return {
        titre:"Le corps",
        texte:`Depuis quelques mois, ${symptome}. Tu as commencé à organiser tes journées autour.`,
        choix:[
          { t:"Faire les examens", req:{argent:cout}, eff:{argent:-cout}, res:[
            {p:6, txt:"Rien de grave. Un traitement simple et ça se règle.", eff:{sante:14, bonheur:8}},
            {p:4, txt:"Quelque chose de chronique. Pris à temps, mais à vie.", eff:{sante:5, bonheur:-8, flag:{chronique:true}}}
          ]},
          { t:"Changer d'habitudes sans consulter", eff:{sante:7, physique:5, bonheur:-3},
            txt:"Tu bouges plus, tu manges mieux. Une partie du problème disparaît." },
          { t:"Faire avec", eff:{sante:-11, bonheur:-4},
            txt:"Tu t'organises autour. C'est fou ce qu'on arrive à normaliser." }
        ]
      };
    }
  },

  { id:"g-service-proche", min:18, max:85, w:10, cond:s=>s.relations.length>0,
    build(s){
      const qui = Oracle.unProche(s);
      const motif = Oracle.pick(FRAG.motif);
      const somme = Math.round(700 * Oracle.echelle(s));
      return {
        titre:"Relations",
        texte:`${qui} t'appelle un dimanche soir pour te demander ${motif}. Le ton n'est pas le même que d'habitude.`,
        choix:[
          { t:"Dire oui tout de suite", eff:{argent:-somme, bonheur:4, relBoost:12},
            txt:"Tu ne poses aucune question. C'est exactement ce dont cette personne avait besoin." },
          { t:"Écouter d'abord, décider après", eff:{intel:4, relBoost:5},
            txt:"Une heure au téléphone. Tu comprends que le vrai sujet était ailleurs." },
          { t:"Dire non", eff:{bonheur:-6, relBoost:-14},
            txt:"Tu as tes raisons. Elles ne servent à rien dans ce silence-là." }
        ]
      };
    }
  },

  { id:"g-tentation", min:16, max:70, w:9,
    build(s){
      const somme = Math.round(1200 * Oracle.echelle(s));
      return {
        titre:"Tentation",
        texte:`Une occasion facile se présente : ${somme} euros, aucun risque apparent, et une seule règle à contourner.`,
        choix:[
          { t:"Le faire", res:[
            {p:6, txt:"Personne ne remarque rien. L'argent est là.", eff:{argent:somme, bonheur:6, flag:{limiteFranchie:true}}},
            {p:3, txt:"Ça se sait. Ta réputation prend un coup durable.", eff:{charisme:-12, bonheur:-12}},
            {p:1, txt:"Plainte, garde à vue, procédure. Tout le monde est au courant.", eff:{argent:-2000, bonheur:-20, casier:true}}
          ]},
          { t:"Refuser", eff:{bonheur:-2, charisme:2},
            txt:"Tu passes ton tour. Quelqu'un d'autre le fera et s'en tirera très bien." }
        ]
      };
    }
  },

  { id:"g-domestique", min:22, max:88, w:9, cond:s=>s.biens.length>0,
    build(s){
      const bien = Oracle.pick(s.biens);
      const cout = Math.round(bien.prix * (0.03 + Math.random() * 0.05));
      return {
        titre:"Imprévu",
        texte:`${bien.label} vient de te lâcher. Le devis est arrivé ce matin.`,
        choix:[
          { t:`Réparer (${cout} euros)`, req:{argent:cout}, eff:{argent:-cout, bonheur:-3},
            txt:"C'est réglé. Ça n'apporte aucune joie, ça évite juste un problème." },
          { t:"Bricoler toi-même", res:[
            {p:5, txt:"Ça tient. Tu es assez content{e} de toi.", eff:{intel:4, bonheur:6}},
            {p:5, txt:"Tu aggraves. Le devis double.", eff:{argent:-cout * 2, bonheur:-8}}
          ]},
          { t:"Faire sans", eff:{bonheur:-8},
            txt:"Tu t'adaptes. Ça devient une contrainte permanente de ton quotidien." }
        ]
      };
    }
  },

  { id:"g-social-invitation", min:15, max:80, w:10,
    build(s){
      const cout = Math.round(120 * Oracle.echelle(s));
      const quoi = Oracle.pick([
        "un mariage à six cents kilomètres",
        "un week-end à la mer avec des gens que tu connais mal",
        "un concert un mardi soir",
        "un dîner chez des amis d'amis",
        "un anniversaire surprise"
      ]);
      return {
        titre:"Social",
        texte:`On t'invite à ${quoi}. Tu as une excuse toute prête et elle est crédible.`,
        choix:[
          { t:"Y aller", req:{argent:cout}, eff:{argent:-cout}, res:[
            {p:6, txt:"Excellente soirée, deux nouvelles personnes que tu reverras.", eff:{bonheur:13, charisme:6}},
            {p:4, txt:"Long, bruyant, et tu comptes les heures.", eff:{bonheur:-4, charisme:2}}
          ]},
          { t:"Se désister", eff:{bonheur:2, charisme:-4},
            txt:"Soirée tranquille chez toi. On ne te réinvitera pas la prochaine fois." }
        ]
      };
    }
  },

  { id:"g-formation", min:20, max:60, w:8, cond:s=>!!s.job&&!!s.job.entreprise,
    build(s){
      const cout = Math.round(1500 * Oracle.echelle(s));
      const sujet = Oracle.pick(["une certification technique", "un cursus de management", "une langue étrangère", "un logiciel que personne ne maîtrise dans la boîte"]);
      return {
        titre:"Travail",
        texte:`Une formation à ${sujet} s'ouvre. Elle se fait sur ton temps libre et n'est financée qu'à moitié.`,
        choix:[
          { t:`S'inscrire (${cout} euros)`, req:{argent:cout}, eff:{argent:-cout, intel:7, bonheur:-4, competence:true},
            txt:"Six mois de soirées mangées. À la fin, ton profil ne ressemble plus au même." },
          { t:"Demander à l'employeur de payer", cond:x=>x.stats.charisme>48, res:[
            {p:5, txt:"Accepté et financé en totalité.", eff:{intel:7, competence:true, bonheur:6}},
            {p:5, txt:"Refusé, budget serré. On t'en reparlera l'an prochain.", eff:{bonheur:-5}}
          ]},
          { t:"Laisser tomber", eff:{}, txt:"Un collègue s'inscrit. Il changera de poste dans dix-huit mois." }
        ]
      };
    }
  },

  { id:"g-moral", min:18, max:85, w:8,
    build(s){
      const scene = Oracle.pick([
        "Tu vois quelqu'un voler dans un magasin. Le vigile regarde ailleurs.",
        "La caissière te rend beaucoup trop de monnaie et ne s'en aperçoit pas.",
        "Un inconnu s'effondre dans la rue et une dizaine de personnes ralentissent sans s'arrêter.",
        "Tu assistes à une scène désagréable dans un transport. Personne ne bouge."
      ]);
      return {
        titre:"Un instant",
        texte:scene,
        choix:[
          { t:"Intervenir", res:[
            {p:6, txt:"Tu fais ce qu'il fallait. Personne ne te remercie et ce n'est pas grave.", eff:{bonheur:10, charisme:5}},
            {p:4, txt:"Ça se retourne contre toi. Tu regrettes pendant une semaine puis plus du tout.", eff:{sante:-6, bonheur:-4, charisme:4}}
          ]},
          { t:"Ne rien faire", eff:{bonheur:-7},
            txt:"Tu y repenseras à des moments improbables pendant des années." }
        ]
      };
    }
  },

  { id:"g-nostalgie", min:30, max:95, w:7,
    build(s){
      return {
        titre:"Un instant",
        texte:`Tu retrouves une trace de ta vie d'avant : ${Oracle.pick(["une lettre", "un vieux téléphone qui s'allume encore", "un carnet de notes", "un billet de train de 2014", "une photo dans un livre"])}. Tu t'assois sans t'en rendre compte.`,
        choix:[
          { t:"Reprendre contact avec quelqu'un", res:[
            {p:5, txt:"La conversation reprend comme si rien ne s'était arrêté.", eff:{bonheur:14, charisme:4}},
            {p:5, txt:"Poli, court, sans suite. Le temps a fait son travail.", eff:{bonheur:-5}}
          ]},
          { t:"Tout ranger dans un carton", eff:{bonheur:3},
            txt:"Tu remets le carton en haut de l'armoire. Tu sais exactement où il est." }
        ]
      };
    }
  },

  { id:"g-parent-dilemme", min:26, max:70, w:11, cond:s=>s.enfants.some(e=>e.age>=4&&e.age<=20),
    build(s){
      const e = Oracle.pick(s.enfants.filter(x=>x.age>=4&&x.age<=20));
      const sujet = Oracle.pick([
        "veut arrêter l'activité pour laquelle tu payes depuis trois ans",
        "te demande quelque chose que tous les autres ont déjà",
        "refuse d'aller quelque part où toute la famille est attendue",
        "t'annonce une décision que tu trouves mauvaise",
        "te ment sur un sujet que tu connais déjà"
      ]);
      const cout = Math.round(400 * Oracle.echelle(s));
      return {
        titre:"Parent",
        texte:`${e.nom}, ${e.age} ans, ${sujet}. Tu as environ quatre secondes pour choisir ta réaction.`,
        choix:[
          { t:"Céder", eff:{argent:-cout, enfantAff:8, bonheur:-3},
            txt:"Paix immédiate. Tu sais que tu viens de créer un précédent." },
          { t:"Tenir bon", eff:{enfantAff:-9, bonheur:2, charisme:3},
            txt:"Deux semaines de froid, puis plus rien. Tu avais raison, ça ne se dit pas." },
          { t:"Chercher un compromis", cond:x=>x.stats.charisme>45,
            eff:{enfantAff:12, bonheur:6, intel:3},
            txt:"Vous trouvez quelque chose à mi-chemin. Ça prend une heure et ça vaut le coup." }
        ]
      };
    }
  },

  { id:"g-corps-age", min:38, max:82, w:10,
    build(s){
      const constat = Oracle.pick([
        "tu mets trois jours à récupérer d'une soirée",
        "une douleur que tu n'avais jamais eue s'installe",
        "tu tiens moins bien debout qu'il y a cinq ans",
        "tu lis les étiquettes de plus loin"
      ]);
      const cout = Math.round(500 * Oracle.echelle(s));
      return {
        titre:"Le corps",
        texte:`Cette année, ${constat}. Ce n'est rien de grave et c'est très clair sur la direction.`,
        choix:[
          { t:"Reprendre le sport sérieusement", eff:{physique:8, sante:9, bonheur:4, stress:-8},
            txt:"Trois mois avant que ce soit agréable. Ensuite tu ne t'arrêtes plus." },
          { t:"Consulter et corriger", req:{argent:cout}, eff:{argent:-cout, sante:11, apparence:3},
            txt:"Lunettes, semelles, bilan. Le confort revient d'un coup." },
          { t:"Faire comme si de rien n'était", eff:{sante:-7, bonheur:2},
            txt:"Tu t'adaptes sans le décider. C'est comme ça que les choses s'installent." }
        ]
      };
    }
  },

  { id:"g-conflit-ami", min:18, max:85, w:10, cond:s=>s.relations.some(r=>r.type==="ami"||r.type==="fratrie"),
    build(s){
      const qui = Oracle.pick(s.relations.filter(r=>r.type==="ami"||r.type==="fratrie"));
      const motif = Oracle.pick([
        "une phrase de trop devant tout le monde",
        "une histoire d'argent jamais réglée",
        "un service que tu n'as pas rendu",
        "un choix de vie que l'autre juge à voix haute"
      ]);
      return {
        titre:"Relations",
        texte:`Brouille avec ${qui.nom} : ${motif}. Trois mois que personne n'écrit.`,
        choix:[
          { t:"Faire le premier pas", res:[
            {p:6, txt:"Ça se répare en une conversation. Vous en riez un an plus tard.", eff:{relBoost:14, bonheur:12, charisme:4}},
            {p:4, txt:"L'autre n'est pas prêt. Tu as au moins essayé.", eff:{bonheur:-5, charisme:3}}
          ]},
          { t:"Attendre que l'autre bouge", eff:{bonheur:-7},
            txt:"Personne ne bouge. Vous vous croiserez dans dix ans, poliment." },
          { t:"Couper pour de bon", eff:{relEndAmi:qui.id, bonheur:-9, charisme:2},
            txt:"Tu enlèves le numéro. C'est net, et net n'est pas indolore." }
        ]
      };
    }
  },

  { id:"g-administratif", min:20, max:85, w:9,
    build(s){
      const galere = Oracle.pick([
        "un dossier perdu par une administration",
        "un remboursement refusé sans motif clair",
        "une erreur de facturation qui dure depuis huit mois",
        "un courrier recommandé qui annonce une somme que tu ne comprends pas"
      ]);
      const somme = Math.round(900 * Oracle.echelle(s));
      return {
        titre:"Imprévu",
        texte:`Tu passes ta semaine sur ${galere}. Personne au bout du fil n'a le pouvoir de décider quoi que ce soit.`,
        choix:[
          { t:"S'accrocher jusqu'au bout", eff:{stress:12, bonheur:-4}, res:[
            {p:6, txt:`Tu gagnes. ${somme} euros récupérés et une leçon sur la patience.`, eff:{argent:somme, bonheur:10, intel:3}},
            {p:4, txt:"Quatre mois pour rien. Le dossier est clos sans explication.", eff:{bonheur:-10}}
          ]},
          { t:"Payer pour que ça s'arrête", eff:{argent:-somme, bonheur:-3, stress:-10},
            txt:"Ce n'est pas juste. C'est réglé." },
          { t:"Laisser tomber", eff:{bonheur:-6},
            txt:"Tu classes le courrier dans un tiroir. Il reviendra." }
        ]
      };
    }
  },

  { id:"g-occasion-pro", min:22, max:60, w:10, cond:s=>!!s.job&&!!s.job.entreprise&&s.job.annees>=2,
    build(s){
      const poste = Oracle.pick([
        "un poste qui vient de se libérer dans un autre service",
        "une mission de six mois sur un autre site",
        "la responsabilité d'un projet que personne ne veut",
        "un remplacement au pied levé à un niveau au-dessus"
      ]);
      return {
        titre:"Travail",
        texte:`On te propose ${poste}. Ce n'est écrit nulle part que c'est une promotion, et ce n'est écrit nulle part que ça n'en est pas une.`,
        choix:[
          { t:"Prendre", eff:{stress:14, intel:5}, res:[
            {p:6, txt:"Six mois plus tard, tu es devenu la personne qu'on consulte.", eff:{promo:true, bonheur:12}},
            {p:4, txt:"Beaucoup de travail, aucune reconnaissance, et ton ancien poste occupé.", eff:{bonheur:-14, stress:12}}
          ]},
          { t:"Poser tes conditions avant d'accepter", cond:x=>x.stats.charisme>52, res:[
            {p:6, txt:"Écrit noir sur blanc, avec la revalorisation qui va avec.", eff:{promo:true, salaire:0.06, bonheur:14, charisme:5}},
            {p:4, txt:"On donne la mission à quelqu'un de moins regardant.", eff:{bonheur:-7}}
          ]},
          { t:"Refuser", eff:{bonheur:4, stress:-6},
            txt:"Tu gardes ton périmètre et tes horaires. C'est un choix, pas un échec." }
        ]
      };
    }
  },

  { id:"g-epoque", min:12, max:90, w:8,
    build(s){
      const chose = Oracle.pick([
        "une technologie que tout le monde utilise déjà sans toi",
        "une manière de parler que tu ne comprends plus",
        "un service qui remplace quelque chose que tu faisais à la main",
        "un métier entier qui disparaît autour de toi"
      ]);
      return {
        titre:"L'époque",
        texte:`${chose[0].toUpperCase() + chose.slice(1)}. Tu peux t'y mettre ou décider que ce n'est pas pour toi.`,
        choix:[
          { t:"S'y mettre sérieusement", eff:{intel:6, charisme:4, bonheur:5, competence:true},
            txt:"Trois semaines pénibles, puis c'est acquis. Tu gagnes quelques années d'avance." },
          { t:"Apprendre juste ce qu'il faut", eff:{intel:2, bonheur:2},
            txt:"Tu fais illusion. C'est suffisant la plupart du temps." },
          { t:"Refuser d'en être", eff:{bonheur:3, intel:-3, charisme:-4},
            txt:"Tu tiens ta position. Elle devient un peu plus solitaire chaque année." }
        ]
      };
    }
  },

  { id:"g-chomage", min:20, max:62, w:11, cond:s=>!s.job&&!s.flags.retraite&&!s.etudiant,
    build(s){
      return {
        titre:"Sans emploi",
        texte:`${Oracle.rnd(4, 14)} candidatures ce mois-ci, deux réponses automatiques. Le rendez-vous de suivi arrive et il faut montrer quelque chose.`,
        choix:[
          { t:"Élargir tes critères", eff:{bonheur:-6, jobFacile:true},
            txt:"Tu vises plus bas. Ça augmente nettement tes chances." },
          { t:"Tenir ta ligne", eff:{bonheur:-2, intel:2},
            txt:"Tu continues à viser le poste que tu veux. Ça prendra plus longtemps." },
          { t:"Prendre n'importe quoi tout de suite", eff:{jobImmediat:true, bonheur:-9},
            txt:"Tu signes le premier contrat qui passe. Ça paye les factures." }
        ]
      };
    }
  }
];

// selection
Oracle.generer = function (s) {
  const pool = Oracle.gabarits.filter(g =>
    s.age >= g.min && s.age <= g.max && (!g.cond || g.cond(s))
  );
  if (!pool.length) return null;

  let total = 0;
  pool.forEach(g => total += (g.w || 10));
  let r = Math.random() * total;
  let choisi = pool[0];
  for (const g of pool) {
    r -= (g.w || 10);
    if (r <= 0) { choisi = g; break; }
  }

  const ev = choisi.build(s);
  ev.id = choisi.id + "@" + Date.now();
  ev.cond = choisi.cond; // revalidee au moment de la resolution
  ev.genere = true;
  return ev;
};

Oracle.ia = {
  actif: false,
  endpoint: "", // ex: "http://localhost:8787/evenement"
  timeoutMs: 6000,

  contexte(s) {
    return {
      age: s.age,
      genre: s.genre,
      ville: s.origine.ville,
      metier: s.job ? s.job.titre : null,
      salaire: s.salaire,
      argent: Math.round(s.argent),
      stats: s.stats,
      couple: s.relations.some(r => r.type === "couple"),
      enfants: s.enfants.length,
      traits: s.traits.map(t => t.label),
      derniers: s.log.slice(-6).map(l => l.texte)
    };
  },

  async demander(s) {
    if (!this.actif || !this.endpoint) return null;
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), this.timeoutMs);
    try {
      const rep = await fetch(this.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(this.contexte(s)),
        signal: ctl.signal
      });
      clearTimeout(t);
      if (!rep.ok) return null;
      const ev = await rep.json();
      return Oracle.valider(ev) ? ev : null;
    } catch (e) {
      clearTimeout(t);
      return null; // en cas d'echec on retombe sur le procedural
    }
  }
};

// garde-fou : un evenement venu de l'exterieur doit respecter le contrat
Oracle.valider = function (ev) {
  if (!ev || typeof ev.texte !== "string") return false;
  if (!Array.isArray(ev.choix) || ev.choix.length < 2 || ev.choix.length > 4) return false;
  const bornes = { sante:40, intel:40, charisme:40, physique:40, apparence:40, bonheur:40 };
  for (const c of ev.choix) {
    if (typeof c.t !== "string") return false;
    const lots = c.res || [{ eff: c.eff || {} }];
    for (const l of lots) {
      for (const k in (l.eff || {})) {
        if (bornes[k] !== undefined && Math.abs(l.eff[k]) > bornes[k]) return false;
        if (k === "argent" && Math.abs(l.eff[k]) > 500000) return false;
      }
    }
  }
  ev.id = "ia-" + Date.now();
  ev.genere = true;
  return true;
};
