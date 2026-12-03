const EVENTS_SPORTS = [

{
  id:"sp-licence", min:10, max:13, w:18, cond:s=>s.flags.sportEnfance&&!s.flags.competiteur,
  titre:"Sport",
  texte:s=>s.flags.sportEnfance === "natation"
    ? "L'entraîneur te propose de passer en groupe compétition. Cinq séances par semaine, dont deux avant l'école."
    : "L'entraîneur te fait monter dans l'équipe qui joue le championnat. Match tous les samedis, à l'autre bout du département une fois sur deux.",
  choix:[
    { t:"Accepter", eff:{flag:{competiteur:true}, physique:8, sante:3, bonheur:8, intel:-2},
      txt:"Tes week-ends ne t'appartiennent plus, et tu ne t'en plains pas une seule fois." },
    { t:"Accepter, et t'entraîner en plus", eff:{flag:{competiteur:true, acharne:true}, physique:12, sante:2, bonheur:4, intel:-4, charisme:-2},
      txt:"Tu es le premier arrivé et le dernier parti. Les autres trouvent ça bizarre, l'entraîneur non." },
    { t:"Rester dans le groupe loisir", eff:{physique:4, bonheur:6, charisme:3},
      txt:"Le mercredi, les copains, et personne pour te chronométrer." }
  ]
},

{
  id:"te-academie", min:12, max:16, w:30,
  cond:s=>s.stats.physique>58&&!s.flags.voieSport&&!s.flags.centreFormation,
  titre:"Tennis",
  texte:"Ton entraîneur du club prend tes parents à part après un tournoi de comité. Il parle d'une académie, de quatre entraînements par semaine, et d'une somme par an.",
  choix:[
    { t:"Vous payez l'académie", req:{argent:2600}, eff:{argent:-2600, flag:{voieSport:"tennis", tennisEspoir:true}, physique:9, bonheur:10, intel:-3},
      txt:"Cinq mille euros par an, les déplacements en plus. Personne ne dit à voix haute ce que ça représente à la maison." },
    { t:"Vous demandez au club de vous aider", cond:s=>s.stats.charisme>44, res:[
      {p:6, txt:"Le club prend la moitié à sa charge, en échange de quoi tu porteras ses couleurs partout.",
        eff:{argent:-2400, flag:{voieSport:"tennis", tennisEspoir:true, redevable:true}, physique:9, bonheur:12}},
      {p:4, txt:"Le club n'a pas les moyens. L'entraîneur est gêné, tes parents aussi.", eff:{bonheur:-10, physique:3}}
    ]},
    { t:"Continuer en club, sans plus", eff:{physique:5, bonheur:4},
      txt:"Deux entraînements par semaine et les tournois du coin. Tu resteras un bon joueur de club toute ta vie." }
  ]
},
{
  id:"te-junior", min:15, max:18, w:30, cond:s=>s.flags.tennisEspoir&&!s.flags.tennisFini&&!s.job,
  titre:"Tennis",
  texte:"Les tournois juniors décident de tout. À dix-huit ans, soit tu as un classement qui ouvre des portes, soit tu n'as rien.",
  choix:[
    { t:"Arrêter les cours par correspondance et tout donner", eff:{intel:-8, physique:8, stress:16}, res:[
      {p:5, txt:"Classement national, une wild card pour un tournoi professionnel, et un agent qui appelle.",
        eff:{flag:{tennisClasse:true}, charisme:8, bonheur:22}},
      {p:5, txt:"Tu plafonnes en régional. À dix-huit ans, sans diplôme et sans classement.",
        eff:{flag:{tennisFini:true}, bonheur:-24}}
    ]},
    { t:"Mener les deux de front", eff:{stress:22, bonheur:-6}, res:[
      {p:3, txt:"Le bac et le classement. Deux ans sans un seul week-end libre.", eff:{flag:{tennisClasse:true}, intel:4, bonheur:16}},
      {p:7, txt:"Ni l'un ni l'autre vraiment. Tu passes le bac de justesse et tu ranges les raquettes.",
        eff:{flag:{tennisFini:true}, bonheur:-14}}
    ]},
    { t:"Arrêter maintenant", eff:{flag:{tennisFini:true}, intel:6, bonheur:-8},
      txt:"Six ans d'académie pour un niveau de club. Tes parents ne t'en parleront plus jamais." }
  ]
},
{
  id:"te-circuit", min:18, max:24, w:34, cond:s=>s.flags.tennisClasse&&!s.job&&!s.flags.tennisFini,
  titre:"Tennis",
  texte:"Le circuit secondaire, c'est des vols payés de ta poche, des hôtels partagés à trois, et un chèque qui ne couvre pas le voyage quand tu perds au premier tour.",
  choix:[
    { t:"Partir sur le circuit", eff:{jobId:"tennispro", flag:{aEtePro:true}, argent:-8000, stress:20, bonheur:16},
      txt:"Trente semaines par an à l'étranger. La première année coûte plus qu'elle ne rapporte, tout le monde te l'avait dit." },
    { t:"Chercher un sponsor d'abord", cond:s=>s.stats.charisme>60, res:[
      {p:5, txt:"Une entreprise régionale met vingt mille euros sur la table pour deux ans.",
        eff:{jobId:"tennispro", flag:{aEtePro:true}, argent:20000, charisme:6, bonheur:20}},
      {p:5, txt:"Personne ne mise sur quelqu'un classé au-delà de la cinq centième place.", eff:{bonheur:-10}}
    ]},
    { t:"Passer le diplôme d'enseignant", eff:{flag:{tennisFini:true}, embauche:true, intel:5, bonheur:4},
      txt:"Tu enseignes dans le club où tu as commencé. Les gamins ne savent pas que tu as été classé." }
  ]
},
{
  id:"te-percee", min:20, max:30, w:26, cond:s=>s.job&&s.job.id==="tennispro",
  titre:"Tennis",
  texte:"Un tableau de qualifications dans un grand tournoi. Trois matchs à gagner pour entrer dans le tableau principal, et voir ton nom sur une affiche.",
  choix:[
    { t:"Y aller sans rien changer", res:[
      {p:3, txt:"Tu passes les qualifications et tu tombes sur une tête de série au deuxième tour. Le chèque change ton année.",
        eff:{promo:true, argent:45000, salaire:0.3, charisme:10, bonheur:26}},
      {p:7, txt:"Battu{e} au dernier tour de qualifications. Deux mille euros, moins le voyage.", eff:{argent:1200, bonheur:-12}}
    ]},
    { t:"Payer un préparateur et un kiné pour la saison", req:{argent:15000}, eff:{argent:-15000, physique:6}, res:[
      {p:5, txt:"Le corps tient sur trois tournois d'affilée. Tu gagnes plus de matchs en deux mois qu'en deux ans.",
        eff:{promo:true, salaire:0.35, bonheur:24}},
      {p:5, txt:"Une déchirure en avril. Quinze mille euros pour regarder la saison à la télé.", eff:{physique:-8, bonheur:-20}}
    ]}
  ]
},
{
  id:"te-fin", min:28, max:36, w:32, cond:s=>s.job&&s.job.id==="tennispro",
  titre:"Tennis",
  texte:"Le dos ne récupère plus entre deux tournois, et les qualifications se jouent contre des joueurs qui avaient dix ans quand tu as commencé.",
  choix:[
    { t:"Ouvrir ton académie", req:{argent:30000}, eff:{argent:-30000, job:null, flag:{tennisFini:true, academie:true}, salaire:0.2, bonheur:14},
      txt:"Quatre courts, un nom sur le portail, et des parents qui te parlent d'un enfant très prometteur." },
    { t:"Entraîner en club", eff:{job:null, embauche:true, flag:{tennisFini:true}, bonheur:6},
      txt:"Tu enseignes le revers à des adultes qui ne progresseront jamais et qui adorent ça. Toi aussi, finalement." },
    { t:"Jouer une saison de trop", eff:{sante:-10, argent:-6000, bonheur:-16}, res:[
      {p:4, txt:"Un dernier tableau principal, et une ovation qui vaut le déficit.", eff:{job:null, flag:{tennisFini:true}, bonheur:24}},
      {p:6, txt:"Douze défaites au premier tour et un compte vide. Tu arrêtes sans que personne le remarque.",
        eff:{job:null, flag:{tennisFini:true}, bonheur:-18}}
    ]}
  ]
},

{
  id:"cy-club", min:14, max:18, w:9,
  cond:s=>s.stats.physique>60&&!s.flags.voieSport&&!s.flags.centreFormation,
  titre:"Cyclisme",
  texte:"Le club cyclo part tous les dimanches à sept heures. Cent vingt kilomètres, et personne ne t'attend si tu lâches.",
  choix:[
    { t:"T'accrocher toute la saison", eff:{flag:{voieSport:"cyclisme", cycloClub:true}, physique:12, sante:5, bonheur:8},
      txt:"En septembre c'est toi qui fais le rythme dans les côtes. Les anciens commencent à parler de toi ailleurs." },
    { t:"T'entraîner seul en plus", eff:{flag:{voieSport:"cyclisme", cycloClub:true, bosseur:true}, physique:16, sante:3, bonheur:4, charisme:-3},
      txt:"Vingt heures par semaine, seul{e}, par tous les temps. Tu n'as plus vraiment d'amis en dehors du vélo." },
    { t:"Y aller pour le plaisir", eff:{physique:6, sante:4, bonheur:6},
      txt:"Le café d'après, la tarte, les histoires. C'est peut-être ça le vrai sujet." }
  ]
},
{
  id:"cy-contrat", min:18, max:24, w:32, cond:s=>s.flags.cycloClub&&!s.job&&!s.flags.cycloFini,
  titre:"Cyclisme",
  texte:"Une équipe continentale te propose un contrat d'un an. Le salaire tient dans le bas de la grille et il faut être libre du 1er février au 15 octobre.",
  choix:[
    { t:"Signer", eff:{jobId:"cyclopro", flag:{aEtePro:true}, bonheur:22, physique:6, stress:14},
      txt:"Un vélo à ton nom, un dossard, et l'obligation d'être au service d'un leader que tu ne connais pas encore." },
    { t:"Signer et garder ton emploi à mi-temps", cond:s=>!!s.job, eff:{jobId:"cyclopro", flag:{aEtePro:true}, salaire:0.15, stress:26, bonheur:12},
      txt:"Personne ne fait ça et tout le monde comprend pourquoi. Tu dors six heures par nuit pendant deux ans." },
    { t:"Refuser, ce n'est pas un métier", eff:{flag:{cycloFini:true}, embauche:true, bonheur:-10},
      txt:"Tu continues en amateur le dimanche, avec un vrai salaire le reste de la semaine." }
  ]
},
{
  id:"cy-produit", min:19, max:32, w:24, cond:s=>s.job&&s.job.id==="cyclopro"&&!s.flags.cycloChoixFait,
  titre:"Cyclisme",
  texte:"Un soignant de l'équipe te parle d'un protocole, à mots couverts, dans une chambre d'hôtel. Il dit que tout le monde le fait et que ça ne se voit pas.",
  choix:[
    { t:"Refuser", eff:{flag:{cycloChoixFait:true, propre:true}, bonheur:8, salaire:-0.1},
      txt:"Tu restes équipier toute ta carrière. Tu dormiras bien, ce qui n'a pas de prix et pas de salaire non plus." },
    { t:"Accepter", eff:{flag:{cycloChoixFait:true, charge:true}, physique:12, bonheur:-6, sante:-8}, res:[
      {p:6, txt:"Deux saisons remarquables. Tu ne parles à personne de ce que tu ranges dans ta trousse de toilette.",
        eff:{promo:true, salaire:0.4, bonheur:14}},
      {p:4, txt:"Contrôle positif un matin de juin. Suspension de quatre ans, ce qui veut dire fin de carrière.",
        eff:{job:null, flag:{cycloFini:true, dechu:true}, charisme:-18, bonheur:-34}}
    ]},
    { t:"En parler à quelqu'un", eff:{flag:{cycloChoixFait:true, propre:true}, charisme:-10, bonheur:-12},
      txt:"L'équipe ne renouvelle pas ton contrat en novembre, pour des raisons sportives évidemment." }
  ]
},
{
  id:"cy-chute", min:19, max:34, w:22, cond:s=>s.job&&s.job.id==="cyclopro",
  titre:"Cyclisme",
  texte:"Une bordure, une roue touchée, et quarante coureurs par terre à soixante kilomètres heure.",
  choix:[
    { t:"Remonter sur le vélo", eff:{sante:-10, physique:-4, charisme:6, bonheur:6},
      txt:"Clavicule fissurée, maillot en lambeaux, et l'arrivée à quinze minutes. L'équipe s'en souviendra." },
    { t:"Abandonner et te soigner correctement", eff:{sante:-6, bonheur:-8, salaire:-0.05},
      txt:"Six semaines d'arrêt. La saison est finie en avril." },
    { t:"Revenir trop vite", eff:{sante:-14, physique:-6}, res:[
      {p:4, txt:"Tu reprends pour les derniers objectifs et tu tiens.", eff:{bonheur:10, promo:true}},
      {p:6, txt:"Rechute, plaque, et une peur du peloton qui ne repartira jamais complètement.",
        eff:{flag:{peurPeloton:true}, sante:-10, bonheur:-20}}
    ]}
  ]
},
{
  id:"cy-grandtour", min:21, max:35, w:20, cond:s=>s.job&&s.job.id==="cyclopro"&&s.job.annees>=3,
  titre:"Cyclisme",
  texte:"Ton nom est sur la liste des huit pour le grand tour. Trois semaines, et un rôle d'équipier au service d'un autre.",
  choix:[
    { t:"Faire ton travail d'équipier", eff:{physique:-6, sante:-6, argent:8000, bonheur:16},
      txt:"Tu passes trois semaines à porter des bidons et à te relever dans les cols. Ton leader finit cinquième grâce à toi." },
    { t:"Tenter ton échappée", res:[
      {p:3, txt:"Étape gagnée en solitaire. Une minute de ta vie que tu reverras cent fois.",
        eff:{promo:true, salaire:0.45, charisme:16, bonheur:34, argent:14000}},
      {p:7, txt:"Repris à quatre kilomètres, cuit, hors délai le lendemain.", eff:{sante:-8, bonheur:-14}}
    ]},
    { t:"Renoncer, tu n'es pas prêt{e}", eff:{bonheur:-10, salaire:-0.08},
      txt:"L'équipe prend quelqu'un d'autre. On ne te le proposera pas deux fois." }
  ]
},
{
  id:"cy-fin", min:30, max:40, w:30, cond:s=>s.job&&s.job.id==="cyclopro",
  titre:"Cyclisme",
  texte:"À trente-quatre ans, on ne prolonge plus les équipiers. Le directeur sportif te le dit sur un parking, entre deux camions.",
  choix:[
    { t:"Passer directeur sportif", cond:s=>s.stats.charisme>52, eff:{job:null, embauche:true, flag:{cycloFini:true}, bonheur:12},
      txt:"Tu passes de l'autre côté du pare-brise, à crier des consignes dans une oreillette." },
    { t:"Ouvrir un magasin de cycles", req:{argent:25000}, eff:{argent:-25000, job:null, flag:{cycloFini:true, commerce:true}, salaire:0.1, bonheur:10},
      txt:"Réparations, vélos électriques et clients qui te racontent leur dimanche. C'est plus reposant qu'espéré." },
    { t:"Rien de prévu", eff:{job:null, flag:{cycloFini:true}, bonheur:-18},
      txt:"Quinze ans à ne faire que ça, et un corps qui réclame quatre heures de vélo par jour sans raison." }
  ]
},

{
  id:"bo-salle", min:14, max:20, w:30,
  cond:s=>s.stats.physique>55&&!s.flags.voieSport&&!s.flags.centreFormation,
  titre:"Boxe",
  texte:"La salle est au sous-sol d'un gymnase, la licence coûte quarante euros l'année, et personne ne te demande d'où tu viens.",
  choix:[
    { t:"T'y mettre sérieusement", eff:{argent:-40, flag:{voieSport:"boxe", boxeSalle:true}, physique:12, charisme:4, bonheur:10, stress:-10},
      txt:"Six séances par semaine. L'entraîneur te corrige la garde pendant trois mois avant de te laisser toucher un sac." },
    { t:"Y aller pour te défendre", eff:{argent:-40, flag:{voieSport:"boxe", boxeSalle:true}, physique:7, charisme:3, bonheur:5},
      txt:"Tu apprends surtout à éviter les situations où ça sert. C'est le vrai enseignement de la salle." },
    { t:"Laisser tomber au bout d'un mois", eff:{bonheur:-2},
      txt:"Trop tôt le matin, trop dur, trop tout. Tu gardes les bandages dans un tiroir." }
  ]
},
{
  id:"bo-amateur", min:16, max:24, w:30, cond:s=>s.flags.boxeSalle&&!s.flags.boxeFini&&!s.flags.boxePro,
  titre:"Boxe",
  texte:"Championnats amateurs, trois rounds de trois minutes, un casque, et une salle où ta famille est assise au troisième rang.",
  choix:[
    { t:"Enchaîner les combats", eff:{physique:8, sante:-6, charisme:6}, res:[
      {p:6, txt:"Douze victoires, deux défaites, et un titre régional. Un manager te laisse sa carte.",
        eff:{flag:{boxeEspoir:true}, bonheur:20}},
      {p:4, txt:"Tu prends une correction en demi-finale et tu mets six mois à revenir.", eff:{sante:-8, bonheur:-14}}
    ]},
    { t:"Boxer et garder ton travail", eff:{physique:5, sante:-3, stress:12}, res:[
      {p:5, txt:"Entraînement le soir, combats le samedi, réveil à cinq heures le lundi. Tu montes quand même un titre régional, et le manager s'en fiche que tu sois plombier.",
        eff:{flag:{boxeEspoir:true}, bonheur:14}},
      {p:5, txt:"Entraînement le soir, combats le samedi, réveil à cinq heures le lundi. Des milliers de gens font exactement ça et n'en tirent rien d'autre que la fierté.",
        eff:{bonheur:8}}
    ]},
    { t:"Arrêter la compétition", eff:{flag:{boxeFini:true}, physique:3, bonheur:2},
      txt:"Tu continues à t'entraîner sans monter sur un ring. Ton nez te remercie." }
  ]
},
{
  id:"bo-pro", min:18, max:30, w:32, cond:s=>s.flags.boxeEspoir&&!s.job&&!s.flags.boxeFini,
  titre:"Boxe",
  texte:"Passer professionnel veut dire quatre combats par an à mille cinq cents euros, sans casque, contre des gens payés pour te faire tomber.",
  choix:[
    { t:"Passer pro et vivre de ça", eff:{jobId:"boxpro", flag:{aEtePro:true}, sante:-6, bonheur:18, stress:16},
      txt:"Douze mille euros par an avant les frais de manager. Tu manges du riz et tu es plus heureu{se} que jamais." },
    { t:"Passer pro en gardant un travail", cond:s=>!!s.job, eff:{flag:{boxeDoubleVie:true}, sante:-5, stress:22, argent:4000, bonheur:14},
      txt:"Chantier le jour, salle le soir, combat le samedi. C'est comme ça que ça se passe pour la plupart." },
    { t:"Rester amateur", eff:{flag:{boxeFini:true}, bonheur:-6, sante:3},
      txt:"Le manager arrête de rappeler au bout de deux mois." }
  ]
},
{
  id:"bo-titre", min:21, max:36, w:24, cond:s=>s.job&&s.job.id==="boxpro"&&s.job.annees>=2,
  titre:"Boxe",
  texte:"Une ceinture nationale se libère, et on te propose le combat. Trois semaines de préparation, dix kilos à perdre.",
  choix:[
    { t:"Prendre le combat", eff:{sante:-8, physique:4}, res:[
      {p:4, txt:"Décision unanime en ta faveur. Champion{ne} national{e}, et une bourse qui vaut trois ans de salaire.",
        eff:{promo:true, argent:40000, salaire:0.6, charisme:16, bonheur:32}},
      {p:6, txt:"Arrêt à l'appel du huitième round. On te dit que tu as fait un beau combat, ce qui ne veut rien dire.",
        eff:{sante:-14, bonheur:-18, argent:6000}}
    ]},
    { t:"Demander plus de préparation", eff:{bonheur:-6},
      txt:"Ils donnent le combat à un autre. Il devient champion et tu regardes ça chez toi." }
  ]
},
{
  id:"bo-coups", min:24, max:44, w:22, cond:s=>s.job&&s.job.id==="boxpro"&&s.job.annees>=4,
  titre:"Boxe",
  texte:"Le médecin de la fédération te fait passer un examen neurologique. Il regarde l'écran longtemps, puis il pose ses lunettes.",
  choix:[
    { t:"Arrêter tout de suite", eff:{job:null, flag:{boxeFini:true}, sante:6, bonheur:-16},
      txt:"À trente-deux ans, sans diplôme, avec des mains qui ne servent plus à rien d'autre." },
    { t:"Prendre un autre avis", eff:{argent:-800, stress:14}, res:[
      {p:5, txt:"Le second médecin est rassurant. Tu continues deux ans, prudemment.", eff:{bonheur:10, sante:-6}},
      {p:5, txt:"Le second confirme le premier. Cette fois tu entends.", eff:{job:null, flag:{boxeFini:true, sequelles:true}, sante:-10, bonheur:-20}}
    ]},
    { t:"Continuer sans rien dire", eff:{flag:{sequelles:true}, sante:-18, bonheur:6, argent:9000},
      txt:"Quatre combats de plus, bien payés. Les mots te manqueront parfois, à cinquante ans, au milieu d'une phrase." }
  ]
},
{
  id:"bo-fin", min:30, max:46, w:28, cond:s=>s.job&&s.job.id==="boxpro"&&s.job.annees>=6,
  titre:"Boxe",
  texte:"On te propose un dernier combat, à l'étranger, contre un jeune invaincu qu'on prépare pour un titre. La bourse est le double de d'habitude.",
  choix:[
    { t:"Refuser et ouvrir ta salle", req:{argent:12000}, eff:{argent:-12000, job:null, flag:{boxeFini:true, salle:true}, salaire:0.15, bonheur:20},
      txt:"Un sous-sol, six sacs, et des gamins du quartier qui viennent pour les mêmes raisons que toi à l'époque." },
    { t:"Entraîner en club", eff:{job:null, embauche:true, flag:{boxeFini:true}, bonheur:10},
      txt:"Tu tiens les pattes d'ours quatre soirs par semaine et tu cries les mêmes phrases que ton entraîneur." },
    { t:"Prendre le combat", eff:{argent:18000}, res:[
      {p:2, txt:"Tu le mets au tapis au quatrième. Personne ne s'y attendait, surtout pas lui.",
        eff:{job:null, flag:{boxeFini:true}, charisme:14, bonheur:28}},
      {p:8, txt:"Trois rounds, et un retour en avion avec l'arcade recousue. C'était le rôle qu'on t'avait donné.",
        eff:{job:null, flag:{boxeFini:true, sequelles:true}, sante:-16, bonheur:-14}}
    ]}
  ]
},

{
  id:"ha-selection", min:15, max:18, w:9,
  cond:s=>s.stats.physique>58&&!s.flags.voieSport&&!s.flags.centreFormation,
  titre:"Handball",
  texte:"Sélection régionale, un week-end de détection à cent kilomètres. Quarante joueurs, deux places en pôle espoir.",
  choix:[
    { t:"Y aller à fond", eff:{physique:10, bonheur:8}, res:[
      {p:4, txt:"Pôle espoir. Internat, deux entraînements par jour, et le lycée entre les deux.",
        eff:{flag:{voieSport:"handball", handEspoir:true}, physique:8, intel:-3, bonheur:16}},
      {p:6, txt:"Pas retenu{e}. On te dit de retravailler ton pied gauche et de revenir l'an prochain.",
        eff:{flag:{voieSport:"handball", handClub:true}, bonheur:-10}}
    ]},
    { t:"Rester dans ton club", eff:{flag:{voieSport:"handball", handClub:true}, physique:7, charisme:5, bonheur:6},
      txt:"L'équipe première du club, les déplacements en minibus, et le troisième mi-temps." }
  ]
},
{
  id:"ha-pro", min:18, max:26, w:32, cond:s=>(s.flags.handEspoir||s.flags.handClub)&&!s.job&&!s.flags.handFini,
  titre:"Handball",
  texte:"Un club de deuxième division te propose un contrat. Il faut savoir que la moitié de l'effectif travaille à côté.",
  choix:[
    { t:"Signer et ne faire que ça", cond:s=>s.flags.handEspoir, eff:{jobId:"handpro", flag:{aEtePro:true}, bonheur:20, physique:6, stress:12},
      txt:"Trente-cinq mille euros par an, une salle de mille places, et des trajets en car le samedi." },
    { t:"Signer et garder un travail à côté", eff:{jobId:"handpro", flag:{aEtePro:true}, salaire:-0.4, argent:9000, stress:24, bonheur:12},
      txt:"Entrepôt le matin, entraînement le soir, match le week-end. Tu es fatigué{e} depuis trois ans." },
    { t:"Arrêter le haut niveau", eff:{flag:{handFini:true}, embauche:true, bonheur:-8, physique:3},
      txt:"Tu joues en régional le dimanche, avec les copains, et tu ne t'en portes pas plus mal." }
  ]
},
{
  id:"ha-epaule", min:20, max:34, w:24, cond:s=>s.job&&s.job.id==="handpro",
  titre:"Handball",
  texte:"L'épaule droite lâche sur un tir en suspension. Le chirurgien parle de six mois et d'un retour possible.",
  choix:[
    { t:"Opération et rééducation complète", eff:{sante:-8, physique:-6, bonheur:-12, salaire:-0.05}, res:[
      {p:6, txt:"Tu reviens en février, moins puissant{e}, plus adroit{e}.", eff:{physique:5, bonheur:14}},
      {p:4, txt:"L'épaule ne tient pas au troisième match. Le club ne prolonge pas.",
        eff:{job:null, flag:{handFini:true, sequelles:true}, bonheur:-22}}
    ]},
    { t:"Infiltrations et finir la saison", eff:{sante:-12, flag:{sequelles:true}, charisme:6},
      txt:"Tu joues le maintien avec une épaule qui ne lève plus au-dessus de l'horizontale à l'entraînement." }
  ]
},
{
  id:"ha-monte", min:20, max:34, w:22, cond:s=>s.job&&s.job.id==="handpro"&&s.job.annees>=3,
  titre:"Handball",
  texte:"Barrages d'accession. Deux matchs pour monter en première division, avec ce que ça change en salaire et en exposition.",
  choix:[
    { t:"Prendre tes responsabilités", res:[
      {p:4, txt:"Tu marques le but de la montée à la dernière seconde. Le club te prolonge et double ton salaire.",
        eff:{promo:true, salaire:0.7, charisme:14, bonheur:32}},
      {p:6, txt:"Ton tir passe au-dessus. Personne ne te le reproche à voix haute et tout le monde y pense.",
        eff:{bonheur:-20, charisme:-6}}
    ]},
    { t:"Jouer simple", eff:{bonheur:4}, res:[
      {p:5, txt:"Le club monte sans que tu sois décisif. Tu montes avec, c'est déjà beaucoup.", eff:{promo:true, salaire:0.4, bonheur:20}},
      {p:5, txt:"Défaite de trois buts. Une saison de plus au même niveau.", eff:{bonheur:-10}}
    ]}
  ]
},
{
  id:"ha-fin", min:30, max:40, w:30, cond:s=>s.job&&s.job.id==="handpro",
  titre:"Handball",
  texte:"Trente-quatre ans, deux genoux fatigués, et un club qui te propose de rester dans l'organigramme plutôt que sur le terrain.",
  choix:[
    { t:"Entraîner les jeunes du club", eff:{job:null, embauche:true, flag:{handFini:true}, bonheur:14},
      txt:"Les moins de quinze ans, quatre soirs par semaine. Tu retrouves des gestes que tu croyais avoir oubliés." },
    { t:"Passer le concours de professeur de sport", cond:s=>s.stats.intel>50, eff:{job:null, embauche:true, flag:{handFini:true}, intel:6, argent:-1200, bonheur:10},
      txt:"Un an de préparation à trente-cinq ans, avec des candidats qui ont l'âge de tes premiers coéquipiers." },
    { t:"Descendre en régional et jouer encore", eff:{job:null, embauche:true, flag:{handFini:true}, physique:-4, bonheur:6},
      txt:"Deux entraînements par semaine, un vrai travail à côté, et le plaisir intact du samedi soir." }
  ]
},

{
  id:"sp-clubadulte", min:20, max:46, w:12,
  cond:s=>!s.flags.voieSport&&!s.flags.clubAmateur&&!s.flags.sportArrete&&s.stats.physique>42,
  titre:"Sport",
  texte:"Un collègue cherche du monde pour compléter une équipe le dimanche. Niveau départemental, troisième division, vestiaire qui sent le camphre.",
  choix:[
    { t:"T'inscrire", eff:{argent:-180, flag:{clubAmateur:true}, physique:6, sante:4, charisme:6, bonheur:10, stress:-8},
      txt:"Licence, maillot floqué à ton nom, et douze personnes qui comptent sur toi le dimanche matin." },
    { t:"T'inscrire en loisir, sans compétition", eff:{argent:-120, flag:{clubAmateur:true, loisir:true}, physique:5, sante:4, bonheur:8, stress:-10},
      txt:"Le mardi soir, sans arbitre et sans classement. Personne ne s'engueule, ou presque." },
    { t:"Refuser, tu n'as pas le temps", eff:{bonheur:-2},
      txt:"Entre le travail et la maison, tu as calculé qu'il ne restait rien. Le calcul est juste et c'est bien le problème." }
  ]
},
{
  id:"sp-dimanche", min:21, max:52, w:9, once:false, cond:s=>s.flags.clubAmateur&&!s.flags.sportArrete,
  titre:"Sport",
  texte:"Match à neuf heures, à quarante kilomètres, un dimanche de novembre où il pleut depuis jeudi.",
  choix:[
    { t:"Y aller", eff:{physique:3, charisme:3, bonheur:6, sante:-1},
      txt:"Vous perdez de deux buts et vous restez deux heures à la buvette. Personne ne se souvient du score le mardi." },
    { t:"Rester au chaud", eff:{bonheur:-3, charisme:-2},
      txt:"Ils jouent à dix. On te le rappellera pendant six mois." }
  ]
},
{
  id:"sp-blessure35", min:30, max:48, w:16, cond:s=>s.flags.clubAmateur&&!s.flags.genouAmateur&&!s.flags.sportArrete,
  titre:"Sport",
  texte:"Un appui sur un terrain gelé, et le genou part. À trente-six ans, ce n'est plus une blessure, c'est un avertissement.",
  choix:[
    { t:"Opération et six mois d'arrêt", eff:{argent:-700, flag:{genouAmateur:true}, sante:-5, physique:-5, bonheur:-8},
      txt:"Tu reviens en septembre, plus lent{e}, en défense centrale, ce qui est une façon polie de vieillir." },
    { t:"Jouer avec, comme tout le monde", eff:{flag:{genouAmateur:true, sequelles:true}, sante:-9, physique:-3, bonheur:4},
      txt:"Une genouillère, un anti-inflammatoire avant le match, et vingt ans plus tard un escalier qui te rappelle ce dimanche." },
    { t:"Arrêter la compétition", eff:{flag:{genouAmateur:true, loisir:true}, sante:3, bonheur:-6},
      txt:"Tu passes au foot en salle du jeudi. Ce n'est pas pareil et tu le dis souvent." }
  ]
},
{
  id:"sp-veterans", min:40, max:62, w:12, cond:s=>s.flags.clubAmateur&&!s.flags.sportArrete,
  titre:"Sport",
  texte:"L'équipe vétérans se monte : mêmes joueurs qu'il y a vingt ans, mêmes blagues, quinze kilos de plus par personne.",
  choix:[
    { t:"En être", eff:{physique:4, sante:3, charisme:6, bonheur:12, stress:-10},
      txt:"Un match par mois, une troisième mi-temps par match, et des gens qui te connaissent depuis la vingtaine." },
    { t:"Passer ton tour", eff:{bonheur:-4},
      txt:"Tu te dis que tu reprendras quand tu auras le temps, en sachant très bien ce que ça veut dire." }
  ]
},
{
  id:"sp-benevole", min:32, max:66, w:12, cond:s=>(s.flags.clubAmateur||s.flags.aEtePro)&&!s.flags.dirigeantClub,
  titre:"Sport",
  texte:"Le club cherche quelqu'un pour encadrer les enfants le samedi matin. Le président te le demande trois fois, la troisième au téléphone un dimanche soir.",
  choix:[
    { t:"Prendre l'équipe", eff:{flag:{dirigeantClub:true}, charisme:8, bonheur:14, stress:6},
      txt:"Vingt gamins de neuf ans, des parents qui se croient sélectionneurs, et deux ou trois moments par an qui valent tout le reste." },
    { t:"Prendre la trésorerie plutôt", eff:{flag:{dirigeantClub:true}, intel:4, bonheur:6, stress:10},
      txt:"Les subventions, les licences, la buvette. Tu découvres qu'un club de village est une petite entreprise." },
    { t:"Refuser", eff:{bonheur:-3},
      txt:"Quelqu'un d'autre le fera. C'est ce que tout le monde répond, et c'est pour ça qu'il rappelle trois fois." }
  ]
},
{
  id:"sp-defi", min:24, max:56, w:10, cond:s=>s.stats.physique>40&&!s.flags.defiSportif,
  titre:"Sport",
  texte:"Un collègue t'inscrit d'office au semi-marathon de la ville. Il reste quatre mois, et tu n'as pas couru depuis le lycée.",
  choix:[
    { t:"T'entraîner sérieusement", eff:{flag:{defiSportif:true}, physique:8, sante:6, stress:-10}, res:[
      {p:7, txt:"Fini en une heure cinquante-deux. Tu pleures un peu sur la ligne, ce que tu n'expliques à personne.", eff:{bonheur:18}},
      {p:3, txt:"Périostite à six semaines de la course. Quatre mois d'entraînement pour regarder le départ.", eff:{physique:-3, bonheur:-10}}
    ]},
    { t:"Y aller sans préparation", eff:{flag:{defiSportif:true}, sante:-4}, res:[
      {p:4, txt:"Fini en marchant les cinq derniers kilomètres. Fini quand même.", eff:{bonheur:10, physique:2}},
      {p:6, txt:"Abandon au douzième kilomètre, ramassé{e} par la voiture-balai devant des gens de ton travail.", eff:{bonheur:-12}}
    ]},
    { t:"Te désinscrire", eff:{bonheur:-2},
      txt:"Il te charrie pendant deux semaines, puis il oublie. Toi, un peu moins." }
  ]
},
{
  id:"sp-salle", min:20, max:54, w:8, once:false, cond:s=>!s.flags.voieSport,
  titre:"Sport",
  texte:"Abonnement en salle signé le 3 janvier, engagement douze mois, prélèvement le 5 de chaque mois.",
  choix:[
    { t:"Y aller vraiment", eff:{argent:-420, physique:7, sante:5, apparence:3, bonheur:6},
      txt:"Trois fois par semaine pendant un an. Les gens te demandent ce que tu as changé." },
    { t:"Y aller en janvier et en février", eff:{argent:-420, physique:2, bonheur:-4},
      txt:"Onze passages, cinq cent quarante euros. La salle compte sur exactement ce comportement pour exister." }
  ]
},
{
  id:"sp-arret", min:46, max:68, w:14, cond:s=>s.flags.clubAmateur&&!s.flags.sportArrete,
  titre:"Sport",
  texte:"Tu regardes le calendrier de la saison qui arrive et, pour la première fois, l'idée de reprendre te fatigue avant même de commencer.",
  choix:[
    { t:"Raccrocher proprement", eff:{flag:{sportArrete:true}, bonheur:-6, physique:-3},
      txt:"Un dernier match, un pot, un maillot encadré derrière le bar. Tu y retournes en spectateur pendant des années." },
    { t:"Continuer une saison de trop", eff:{sante:-6, physique:-4, bonheur:4}, res:[
      {p:5, txt:"Tu finis la saison au courage et tu arrêtes en juin, sans cérémonie.", eff:{flag:{sportArrete:true}, bonheur:-4}},
      {p:5, txt:"Déchirure au mollet en octobre. C'est le corps qui a décidé à ta place.", eff:{flag:{sportArrete:true, sequelles:true}, sante:-8, bonheur:-12}}
    ]},
    { t:"Passer au vélo et à la marche", eff:{flag:{sportArrete:true}, sante:6, physique:2, bonheur:6},
      txt:"Plus d'équipe, plus d'horaires, plus de vestiaire. Tu y gagnes en santé et tu y perds les autres." }
  ]
},

{
  id:"sp-expro-corps", min:44, max:74, w:16, cond:s=>s.flags.aEtePro&&(!s.job||s.job.fam!=="sport"),
  titre:"Après",
  texte:"Le médecin regarde tes radios longtemps. Il dit qu'il voit ça d'habitude chez des gens de soixante-quinze ans, puis il demande ce que tu faisais avant.",
  choix:[
    { t:"Te faire suivre sérieusement", eff:{argent:-2200, sante:8, bonheur:4},
      txt:"Kiné deux fois par semaine, à vie. C'est le prix affiché en tout petit sous les années que tu ne regrettes pas." },
    { t:"Vivre avec", eff:{flag:{sequelles:true}, sante:-8, bonheur:-4},
      txt:"Tu te lèves comme un homme de quatre-vingts ans et tu marches normalement au bout de dix minutes." },
    { t:"Reprendre l'entraînement comme avant", eff:{physique:4, sante:-10, bonheur:8},
      txt:"Ton corps se souvient de tout sauf de son âge. Tu le paies le lendemain et tu recommences la semaine suivante." }
  ]
},
{
  id:"sp-expro-argent", min:32, max:62, w:14, cond:s=>s.flags.aEtePro&&(!s.job||s.job.fam!=="sport")&&!s.flags.expreArgent,
  titre:"Après",
  texte:"Un ancien coéquipier te propose de mettre ce qui te reste dans son affaire. Il parle vite, il a un dossier, et il t'appelle par ton surnom de vestiaire.",
  choix:[
    { t:"Investir", req:{argent:20000}, eff:{argent:-20000, flag:{expreArgent:true}}, res:[
      {p:4, txt:"L'affaire tourne. Tu récupères le double en quatre ans et tu es le seul à ne pas être surpris.", eff:{argent:44000, bonheur:16}},
      {p:6, txt:"Dépôt de bilan en dix-huit mois. Il ne répond plus au téléphone.", eff:{bonheur:-20, charisme:-4}}
    ]},
    { t:"Refuser et placer tranquillement", eff:{flag:{expreArgent:true}, argent:-100, bonheur:4},
      txt:"Un conseiller, un contrat ennuyeux, un rendement de rien du tout. Dans dix ans tu auras encore l'argent." },
    { t:"Lui prêter sans participer", eff:{argent:-8000, flag:{expreArgent:true}, bonheur:-4},
      txt:"Il te rembourse un tiers, s'excuse beaucoup, et vous ne vous revoyez plus aux anniversaires du club." }
  ]
},
{
  id:"sp-expro-reconnu", min:36, max:88, w:9, once:false, cond:s=>s.flags.aEtePro,
  titre:"Après",
  texte:"Dans une file d'attente, quelqu'un te regarde deux fois, puis se penche vers sa femme, puis vers toi : il donne ton nom et une date.",
  choix:[
    { t:"Discuter dix minutes", eff:{charisme:4, bonheur:8},
      txt:"Il se souvient d'un match dont tu n'as aucun souvenir, avec un luxe de détails qui te fait plaisir." },
    { t:"Abréger poliment", eff:{bonheur:-2},
      txt:"Tu as fini par ne plus aimer être ce type-là. Ça arrive de moins en moins souvent, ce qui n'arrange rien." }
  ]
}

];

EVENTS.push.apply(EVENTS, EVENTS_SPORTS);
