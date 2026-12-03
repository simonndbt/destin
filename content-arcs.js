const EVENTS_ARCS = [

{
  id:"fb-contrat", min:17, max:21, w:40, cond:s=>s.flags.centreFormation&&!s.job&&!s.flags.footFini,
  titre:"Football",
  texte:"Fin de formation. Le club te propose un contrat pro de trois ans. Deux autres joueurs de ta génération sont remerciés le même jour.",
  choix:[
    { t:"Signer", eff:{jobId:"footpro", flag:{aEtePro:true}, bonheur:24, charisme:8}, txt:"Tu signes devant une caméra du club. Ta mère pleure dans le couloir." },
    { t:"Négocier une meilleure durée", cond:s=>s.stats.charisme>55, res:[
      {p:5, txt:"Cinq ans au lieu de trois, et un salaire revu.", eff:{jobId:"footpro", flag:{aEtePro:true}, salaire:0.3, bonheur:26, charisme:10}},
      {p:5, txt:"Le club se braque et retire l'offre. Tu finiras en régional.", eff:{flag:{footFini:true}, bonheur:-30, physique:-5}}
    ]},
    { t:"Refuser et reprendre les études", eff:{flag:{footFini:true}, intel:10, bonheur:-12},
      txt:"Tout le monde te dit que tu es fou. Dans quinze ans, la moitié d'entre eux te dira que tu as eu raison." }
  ]
},
{
  id:"fb-blessure", min:19, max:33, w:26, cond:s=>s.job&&s.job.id==="footpro",
  titre:"Football",
  texte:"Genou parti sur un appui. Le silence du stade, puis la civière. Le diagnostic tombe le lendemain : croisés.",
  choix:[
    { t:"Opération et rééducation complète", eff:{sante:-14, physique:-10, bonheur:-16}, res:[
      {p:6, txt:"Onze mois. Tu reviens, un peu moins vif, mais tu reviens.", eff:{physique:6, bonheur:14}},
      {p:4, txt:"Le genou ne tient pas. Fin de carrière à un âge où les autres commencent.",
        eff:{job:null, flag:{footFini:true, sequelles:true}, bonheur:-24}}
    ]},
    { t:"Revenir trop vite pour la fin de saison", res:[
      {p:3, txt:"Tu joues la finale. Tu la gagnes. Tu paieras plus tard.", eff:{bonheur:26, charisme:12, sante:-16, flag:{sequelles:true}}},
      {p:7, txt:"Rechute au troisième match. Cette fois c'est terminé.",
        eff:{job:null, flag:{footFini:true, sequelles:true}, sante:-20, bonheur:-28}}
    ]},
    { t:"Arrêter maintenant, tant que le corps tient", eff:{job:null, flag:{footFini:true}, bonheur:-14, sante:6},
      txt:"Tu poses les crampons à vingt-six ans. Il reste soixante ans à remplir." }
  ]
},
{
  id:"fb-transfert", min:21, max:31, w:22, cond:s=>s.job&&s.job.id==="footpro"&&s.job.annees>=3,
  titre:"Football",
  texte:"Un club étranger met une offre sur la table. Le salaire triple, la ville est à deux mille kilomètres, et tu ne parles pas la langue.",
  choix:[
    { t:"Partir", eff:{salaire:1.6, bonheur:-8, charisme:6, flag:{expat:true}}, res:[
      {p:6, txt:"Tu t'imposes en six mois. Le pays finit par te ressembler.", eff:{bonheur:22}},
      {p:4, txt:"Tu joues onze minutes en une saison. Tu rentres avec de l'argent et rien d'autre.", eff:{bonheur:-18, salaire:-0.3}}
    ]},
    { t:"Rester où on t'aime", eff:{bonheur:12, charisme:8}, txt:"Le stade chante ton nom le week-end suivant. Ça vaut ce que ça vaut, et ça vaut beaucoup." },
    { t:"S'en servir pour renégocier", cond:s=>s.stats.charisme>58, res:[
      {p:6, txt:"Ton club s'aligne à moitié. Tu restes, mieux payé.", eff:{salaire:0.35, bonheur:10}},
      {p:4, txt:"Ton club te laisse partir et le club étranger a déjà signé un autre joueur.", eff:{bonheur:-16}}
    ]}
  ]
},
{
  id:"fb-fin", min:31, max:38, w:34, cond:s=>s.job&&s.job.id==="footpro",
  titre:"Football",
  texte:"Ton corps ne suit plus le rythme des jeunes. Le club ne prolongera pas. Il faut décider de la suite maintenant, pas dans deux ans.",
  choix:[
    { t:"Passer les diplômes d'entraîneur", eff:{job:null, flag:{footFini:true}, intel:8, bonheur:8, argent:-4000},
      txt:"Deux ans de formation. Tu retrouves un terrain par l'autre côté de la ligne blanche." },
    { t:"Ouvrir un commerce avec l'argent gagné", eff:{job:null, flag:{footFini:true, entreprise:true}, bonheur:6},
      txt:"Un bar, une salle, une franchise. Beaucoup s'y sont plantés, certains non." },
    { t:"Ne rien prévoir", eff:{job:null, flag:{footFini:true}, bonheur:-18},
      txt:"Tu as trente-quatre ans, un compte confortable et aucune idée de quoi faire de tes journées." }
  ]
},

{
  id:"mu-premier", min:16, max:26, w:30, cond:s=>s.flags.groupe&&!s.flags.musiqueFini,
  titre:"Musique",
  texte:"Première vraie date, en première partie, devant deux cents personnes qui ne sont pas venues pour vous.",
  choix:[
    { t:"Tout donner", res:[
      {p:5, txt:"Vous retournez la salle. Trois personnes vous attendent à la sortie.", eff:{charisme:10, bonheur:20, flag:{sceneOk:true}}},
      {p:5, txt:"Le son est catastrophique. Personne ne vous regarde.", eff:{bonheur:-12, charisme:2}}
    ]},
    { t:"Jouer prudemment", eff:{bonheur:4, charisme:3}, txt:"Correct, propre, oubliable. Vous êtes payés en bières." },
    { t:"Annuler au dernier moment", eff:{bonheur:-10, charisme:-8}, txt:"Le groupe ne s'en remet pas vraiment. Vous jouerez encore six mois par habitude." }
  ]
},
{
  id:"mu-label", min:18, max:34, w:26, cond:s=>s.flags.groupe&&!s.job&&!s.flags.musiqueFini,
  titre:"Musique",
  texte:"Un petit label propose un contrat. Trois albums, une avance qui couvre à peine une année, et tous les droits qui partent chez eux.",
  choix:[
    { t:"Signer", eff:{jobId:"musicien", argent:8000, bonheur:18}, txt:"Tu deviens musicien professionnel. Le mot professionnel fait beaucoup de travail dans cette phrase." },
    { t:"Faire relire le contrat", req:{argent:900}, eff:{argent:-900}, res:[
      {p:6, txt:"L'avocat fait sauter deux clauses. Le label signe quand même.", eff:{jobId:"musicien", argent:12000, bonheur:20, intel:5}},
      {p:4, txt:"Le label se lasse et signe un autre groupe.", eff:{bonheur:-16, intel:6}}
    ]},
    { t:"Rester indépendant", eff:{bonheur:6, intel:4, flag:{indep:true}},
      txt:"Vous gardez tout et vous vendez peu. C'est un choix, et il coûte cher." },
    { t:"Arrêter la musique", eff:{flag:{musiqueFini:true}, bonheur:-14},
      txt:"Tu ranges l'instrument dans un placard. Tu le ressortiras à quarante-cinq ans, un dimanche." }
  ]
},
{
  id:"mu-tournee", min:20, max:44, w:22, cond:s=>s.job&&s.job.id==="musicien",
  titre:"Musique",
  texte:"Quarante dates en soixante jours. Un van, cinq personnes, et des salles de plus en plus grandes.",
  choix:[
    { t:"Faire toute la tournée", eff:{charisme:10, bonheur:14, sante:-12, promo:true},
      txt:"Tu rentres épuisé, avec un public qui n'existait pas avant de partir." },
    { t:"Écourter pour préserver ta vie", eff:{bonheur:4, sante:4, relBoost:10, salaire:-0.1},
      txt:"Tu rentres à mi-parcours. Le groupe le prend mal, ta famille beaucoup mieux." },
    { t:"Tenir grâce à ce qu'il faut", res:[
      {p:5, txt:"Tournée triomphale. Tu ne sais plus quel jour on est mais tu es au sommet.", eff:{charisme:14, bonheur:18, promo:true, sante:-16, flag:{addiction:true}}},
      {p:5, txt:"Tu craques à la vingt-septième date. Le reste est annulé.", eff:{sante:-22, bonheur:-24, flag:{addiction:true}}}
    ]}
  ]
},

{
  id:"cr-sponsor", min:16, max:44, w:28, cond:s=>s.flags.chaine,
  titre:"Création",
  texte:"Une marque propose de te payer trois mois de loyer pour trente secondes de vidéo. Le produit ne vaut rien et tu le sais.",
  choix:[
    { t:"Accepter", eff:{argent:3000, bonheur:4}, res:[
      {p:6, txt:"Personne ne réagit. Tu recommences le mois suivant.", eff:{flag:{sponsors:true}}},
      {p:4, txt:"Les commentaires te descendent pendant deux semaines.", eff:{charisme:-8, bonheur:-12}}
    ]},
    { t:"Refuser publiquement", res:[
      {p:6, txt:"La vidéo où tu expliques pourquoi fait trois fois tes vues habituelles.", eff:{charisme:12, bonheur:12, flag:{chaineForte:true}}},
      {p:4, txt:"Tout le monde s'en fiche et les marques t'oublient.", eff:{bonheur:-6}}
    ]},
    { t:"Refuser en silence", eff:{bonheur:3}, txt:"Tu réponds poliment que ce n'est pas pour toi. La boîte te recontacte six mois plus tard." }
  ]
},
{
  id:"cr-pro", min:17, max:40, w:26, cond:s=>s.flags.chaine&&!s.job,
  titre:"Création",
  texte:"Ta chaîne rapporte plus que ton dernier salaire. La question de tout miser dessus se pose sérieusement.",
  choix:[
    { t:"En faire ton métier", eff:{jobId:"creator", bonheur:16, stress:15},
      txt:"Plus de filet. Chaque semaine sans publier devient une semaine sans revenu." },
    { t:"Garder ça en parallèle", eff:{argent:6000, sante:-6, bonheur:4, flag:{chaineSide:true}},
      txt:"Deux vies en même temps. Ça tient un temps." },
    { t:"Tout arrêter", eff:{bonheur:-8, flag:{chaine:false}},
      txt:"Tu supprimes tout un dimanche soir. Le silence qui suit est étrange puis reposant." }
  ]
},
{
  id:"cr-badbuzz", min:17, max:48, w:22, cond:s=>s.job&&s.job.id==="creator",
  titre:"Création",
  texte:"Une phrase sortie de son contexte tourne en boucle depuis hier soir. Ton téléphone vibre sans arrêt et ce n'est pas pour te féliciter.",
  choix:[
    { t:"Publier des excuses", res:[
      {p:6, txt:"Ça retombe en dix jours. Tu perds un cinquième de ton audience.", eff:{charisme:-6, bonheur:-10, salaire:-0.2}},
      {p:4, txt:"Les excuses sont jugées calculées. Ça empire.", eff:{charisme:-14, bonheur:-18, salaire:-0.4}}
    ]},
    { t:"Ne rien dire et attendre", res:[
      {p:5, txt:"Le web passe à autre chose en quatre jours.", eff:{bonheur:-6}},
      {p:5, txt:"Le silence est lu comme du mépris. Deux sponsors partent.", eff:{salaire:-0.3, bonheur:-14}}
    ]},
    { t:"Assumer entièrement", cond:s=>s.stats.charisme>60, res:[
      {p:5, txt:"Une partie du public respecte. Tu ressors plus solide et plus clivant.", eff:{charisme:10, bonheur:8, flag:{clivant:true}}},
      {p:5, txt:"Tu perds la moitié de ton audience en un mois.", eff:{salaire:-0.5, charisme:-8, bonheur:-16}}
    ]}
  ]
},

{
  id:"en-lancement", min:20, max:52, w:30, cond:s=>s.flags.entreprise&&!s.job,
  titre:"Entreprise",
  texte:"Le statut est déposé depuis six semaines. Il n'y a toujours aucun client et les factures, elles, arrivent.",
  choix:[
    { t:"Démarcher jusqu'à ce que ça cède", eff:{jobId:"entrepr", bonheur:-6, stress:20, charisme:6},
      txt:"Deux cents appels, quatre rendez-vous, un contrat. Ça commence." },
    { t:"Baisser fortement tes prix", eff:{jobId:"entrepr", salaire:-0.25, bonheur:2, flag:{prixBas:true}},
      txt:"Les clients arrivent. Ils ne partiront plus et ils paieront toujours mal." },
    { t:"Tout arrêter avant d'y laisser des plumes", eff:{flag:{entreprise:false}, bonheur:-12, intel:6},
      txt:"Radiation. Tu es celui qui a essayé, ce qui n'est pas rien et pas grand-chose." }
  ]
},
{
  id:"en-salarie", min:22, max:56, w:24, cond:s=>s.job&&s.job.id==="entrepr"&&s.job.annees>=2,
  titre:"Entreprise",
  texte:"Tu refuses des contrats faute de temps. Embaucher voudrait dire des charges fixes tous les mois, quoi qu'il arrive.",
  choix:[
    { t:"Embaucher", eff:{stress:16}, res:[
      {p:6, txt:"Le chiffre d'affaires double en dix-huit mois.", eff:{salaire:0.55, bonheur:12, promo:true}},
      {p:4, txt:"La personne part au bout de sept mois et tu payes encore les conséquences.", eff:{argent:-9000, bonheur:-12}}
    ]},
    { t:"Sous-traiter ponctuellement", eff:{salaire:0.2, stress:6},
      txt:"Moins rentable, beaucoup moins risqué. Tu dors mieux." },
    { t:"Rester seul et refuser du travail", eff:{bonheur:6, stress:-8},
      txt:"Tu gagnes ta vie correctement et tu ne diriges personne. Certains appellent ça un plafond, d'autres un choix." }
  ]
},
{
  id:"en-crise", min:24, max:60, w:22, cond:s=>s.job&&s.job.id==="entrepr"&&s.job.annees>=4,
  titre:"Entreprise",
  texte:"Ton plus gros client représente soixante pour cent du chiffre. Il vient d'annoncer qu'il internalise à la fin du trimestre.",
  choix:[
    { t:"Puiser dans ton épargne pour tenir", req:{argent:15000}, eff:{argent:-15000, stress:22}, res:[
      {p:6, txt:"Tu remontes une clientèle en un an. Plus jamais un seul gros client.", eff:{bonheur:14, salaire:0.15, intel:6}},
      {p:4, txt:"Le trou est trop grand. Liquidation.", eff:{job:null, flag:{entreprise:false, faillite:true}, bonheur:-26}}
    ]},
    { t:"Déposer le bilan tout de suite", eff:{job:null, flag:{entreprise:false, faillite:true}, bonheur:-16, intel:5},
      txt:"Tu arrêtes avant d'y laisser ta maison. C'est la décision intelligente et elle fait mal." },
    { t:"Vendre l'activité", res:[
      {p:5, txt:"Un concurrent rachète le portefeuille. Tu sors avec de quoi respirer.", eff:{job:null, argent:45000, flag:{entreprise:false}, bonheur:4}},
      {p:5, txt:"Personne n'en veut sans le gros client.", eff:{job:null, flag:{entreprise:false, faillite:true}, bonheur:-20}}
    ]}
  ]
},

{
  id:"cm-montee", min:17, max:45, w:26, cond:s=>s.flags.reseau&&!s.flags.prison,
  titre:"Réseau",
  texte:"On te propose de monter d'un cran. Plus de volume, plus d'argent, et des gens que tu ne choisis plus.",
  choix:[
    { t:"Accepter", eff:{jobId:"dealer", bonheur:6, stress:22, charisme:4},
      txt:"Ton niveau de vie change en trois mois. Ton sommeil aussi." },
    { t:"Rester à ton niveau", eff:{argent:4000, stress:6},
      txt:"Assez pour vivre, assez petit pour ne pas intéresser grand monde." },
    { t:"Sortir maintenant", eff:{flag:{reseau:false}, bonheur:10, argent:-2000},
      txt:"Tu coupes les numéros un par un. Deux personnes le prennent très mal." }
  ]
},
{
  id:"cm-descente", min:18, max:52, w:24, cond:s=>s.job&&s.job.id==="dealer",
  titre:"Réseau",
  texte:"Six heures du matin, la porte part. Ils savent où chercher et ils trouvent.",
  choix:[
    { t:"Ne rien dire", res:[
      {p:4, txt:"Faute de preuves suffisantes, tu ressors au bout de quarante-huit heures.", eff:{bonheur:-14, sante:-6, charisme:8}},
      {p:6, txt:"Quatre ans, dont trois ferme.", eff:{job:null, prison:3, casier:true, flag:{reseau:false}}}
    ]},
    { t:"Donner des noms", res:[
      {p:7, txt:"Un an avec sursis. Tu sors libre.", eff:{job:null, casier:true, flag:{reseau:false, balance:true}, bonheur:-10}},
      {p:3, txt:"Un an ferme quand même, et cette fois avec une réputation à l'intérieur.", eff:{job:null, prison:1, casier:true, flag:{reseau:false, balance:true}}}
    ]},
    { t:"Tout endosser pour couvrir les autres", eff:{job:null, prison:4, casier:true, flag:{reseau:false, respecte:true}},
      txt:"Quatre ans. À la sortie, on te doit quelque chose, et on te le rendra peut-être." }
  ]
},

{
  id:"pr-arrivee", prison:true, min:15, max:80, w:40,
  titre:"Détention",
  texte:"Premier jour. On te donne un drap, un numéro, et un codétenu qui ne lève pas les yeux.",
  choix:[
    { t:"Te faire tout petit", eff:{bonheur:-8, charisme:-4},
      txt:"Tu apprends les horaires, les files, les endroits où ne pas traîner." },
    { t:"Marquer le coup dès le premier jour", cond:s=>s.stats.physique>50, res:[
      {p:6, txt:"On te laisse tranquille pour le reste de la peine.", eff:{charisme:8, physique:4, bonheur:4}},
      {p:4, txt:"Trois côtes et quinze jours de quartier disciplinaire.", eff:{sante:-14, bonheur:-16}}
    ]},
    { t:"Chercher qui commande et te placer à côté", cond:s=>s.stats.charisme>50,
      eff:{charisme:6, bonheur:2, flag:{protege:true}},
      txt:"Tu rends deux services. Tu es couvert, et tu leur dois quelque chose." }
  ]
},
{
  id:"pr-formation", prison:true, min:16, max:75, w:30,
  titre:"Détention",
  texte:"Le centre propose une formation qualifiante. Vingt places, cent cinquante détenus.",
  choix:[
    { t:"Postuler et t'y tenir", eff:{intel:10, bonheur:10, competence:true, flag:{formationPrison:true}},
      txt:"Tu ressors avec un diplôme que personne ne demandera d'où il vient." },
    { t:"Passer ton tour", eff:{bonheur:-4},
      txt:"Les journées se ressemblent beaucoup quand on ne fait rien." },
    { t:"Postuler pour sortir de cellule, sans y croire", eff:{intel:3, bonheur:4},
      txt:"Tu y vas pour l'air. Il en reste quand même quelque chose." }
  ]
},
{
  id:"pr-visite", prison:true, min:16, max:80, w:28,
  titre:"Détention",
  texte:"Parloir. Quelqu'un a fait quatre heures de train pour quarante-cinq minutes derrière une table fixée au sol.",
  choix:[
    { t:"Parler vraiment", eff:{bonheur:14, relBoost:16},
      txt:"Vous parlez de tout sauf d'ici. C'est ce qui tient jusqu'au prochain parloir." },
    { t:"Demander qu'on ne revienne plus", eff:{bonheur:-16, relBoost:-25},
      txt:"Tu crois protéger l'autre. Tu te protèges d'avoir à espérer." },
    { t:"Mentir sur comment ça se passe", eff:{bonheur:-4, relBoost:6},
      txt:"Tout va bien, la nourriture est correcte, tu lis beaucoup. Rien de vrai." }
  ]
},
{
  id:"pr-bagarre", prison:true, min:16, max:70, w:26,
  titre:"Détention",
  texte:"Une dette de cantine, deux paquets de café, et quelqu'un qui a décidé de faire un exemple avec toi.",
  choix:[
    { t:"Payer", eff:{argent:-300, bonheur:-6, charisme:-6},
      txt:"Réglé. Tu viens aussi d'annoncer que tu payes." },
    { t:"Refuser", res:[
      {p:5, txt:"Il n'insiste pas. Le bruit circule vite.", eff:{charisme:10, bonheur:6}},
      {p:5, txt:"Infirmerie, arcade recousue, rapport d'incident.", eff:{sante:-16, bonheur:-12, flag:{peineRallongee:true}}}
    ]},
    { t:"En parler au surveillant", res:[
      {p:4, txt:"Transfert d'aile. Tu recommences à zéro ailleurs.", eff:{bonheur:-8, charisme:-4}},
      {p:6, txt:"Rien ne se passe, sauf que tout le monde le sait.", eff:{charisme:-14, bonheur:-14}}
    ]}
  ]
},
{
  id:"pr-conditionnelle", prison:true, min:16, max:80, w:24, cond:s=>s.flags.prison>=1,
  titre:"Détention",
  texte:"Commission d'application des peines. Un magistrat, un dossier, et dix minutes pour dire quelque chose de juste.",
  choix:[
    { t:"Présenter un projet de sortie solide", cond:s=>s.stats.intel>45||s.flags.formationPrison, res:[
      {p:6, txt:"Conditionnelle accordée. Tu sors un an plus tôt.", eff:{prisonReduc:1, bonheur:22}},
      {p:4, txt:"Refusé. On te dit de représenter le dossier dans six mois.", eff:{bonheur:-10}}
    ]},
    { t:"Dire ce qu'ils veulent entendre", res:[
      {p:4, txt:"Ça marche. Tu sors plus tôt.", eff:{prisonReduc:1, bonheur:16}},
      {p:6, txt:"Le magistrat n'est pas dupe.", eff:{bonheur:-8}}
    ]},
    { t:"Ne pas te présenter", eff:{bonheur:-12},
      txt:"Tu purges tout. Au moins tu ne dois rien à personne." }
  ]
},

{
  id:"pr-routine", prison:true, once:false, min:15, max:85, w:22,
  titre:"Détention",
  texte:"Les journées sont identiques au point que tu perds le compte. Il faut décider quoi faire du temps, sinon il te fait quelque chose à toi.",
  choix:[
    { t:"T'imposer une discipline", eff:{intel:4, physique:4, bonheur:6},
      txt:"Lever à heure fixe, sport, lecture. Tenu presque toute l'année." },
    { t:"Dormir le plus possible", eff:{bonheur:-8, physique:-5, sante:-4},
      txt:"Seize heures par jour. Les mois passent sans laisser de trace." },
    { t:"Rendre des services aux autres", eff:{charisme:7, bonheur:4},
      txt:"Écrire des courriers, expliquer des papiers. Tu deviens utile, ce qui aide à tenir." }
  ]
},
{
  id:"pr-lettre", prison:true, once:false, min:15, max:85, w:18,
  titre:"Détention",
  texte:"Une lettre arrive. Tu la reconnais à l'écriture avant même de lire le nom.",
  choix:[
    { t:"Répondre longuement", eff:{bonheur:10, relBoost:10},
      txt:"Six pages. Tu n'avais jamais écrit autant à quelqu'un." },
    { t:"Répondre trois lignes", eff:{bonheur:2, relBoost:2},
      txt:"Tu ne sais pas quoi raconter d'une vie qui ne bouge pas." },
    { t:"Ne pas ouvrir", eff:{bonheur:-10, relBoost:-12},
      txt:"Tu la ranges sous le matelas. Elle y reste." }
  ]
},
{
  id:"pr-proposition", prison:true, once:false, min:15, max:80, w:16,
  titre:"Détention",
  texte:"On te propose d'entrer dans un arrangement qui rend la détention plus confortable, contre un service à la sortie.",
  choix:[
    { t:"Accepter", eff:{bonheur:8, argent:600, flag:{dette:true}},
      txt:"Cantine remplie, tranquillité assurée. Tu devras rembourser autrement." },
    { t:"Refuser", eff:{bonheur:-5, charisme:3},
      txt:"Tu restes libre de tes dettes, ce qui est à peu près la seule liberté disponible ici." },
    { t:"Accepter puis ne rien rendre", res:[
      {p:4, txt:"Tu sors avant eux et tu disparais. Ça passe.", eff:{argent:900, bonheur:6}},
      {p:6, txt:"Ils te retrouvent. Ça se règle à l'infirmerie.", eff:{sante:-18, bonheur:-14}}
    ]}
  ]
},

{
  id:"kd-ecole", min:26, max:60, w:20, cond:s=>s.enfants.some(e=>e.age>=6&&e.age<=10),
  titre:"Parent",
  texte:s=>{const e=s.enfants.find(x=>x.age>=6&&x.age<=10)||{nom:"ton enfant"};
    return `Convocation à l'école pour ${e.nom}. La maîtresse parle de difficultés qu'elle a repérées depuis un moment.`},
  choix:[
    { t:"Faire faire un bilan et suivre", req:{argent:1200}, eff:{argent:-1200, bonheur:6, enfantAff:14},
      txt:"Un accompagnement, des séances, et un enfant qui souffle enfin." },
    { t:"Mettre la pression à la maison", eff:{enfantAff:-14, bonheur:-6},
      txt:"Les devoirs deviennent un champ de bataille tous les soirs pendant trois ans." },
    { t:"Considérer que ça passera", eff:{enfantAff:-6, bonheur:-2},
      txt:"Ça ne passe pas tout seul. Ça se voit au collège." }
  ]
},
{
  id:"kd-ado", min:32, max:66, w:22, cond:s=>s.enfants.some(e=>e.age>=13&&e.age<=17),
  titre:"Parent",
  texte:s=>{const e=s.enfants.find(x=>x.age>=13&&x.age<=17)||{nom:"ton enfant"};
    return `${e.nom} rentre à quatre heures du matin, pour la troisième fois ce mois-ci. Tu es réveillé depuis deux heures.`},
  choix:[
    { t:"Sanction ferme", res:[
      {p:5, txt:"Ça se calme. Vous ne vous parlez plus vraiment pendant un an.", eff:{enfantAff:-14, bonheur:-6}},
      {p:5, txt:"Le cadre tient. Plus tard, ton enfant te dira merci.", eff:{enfantAff:6, bonheur:8}}
    ]},
    { t:"Discuter à froid le lendemain", cond:s=>s.stats.charisme>45,
      eff:{enfantAff:14, bonheur:8, charisme:4},
      txt:"Une vraie conversation, la première depuis longtemps. Ça ne règle pas tout, ça ouvre la porte." },
    { t:"Laisser faire", eff:{enfantAff:-4, bonheur:-10},
      txt:"Tu choisis la paix. Elle est fausse et elle coûte cher plus tard." }
  ]
},
{
  id:"kd-etudes", min:38, max:70, w:22, cond:s=>s.enfants.some(e=>e.age>=18&&e.age<=22),
  titre:"Parent",
  texte:s=>{const e=s.enfants.find(x=>x.age>=18&&x.age<=22)||{nom:"ton enfant"};
    return `${e.nom} veut faire des études longues dans une autre ville. Le logement seul coûte plus que ce que tu imaginais.`},
  choix:[
    { t:"Tout financer", req:{argent:18000}, eff:{argent:-18000, enfantAff:20, bonheur:10},
      txt:"Tu te serres la ceinture cinq ans. Tu ne le dis à personne." },
    { t:"Financer la moitié", req:{argent:8000}, eff:{argent:-8000, enfantAff:8, bonheur:4},
      txt:"Ton enfant travaille le week-end. Ça se passe bien et ça forge." },
    { t:"Expliquer que tu ne peux pas", eff:{enfantAff:-10, bonheur:-12},
      txt:"C'est la vérité et ça ne la rend pas plus facile à dire." },
    { t:"Proposer une formation plus courte", eff:{enfantAff:-6, bonheur:-2},
      txt:"Ton enfant accepte. Vous saurez tous les deux que ce n'était pas le premier choix." }
  ]
},
{
  id:"kd-adulte", min:48, max:82, w:20, cond:s=>s.enfants.some(e=>e.age>=25),
  titre:"Parent",
  texte:s=>{const e=s.enfants.find(x=>x.age>=25)||{nom:"ton enfant"};
    return `${e.nom} traverse une mauvaise passe : séparation, travail perdu, et une demande formulée à demi-mot.`},
  choix:[
    { t:"Héberger le temps qu'il faut", eff:{bonheur:4, enfantAff:18, argent:-4000},
      txt:"Huit mois à deux dans un appartement prévu pour un. Vous vous redécouvrez, en bien et en mal." },
    { t:"Aider financièrement sans plus", req:{argent:7000}, eff:{argent:-7000, enfantAff:8},
      txt:"Un virement, un message court. C'est déjà beaucoup pour certains." },
    { t:"Écouter sans rien donner", eff:{enfantAff:4, bonheur:-6},
      txt:"Tu passes trois heures au téléphone. Ce n'est pas ce qui était demandé mais ce n'est pas rien." }
  ]
},

{
  id:"ec-demenagement", min:6, max:11, w:10,
  titre:"Enfance",
  texte:"On déménage. Nouvelle ville, nouvelle école, et personne pour te dire où s'asseoir à la cantine.",
  choix:[
    { t:"Aller parler aux gens dès le premier jour", cond:s=>s.stats.charisme>42,
      eff:{charisme:8, bonheur:6}, txt:"Tu t'intègres en une semaine. Tu garderas cette capacité toute ta vie." },
    { t:"Attendre qu'on vienne vers toi", eff:{bonheur:-8, intel:4},
      txt:"Personne ne vient pendant deux mois. Tu lis beaucoup." },
    { t:"Te réinventer complètement", res:[
      {p:5, txt:"Ça marche. Tu deviens quelqu'un d'autre et ça te va bien.", eff:{charisme:10, bonheur:8}},
      {p:5, txt:"Le mensonge se voit. Tu passes l'année à réparer.", eff:{charisme:-6, bonheur:-10}}
    ]}
  ]
},
{
  id:"ec-grandparent", min:5, max:12, w:10,
  titre:"Enfance",
  texte:"Tu passes tous tes étés chez tes grands-parents. Cette année, quelque chose a changé dans la maison.",
  choix:[
    { t:"Poser des questions", eff:{intel:6, bonheur:-4},
      txt:"On te répond franchement. Tu comprends le mot maladie avant l'âge normal." },
    { t:"Profiter de l'été sans rien demander", eff:{bonheur:10},
      txt:"Le meilleur été de ton enfance. Le dernier de cette forme-là." },
    { t:"Aider dans la maison", eff:{charisme:6, bonheur:4, physique:3},
      txt:"Tu apprends à faire des choses que personne de ton âge ne sait faire." }
  ]
},
{
  id:"ad-bac", min:17, max:19, w:22, cond:s=>s.etudiant&&s.edu.filiere&&s.edu.reste<=1,
  titre:"Adolescence",
  texte:"Dernière ligne droite avant l'examen. Trois semaines, et tout le monde te répète que ça se joue maintenant.",
  choix:[
    { t:"Réviser sérieusement", eff:{intel:8, bonheur:-6, flag:{bienPrepare:true}},
      txt:"Des journées entières à la bibliothèque. Tu détestes ça et tu le fais quand même." },
    { t:"Réviser un peu, vivre un peu", eff:{intel:3, bonheur:6},
      txt:"Un équilibre raisonnable. Tu auras une mention correcte ou pas de mention." },
    { t:"Miser sur la chance", res:[
      {p:3, txt:"Les sujets tombent pile là où tu avais regardé.", eff:{intel:4, bonheur:14}},
      {p:7, txt:"Rattrapage. Deux semaines d'angoisse en plein mois de juillet.", eff:{bonheur:-14, intel:2}}
    ]}
  ]
},
{
  id:"ad-reseauxmechant", min:12, max:18, w:12,
  titre:"Adolescence",
  texte:"Une photo de toi circule dans plusieurs classes avec un commentaire que tu ne répéteras à personne.",
  choix:[
    { t:"En parler à tes parents", res:[
      {p:6, txt:"Ils gèrent mieux que tu ne l'espérais. Le compte est supprimé en deux jours.", eff:{bonheur:8, relBoost:10}},
      {p:4, txt:"Ils dramatisent, appellent l'école, et tout le monde le sait.", eff:{bonheur:-14, charisme:-6}}
    ]},
    { t:"Répondre sur le même terrain", res:[
      {p:4, txt:"Tu frappes plus fort. On te laisse tranquille.", eff:{charisme:6, bonheur:2}},
      {p:6, txt:"Ça s'envenime pendant six mois.", eff:{bonheur:-18, charisme:-4}}
    ]},
    { t:"Tout couper et disparaître des réseaux", eff:{bonheur:-4, intel:5, charisme:-4},
      txt:"Trois mois hors ligne. Le monde continue et tu vas mieux." },
    { t:"Faire comme si de rien n'était", eff:{bonheur:-12},
      txt:"Tu ris avec les autres. Le soir, c'est autre chose." }
  ]
},
{
  id:"ad-argentfacile", min:15, max:18, w:11,
  titre:"Adolescence",
  texte:"Un grand du quartier propose cent euros pour transporter un sac d'un point à un autre. Aucune question à poser.",
  choix:[
    { t:"Accepter", res:[
      {p:6, txt:"Cent euros pour vingt minutes. Il y en aura d'autres.", eff:{argent:100, bonheur:6, flag:{reseau:true}}},
      {p:4, txt:"Contrôle en pleine rue. Tu as seize ans et un dossier qui s'ouvre.", eff:{casier:true, bonheur:-18}}
    ]},
    { t:"Refuser", eff:{bonheur:-2, intel:3}, txt:"Il ne te repropose jamais rien. C'est peut-être le service qu'il t'a rendu." },
    { t:"Refuser et prévenir un adulte", res:[
      {p:5, txt:"Le quartier finit par savoir. Deux années compliquées.", eff:{charisme:-12, bonheur:-10}},
      {p:5, txt:"Rien ne fuite. Deux gamins de ton âge évitent le pire.", eff:{bonheur:8, charisme:2}}
    ]}
  ]
},

{
  id:"ja-entretien", min:20, max:34, w:14, cond:s=>!s.job&&!s.etudiant&&s.age>=20,
  titre:"Travail",
  texte:"Entretien d'embauche. Le poste te dépasse un peu et la personne en face le sait aussi bien que toi.",
  choix:[
    { t:"Assumer que tu apprendras vite", cond:s=>s.stats.charisme>48, res:[
      {p:6, txt:"Pris. On te dit franchement que c'est un pari.", eff:{jobFacile:true, bonheur:14, charisme:6}},
      {p:4, txt:"Refusé, mais on garde ton dossier. Ça servira dans huit mois.", eff:{bonheur:-4, flag:{jobFacile:1}}}
    ]},
    { t:"Gonfler ton expérience", res:[
      {p:5, txt:"Pris. Tu passes six mois à rattraper ton mensonge en cachette.", eff:{jobFacile:true, stress:18, intel:6}},
      {p:5, txt:"Une question technique et tout s'écroule.", eff:{bonheur:-10, charisme:-4}}
    ]},
    { t:"Rester honnête sur tes limites", res:[
      {p:5, txt:"On te propose le poste en dessous. C'est un début.", eff:{jobImmediat:true, bonheur:4}},
      {p:5, txt:"Refusé. Honnête et sans travail.", eff:{bonheur:-8, charisme:2}}
    ]}
  ]
},
{
  id:"ja-expat", min:22, max:40, w:11, cond:s=>!s.flags.expat,
  titre:"Imprévu",
  texte:"Une opportunité à l'étranger. Deux ans annoncés, ce qui veut souvent dire cinq ou zéro.",
  choix:[
    { t:"Partir", eff:{flag:{expat:true}, salaire:0.25, bonheur:10, charisme:8, intel:6, relBoost:-14},
      txt:"Tu apprends une langue, un système, et une autre façon d'être seul." },
    { t:"Partir seulement si ton entourage suit", cond:s=>s.relations.some(r=>r.type==="couple"), res:[
      {p:5, txt:"L'autre accepte. Vous partez à deux et ça vous soude.", eff:{flag:{expat:true}, salaire:0.25, bonheur:18, relBoost:12}},
      {p:5, txt:"L'autre refuse. Tu restes et tu y repenses souvent.", eff:{bonheur:-10}}
    ]},
    { t:"Refuser", eff:{bonheur:-4, relBoost:6},
      txt:"Tu restes près des tiens. Ça a de la valeur, même si personne ne la compte." }
  ]
},
{
  id:"ad-divorce", min:28, max:62, w:12, cond:s=>s.flags.marie&&s.relations.some(r=>r.type==="couple"&&r.affection<45),
  titre:"Vie de couple",
  texte:"Vous ne vous parlez plus que pour la logistique. L'un de vous deux finit par prononcer le mot.",
  choix:[
    { t:"Divorcer", eff:{relEnd:true, argent:-9000, bonheur:-18, flag:{divorceAdulte:true}},
      txt:"Un an de procédure, des avocats, et un partage de choses sans valeur qui prend six mois." },
    { t:"Tenter une thérapie de couple", req:{argent:2200}, eff:{argent:-2200}, res:[
      {p:5, txt:"Ça repart. Différemment, plus lucidement, mais ça repart.", eff:{relBoost:26, bonheur:16}},
      {p:5, txt:"Six mois plus tard, la décision est la même mais elle est partagée.", eff:{relEnd:true, argent:-7000, bonheur:-12}}
    ]},
    { t:"Rester ensemble pour les enfants", cond:s=>s.enfants.length>0,
      eff:{bonheur:-16, relBoost:-8, flag:{couplefacade:true}},
      txt:"Vous tiendrez douze ans comme ça. Les enfants s'en apercevront bien avant vous." }
  ]
},
{
  id:"ad-alerte", min:26, max:60, w:11, cond:s=>!!s.job&&!!s.job.entreprise,
  titre:"Travail",
  texte:"Tu découvres que ta boîte fausse des chiffres. Personne d'autre ne semble l'avoir remarqué, ou personne ne le dit.",
  choix:[
    { t:"Alerter en interne", res:[
      {p:5, txt:"Le problème est corrigé discrètement. On te remercie sans témoin.", eff:{bonheur:10, charisme:4}},
      {p:5, txt:"On te met au placard pendant deux ans.", eff:{bonheur:-16, stress:16, salaire:-0.05}}
    ]},
    { t:"Alerter à l'extérieur", res:[
      {p:4, txt:"Enquête, sanction, et un métier que tu ne retrouveras pas dans ce secteur.", eff:{job:null, bonheur:6, charisme:10, flag:{lanceurAlerte:true}}},
      {p:6, txt:"Rien ne sort et ton nom circule. Tu es licencié six mois plus tard.", eff:{job:null, bonheur:-18}}
    ]},
    { t:"Ne rien dire", eff:{bonheur:-10, argent:1500},
      txt:"Tu continues, un peu moins droit qu'avant. Ça se paye en insomnies." },
    { t:"Partir sans faire de bruit", eff:{job:null, bonheur:2, charisme:2},
      txt:"Tu démissionnes sans donner la vraie raison. C'est la sortie propre et lâche." }
  ]
},
{
  id:"ad-ami-mort", min:30, max:70, w:10,
  titre:"Imprévu",
  texte:"Un ami de vingt ans meurt brutalement. Tu apprends la nouvelle par un message groupé.",
  choix:[
    { t:"Organiser quelque chose pour les autres", eff:{bonheur:-12, charisme:10, relBoost:10},
      txt:"Tu tiens tout le monde debout pendant une semaine. Tu t'effondres le dimanche suivant." },
    { t:"Te retirer complètement", eff:{bonheur:-20, charisme:-6},
      txt:"Tu ne vas même pas à l'enterrement. Personne ne t'en veut, sauf toi." },
    { t:"Changer quelque chose dans ta vie", eff:{bonheur:-8, intel:6, sante:8, flag:{electrochoc:true}},
      txt:"Tu arrêtes deux ou trois choses et tu en commences une. Ça tient, cette fois." }
  ]
},
{
  id:"ad-parents-dependants", min:42, max:68, w:12, cond:s=>s.relations.some(r=>r.type==="parent"&&r.age>75),
  titre:"Famille",
  texte:"Ton parent ne peut plus rester seul. Il faut trancher, et personne d'autre dans la famille ne veut le faire.",
  choix:[
    { t:"Le prendre chez toi", eff:{bonheur:-10, sante:-6, relBoost:-8, stress:20, flag:{aidant:true}},
      txt:"Trois ans de vigilance permanente. Tu ne le regretteras pas, tu en garderas une fatigue." },
    { t:"Payer un établissement", req:{argent:25000}, eff:{argent:-25000, bonheur:-6},
      txt:"Le meilleur que tu puisses financer. Tu y vas tous les dimanches et tu repars mal." },
    { t:"Organiser un maintien à domicile", req:{argent:9000}, eff:{argent:-9000, bonheur:4, charisme:4},
      txt:"Aides, portage des repas, passages infirmiers. Ça tient deux ans et c'était la bonne solution." },
    { t:"Laisser les autres décider", eff:{bonheur:-14, relBoost:-14},
      txt:"On décide sans toi. On te le rappellera à chaque repas de famille." }
  ]
},

{
  id:"mi-secondsouffle", min:46, max:62, w:12,
  titre:"Milieu de vie",
  texte:"Tu réalises un matin que la deuxième moitié a commencé sans prévenir, et qu'elle sera plus courte que la première.",
  choix:[
    { t:"Tout changer maintenant", eff:{bonheur:16, sante:8, argent:-6000, flag:{secondSouffle:true}},
      txt:"Un projet, un sport, une ville. Les gens autour disent crise, tu sais que c'est autre chose." },
    { t:"Changer une seule chose, vraiment", eff:{bonheur:12, sante:5},
      txt:"Une décision, tenue. C'est plus efficace que dix résolutions." },
    { t:"Continuer comme avant", eff:{bonheur:-8},
      txt:"Les journées se ressemblent et les années passent de plus en plus vite." }
  ]
},
{
  id:"mi-jeune-collegue", min:48, max:64, w:11, cond:s=>!!s.job,
  titre:"Travail",
  texte:"On t'adjoint quelqu'un de vingt-cinq ans qui apprend en deux semaines ce qui t'en a pris cinq ans.",
  choix:[
    { t:"Tout lui transmettre", eff:{bonheur:12, charisme:8, relBoost:4},
      txt:"Tu formes ton propre remplaçant en connaissance de cause. C'est une forme de dignité." },
    { t:"Garder tes zones d'expertise", eff:{bonheur:-4, salaire:0.03},
      txt:"Tu restes indispensable sur trois sujets. Ça tient jusqu'à la retraite, de justesse." },
    { t:"Apprendre de lui à ton tour", eff:{intel:8, bonheur:8, competence:true},
      txt:"Tu poses les questions que ton orgueil t'interdisait depuis dix ans." }
  ]
},
{
  id:"se-maison", min:72, max:96, w:16, cond:s=>s.stats.sante<50,
  titre:"Grand âge",
  texte:"Tu es tombé deux fois cette année. La discussion sur la maison arrive, portée par des gens qui t'aiment.",
  choix:[
    { t:"Accepter d'aller en établissement", eff:{sante:10, bonheur:-14, argent:-20000},
      txt:"Chambre 214. Tu emportes trois photos et un fauteuil." },
    { t:"Rester chez toi coûte que coûte", res:[
      {p:5, txt:"Tu tiens. Des passages tous les jours, et ta maison jusqu'au bout.", eff:{bonheur:16, sante:-6}},
      {p:5, txt:"Une chute de plus, cette fois avec fracture.", eff:{sante:-24, bonheur:-12}}
    ]},
    { t:"Emménager chez un de tes enfants", cond:s=>s.enfants.some(e=>e.age>28),
      eff:{bonheur:6, sante:6, enfantAff:-8},
      txt:"Ça se passe bien six mois, puis tout le monde s'use un peu." }
  ]
},
{
  id:"se-transmission", min:68, max:94, w:14,
  titre:"Grand âge",
  texte:"Tu as des choses à transmettre et personne ne t'a rien demandé. Il faut décider ce que tu en fais.",
  choix:[
    { t:"Écrire, tout consigner", eff:{bonheur:16, intel:4, flag:{memoires:true}},
      txt:"Cent quarante pages que trois personnes liront vraiment. C'était pour elles." },
    { t:"Donner de ton vivant", eff:{argent:-40000, bonheur:18, enfantAff:16},
      txt:"Tu vois ce que ça change chez eux. C'est le seul avantage de ne pas attendre." },
    { t:"Ne rien organiser", eff:{bonheur:-6},
      txt:"Ils trouveront bien. Ils se disputeront un peu, comme tout le monde." }
  ]
},

{
  id:"rc-voisin", min:20, max:88, w:5, once:false,
  titre:"Voisinage",
  texte:"Le voisin du dessus fait des travaux depuis quatre mois. Aujourd'hui il a commencé à sept heures un dimanche.",
  choix:[
    { t:"Monter lui parler", res:[
      {p:6, txt:"Il s'excuse, et ça s'arrange. Vous vous saluez, maintenant.", eff:{charisme:5, bonheur:6}},
      {p:4, txt:"Ça finit en cris dans la cage d'escalier.", eff:{bonheur:-10, charisme:-3}}
    ]},
    { t:"Écrire au syndic", eff:{bonheur:-3, intel:2},
      txt:"Une lettre, un accusé de réception, et trois mois avant la moindre réponse." },
    { t:"Encaisser", eff:{bonheur:-7, stress:8},
      txt:"Tu mets un casque. Tu ne dis rien pendant deux ans." }
  ]
},
{
  id:"rc-impots", min:24, max:80, w:5, once:false, cond:s=>s.argent>8000,
  titre:"Argent",
  texte:"Contrôle fiscal. Trois années à justifier, et un formulaire que tu avais rempli au jugé.",
  choix:[
    { t:"Fournir tout ce qu'ils demandent", res:[
      {p:6, txt:"Rien à signaler. Trois semaines de stress pour rien.", eff:{bonheur:-5, stress:12}},
      {p:4, txt:"Un redressement modéré, étalé sur deux ans.", eff:{argent:-4200, bonheur:-8}}
    ]},
    { t:"Prendre un conseil", req:{argent:1500}, eff:{argent:-1500}, res:[
      {p:7, txt:"Le redressement est divisé par trois.", eff:{argent:-1200, bonheur:2}},
      {p:3, txt:"Ça ne change rien, sauf la facture du conseil.", eff:{argent:-3800, bonheur:-8}}
    ]},
    { t:"Traîner et espérer", res:[
      {p:3, txt:"Le dossier se perd quelque part.", eff:{bonheur:6}},
      {p:7, txt:"Majoration pour absence de réponse.", eff:{argent:-6500, bonheur:-14}}
    ]}
  ]
},
{
  id:"rc-vieilami", min:28, max:88, w:5, once:false,
  titre:"Relations",
  texte:"Un ami que tu vois deux fois par an t'annonce qu'il déménage à l'autre bout du pays.",
  choix:[
    { t:"Organiser un vrai au revoir", eff:{bonheur:10, charisme:5, argent:-200},
      txt:"Une soirée à ressortir vingt ans d'histoires. Vous vous appellerez, un peu." },
    { t:"Promettre de venir le voir", eff:{bonheur:3},
      txt:"Tu n'iras pas. Tu le sais déjà en le disant." },
    { t:"Le prendre mal", eff:{bonheur:-8, relBoost:-10},
      txt:"Tu réagis de travers et tu ne sais pas pourquoi. Si, tu sais." }
  ]
}

];

// on ajoute ce lot au corpus principal
EVENTS.push.apply(EVENTS, EVENTS_ARCS);

// micro-evenements supplementaires
FLAVOR.push(
  { min:4, max:12, t:"Tu passes un été entier à construire une cabane qui ne tiendra pas l'hiver." },
  { min:8, max:16, t:"Tu te découvres une passion pour quelque chose que personne autour de toi ne comprend." },
  { min:14, max:22, t:"Tu changes trois fois d'avis sur ce que tu veux faire de ta vie." },
  { min:19, max:35, t:"Tu perds un ami de vue sans dispute, simplement parce que plus personne n'écrit." },
  { min:24, max:45, t:"Tu réalises que tu es devenu l'adulte que tu observais quand tu étais petit." },
  { min:26, max:55, t:"Une année entière file sans que tu saches où elle est passée." },
  { min:30, max:60, t:"Tu croises ton reflet dans une vitrine et tu mets une seconde à te reconnaître." },
  { min:40, max:75, t:"Tu commences à préférer rentrer tôt, et ça ne te dérange plus de le dire." },
  { min:50, max:85, t:"Une chanson de tes vingt ans passe à la radio. Elle est classée en musique d'ambiance." },
  { min:65, max:98, t:"Tu connais par cœur le trajet jusqu'à la pharmacie." }
);
