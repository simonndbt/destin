const EVENTS_CARRIERES = [

{
  id:"ar-classes", min:18, max:26, w:34, cond:s=>s.job&&s.job.id==="militaire"&&!s.flags.classesFaites,
  titre:"Armée",
  texte:"Quatre mois de classes. On te réveille à cinq heures, on t'apprend à marcher, à te taire, et à porter quelqu'un sur ton dos.",
  choix:[
    { t:"Serrer les dents", eff:{flag:{classesFaites:true}, physique:8, sante:-3, bonheur:6},
      txt:"Tu finis dans le premier tiers. Personne dans ta famille n'aurait parié là dessus." },
    { t:"Viser le peloton de tête", cond:s=>s.stats.physique>62, res:[
      {p:6, txt:"Major de promotion. Le capitaine retient ton nom.", eff:{flag:{classesFaites:true, remarque:true}, physique:12, charisme:6, bonheur:14}},
      {p:4, txt:"Tu te déchires un mollet à trois jours de la fin.", eff:{flag:{classesFaites:true}, physique:-4, sante:-8, bonheur:-10}}
    ]},
    { t:"Demander à sortir", eff:{job:null, flag:{classesFaites:true, armeeFini:true}, bonheur:-8},
      txt:"Tu rends le paquetage. Deux ans plus tard tu ne sais toujours pas si c'était du courage ou l'inverse." }
  ]
},
{
  id:"ar-opex", min:20, max:40, w:26, cond:s=>s.job&&s.job.id==="militaire"&&s.flags.classesFaites&&!s.flags.opex,
  titre:"Armée",
  texte:"Une opération extérieure, quatre mois, un pays dont tu ne sais rien. La liste des volontaires passe dans la section un mardi matin.",
  choix:[
    { t:"Mettre ton nom en premier", eff:{flag:{opex:true}, argent:9000, charisme:6, stress:22, bonheur:-6}, res:[
      {p:6, txt:"Quatre mois de chaleur, d'attente et de trois nuits qu'on ne raconte pas. Tu rentres plus solide.", eff:{physique:6, bonheur:12}},
      {p:4, txt:"Tu passes le séjour à compter les jours. La maison te manque plus que tu ne l'aurais cru.", eff:{bonheur:-14, stress:10}}
    ]},
    { t:"Y aller sans rien demander", eff:{flag:{opex:true}, argent:7000, stress:16},
      txt:"Ton nom sort quand même. Tu fais ton travail, tu rentres, tu ne dis rien." },
    { t:"Te faire porter pâle", eff:{bonheur:-10, charisme:-6},
      txt:"Le médecin militaire signe. La section, elle, ne signe rien du tout, et ça se sent au retour." }
  ]
},
{
  id:"ar-camarade", min:21, max:42, w:20, cond:s=>s.job&&s.job.id==="militaire"&&s.flags.opex,
  titre:"Armée",
  texte:"Un de ceux avec qui tu as dormi sous la même tente ne rentre pas. La cérémonie dure quarante minutes, la suite dure des années.",
  choix:[
    { t:"Aller voir sa famille", eff:{flag:{deuilArmee:true}, bonheur:-16, charisme:4},
      txt:"Tu passes un après midi entier chez ses parents. Personne ne trouve quoi dire, et pourtant tu as bien fait d'y aller." },
    { t:"Reprendre le service et ne rien montrer", eff:{flag:{deuilArmee:true}, bonheur:-20, stress:26},
      txt:"Tu retournes à l'entraînement le lundi. Ça tient six mois, puis ça sort autrement." },
    { t:"Demander une affectation à l'arrière", eff:{flag:{deuilArmee:true}, salaire:-0.12, bonheur:-8, stress:-10},
      txt:"Un bureau, des listes, du matériel à compter. Certains te regardent différemment, tu t'en accommodes." }
  ]
},
{
  id:"ar-officier", min:24, max:38, w:22, cond:s=>s.job&&s.job.id==="militaire"&&s.flags.classesFaites&&s.stats.intel>55,
  titre:"Armée",
  texte:"Un concours interne ouvre la voie des officiers. Six mois de préparation en plus du service, sans garantie au bout.",
  choix:[
    { t:"Le préparer sérieusement", eff:{intel:5, stress:14, bonheur:-4}, res:[
      {p:5, txt:"Reçu{e}. Tu changes de galon et de responsabilités le même jour.", eff:{promo:true, salaire:0.22, charisme:8, bonheur:16}},
      {p:5, txt:"Recalé{e} de peu. On te dit de retenter, tu n'es pas sûr{e} d'en avoir envie.", eff:{bonheur:-12}}
    ]},
    { t:"Le passer sans réviser", res:[
      {p:2, txt:"Reçu{e} quand même. Personne ne comprend, toi non plus.", eff:{promo:true, salaire:0.2, bonheur:14}},
      {p:8, txt:"Éliminé{e} au premier écrit.", eff:{bonheur:-6}}
    ]},
    { t:"Rester au rang", eff:{bonheur:4},
      txt:"Tu connais ton travail et les gens avec qui tu le fais. Ça vaut mieux qu'un bureau, en tout cas pour l'instant." }
  ]
},
{
  id:"ar-blesse", min:22, max:45, w:16, cond:s=>s.job&&s.job.id==="militaire"&&s.flags.opex&&!s.flags.blesseArmee,
  titre:"Armée",
  texte:"Depuis le retour, tu dors mal, les bruits secs te font sursauter, et une douleur au dos ne passe plus. Le médecin propose un suivi.",
  choix:[
    { t:"Accepter le suivi", eff:{flag:{blesseArmee:true}, sante:8, stress:-24, bonheur:10},
      txt:"Deux ans de rendez vous. Ça ne règle pas tout, ça règle assez." },
    { t:"Ne rien dire et continuer", eff:{flag:{blesseArmee:true, sequelles:true}, sante:-14, stress:20, bonheur:-12},
      txt:"Tu tiens le rythme. Le corps encaisse maintenant et présentera la note plus tard." },
    { t:"Quitter l'armée", eff:{job:null, flag:{blesseArmee:true, armeeFini:true}, bonheur:-10, stress:-20},
      txt:"Tu rends ton équipement un vendredi. Le lundi, tu ne sais pas à quelle heure te lever." }
  ]
},
{
  id:"ar-reconversion", min:34, max:50, w:30, cond:s=>s.job&&s.job.id==="militaire"&&s.job.annees>=8,
  titre:"Armée",
  texte:"Le contrat arrive à son terme et on ne te proposera pas de le prolonger indéfiniment. Il y a un dispositif de reconversion, et une date.",
  choix:[
    { t:"Basculer dans la sécurité privée", eff:{job:null, embauche:true, flag:{armeeFini:true}, bonheur:-4},
      txt:"Même horaires bizarres, même uniforme, moins de sens. Le salaire tombe quand même." },
    { t:"Prendre la formation payée", eff:{job:null, intel:8, argent:-1500, flag:{armeeFini:true}, bonheur:6},
      txt:"Dix mois d'école pour un métier civil. Tu es le plus vieux de la promotion et de loin le plus ponctuel." },
    { t:"Ne rien préparer", eff:{job:null, flag:{armeeFini:true}, bonheur:-16},
      txt:"Tu sors avec une solde jusqu'en juin et l'idée qu'on trouvera bien quelque chose." }
  ]
},

{
  id:"me-internat", min:23, max:30, w:34, cond:s=>s.etudiant&&s.edu.filiere&&s.edu.filiere.id==="medecine"&&!s.flags.internat,
  titre:"Médecine",
  texte:"Le classement sort. Il décide de ta spécialité, de ta ville, et de la tête que feront tes parents à Noël.",
  choix:[
    { t:"Prendre chirurgie", cond:s=>s.stats.intel>84, eff:{flag:{internat:true, voieChirurgie:true}, stress:22, bonheur:12, intel:4},
      txt:"Six ans de plus, des nuits debout, et des mains qui ne doivent jamais trembler." },
    { t:"Prendre médecine générale", eff:{flag:{internat:true}, stress:10, bonheur:8},
      txt:"Moins prestigieux dans les dîners, plus utile dans une salle d'attente de campagne." },
    { t:"Tout arrêter", eff:{bonheur:-18, stress:-30, intel:2},
      txt:"Sept ans pour comprendre que ce n'était pas ta vie. Tu ne le regretteras qu'un mardi sur trois." }
  ]
},
{
  id:"me-garde", min:24, max:52, w:18, once:false, cond:s=>s.job&&(s.job.id==="medecin"||s.job.id==="chirurg"),
  titre:"Hôpital",
  texte:"Vingt-quatre heures d'affilée, puis on te demande de rester le matin parce que personne ne vient te relever.",
  choix:[
    { t:"Rester", eff:{argent:900, sante:-4, stress:12},
      txt:"Tu finis à onze heures. Tu ne te souviens pas du trajet du retour." },
    { t:"Refuser", eff:{stress:-6, charisme:-3},
      txt:"Le chef de service note. Toi aussi, tu notes." },
    { t:"Appeler un remplaçant", eff:{argent:-350, stress:-4},
      txt:"Ça coûte, et ça évite une faute que la fatigue aurait signée à ta place." }
  ]
},
{
  id:"me-erreur", min:26, max:55, w:22, cond:s=>s.job&&(s.job.id==="medecin"||s.job.id==="chirurg")&&s.job.annees>=2,
  titre:"Médecine",
  texte:"Une dose mal calculée. Le patient s'en sort, et tu passes la nuit à refaire le calcul dans ta tête.",
  choix:[
    { t:"Déclarer l'erreur", eff:{argent:-4000, bonheur:-14, stress:14, charisme:4}, res:[
      {p:7, txt:"Le service revoit sa procédure. Personne ne te le reproche, plus personne ne t'en parle.", eff:{bonheur:12}},
      {p:3, txt:"L'assurance et l'avocat de la famille s'installent dans ta vie pour deux ans.", eff:{argent:-12000, stress:24, bonheur:-16}}
    ]},
    { t:"Ne rien dire", eff:{flag:{secretMedical:true}, stress:26, bonheur:-10},
      txt:"Le dossier est classé. Il te revient tous les six mois, sans prévenir." },
    { t:"Charger l'infirmière de garde", eff:{charisme:-10, bonheur:-18, stress:8},
      txt:"Ça marche. C'est bien ça le problème." }
  ]
},
{
  id:"me-patient", min:26, max:62, w:14, once:false, cond:s=>s.job&&(s.job.id==="medecin"||s.job.id==="chirurg"),
  titre:"Cabinet",
  texte:"Une patiente que tu suis depuis onze ans t'annonce qu'elle déménage. Elle te remercie pour des choses dont tu n'as aucun souvenir.",
  choix:[
    { t:"Prendre le temps de la revoir une dernière fois", eff:{bonheur:9},
      txt:"Vingt minutes de retard sur le reste de la journée, et le sentiment de faire ce métier là pour ça." },
    { t:"Transférer le dossier et enchaîner", eff:{bonheur:-3, stress:3},
      txt:"Le suivant attend depuis vingt minutes. Il y a toujours un suivant." }
  ]
},
{
  id:"me-burnout", min:30, max:58, w:24, cond:s=>s.job&&(s.job.id==="medecin"||s.job.id==="chirurg")&&s.stress>52,
  titre:"Médecine",
  texte:"Tu t'endors dans ta voiture sur le parking, à sept heures du matin, avant d'entrer. Ce n'est pas la première fois.",
  choix:[
    { t:"Arrêt de travail", eff:{sante:12, stress:-34, bonheur:8, salaire:-0.08},
      txt:"Trois mois. Tes confrères disent qu'ils tiendraient pas. Ils tiennent, mal." },
    { t:"Passer à mi-temps", eff:{salaire:-0.35, stress:-26, sante:8, bonheur:12},
      txt:"Moitié moins d'argent, deux fois plus de dimanches." },
    { t:"Tenir", eff:{sante:-16, stress:16, argent:6000, bonheur:-12},
      txt:"Tu tiens. C'est même ce que tu fais de mieux, et c'est le problème." }
  ]
},
{
  id:"me-orientation", min:32, max:60, w:20, cond:s=>s.job&&s.job.id==="medecin"&&s.job.annees>=6,
  titre:"Médecine",
  texte:"Un confrère part en retraite et te propose son cabinet. Le même mois, une ONG cherche quelqu'un pour dix-huit mois.",
  choix:[
    { t:"Reprendre le cabinet", req:{argent:25000}, eff:{argent:-25000, salaire:0.4, stress:14, bonheur:8},
      txt:"Ta plaque, tes horaires, tes impayés. Le premier lundi tu arrives une heure en avance." },
    { t:"Rester à l'hôpital", eff:{bonheur:4, stress:4},
      txt:"L'équipe, le matériel, les gardes. Tu connais le pire et tu sais le porter." },
    { t:"Partir en mission", eff:{salaire:-0.55, bonheur:24, sante:-8, charisme:8},
      txt:"Dix-huit mois là où il manque tout. Tu rentres avec des idées très arrêtées sur ce qui compte." }
  ]
},

{
  id:"cu-apprenti", min:16, max:24, w:28, cond:s=>s.job&&s.job.id==="cuisto"&&!s.flags.brigade,
  titre:"Cuisine",
  texte:"Quatre-vingts heures par semaine, un salaire d'apprenti, et un chef qui te fait recommencer la même sauce onze fois.",
  choix:[
    { t:"Tenir la saison", eff:{flag:{brigade:true}, physique:4, sante:-5, bonheur:6, stress:14},
      txt:"À la douzième, elle est bonne. Tu ne sauras jamais si c'est la sauce ou toi qui a changé." },
    { t:"Tenir et copier tout ce qu'il fait", eff:{flag:{brigade:true, carnet:true}, intel:5, sante:-6, stress:18},
      txt:"Un carnet dans la poche du tablier, rempli en dix mois. Il vaut une école." },
    { t:"Partir", eff:{job:null, bonheur:-6, stress:-16},
      txt:"Tu rends le tablier un dimanche soir. La cuisine, tu la regarderas de la salle." }
  ]
},
{
  id:"cu-brigade", min:18, max:34, w:24, cond:s=>s.job&&s.job.id==="cuisto"&&s.flags.brigade,
  titre:"Cuisine",
  texte:"Coup de feu, une assiette part au mur à trente centimètres de ta tête. Le chef hurle quelque chose sur ta mère.",
  choix:[
    { t:"Répondre", res:[
      {p:4, txt:"Il se tait, et le respect de la brigade change de camp ce soir là.", eff:{charisme:10, bonheur:10, promo:true}},
      {p:6, txt:"Tu es dehors avant le dessert.", eff:{job:null, bonheur:-14, charisme:-4}}
    ]},
    { t:"Encaisser", eff:{stress:16, bonheur:-8, physique:-2},
      txt:"Service terminé à une heure. Vous fumez dehors sans rien dire, et demain ça recommence." },
    { t:"Aller voir la maison d'en face", eff:{promo:true, salaire:0.15, bonheur:6},
      txt:"Le concurrent embauche le lendemain. Ton ancien chef ne te dira plus bonjour pendant dix ans." }
  ]
},
{
  id:"cu-ouvrir", min:24, max:48, w:26, cond:s=>s.job&&s.job.id==="cuisto"&&s.job.annees>=4&&!s.flags.resto,
  titre:"Cuisine",
  texte:"Un local se libère dans une rue passante. Trente-deux couverts, une cuisine trop petite, et un loyer qui te réveille la nuit.",
  choix:[
    { t:"Ouvrir seul{e}", req:{argent:35000}, eff:{argent:-35000, flag:{resto:true}, salaire:0.5, stress:30, bonheur:16},
      txt:"Ton nom sur la vitrine. Les six premiers mois, tu dors quatre heures et tu ne t'en aperçois pas." },
    { t:"T'associer", eff:{flag:{resto:true, associe:true}, salaire:0.25, stress:20, bonheur:10},
      txt:"Il met l'argent, tu mets les mains. Sur le papier c'est moitié moitié." },
    { t:"Laisser passer", eff:{bonheur:-8},
      txt:"Quelqu'un d'autre le prend. Tu passes devant tous les jours pendant deux ans." }
  ]
},
{
  id:"cu-etoile", min:28, max:58, w:18, cond:s=>s.flags.resto&&!s.flags.etoile,
  titre:"Cuisine",
  texte:"Une table de deux, un midi de semaine, deux personnes qui commandent trois entrées et prennent des notes sur leur téléphone.",
  choix:[
    { t:"Sortir de la cuisine et aller les voir", res:[
      {p:3, txt:"L'étoile tombe en mars. Le carnet de réservations passe à trois mois.", eff:{flag:{etoile:true}, salaire:0.6, charisme:14, bonheur:26, stress:20}},
      {p:7, txt:"C'étaient deux blogueurs. L'article est tiède et personne ne le lit.", eff:{bonheur:-6}}
    ]},
    { t:"Rester derrière le piano et faire ton travail", res:[
      {p:4, txt:"L'étoile tombe quand même. Tu l'apprends par un appel, en épluchant des céleris.", eff:{flag:{etoile:true}, salaire:0.55, charisme:10, bonheur:24, stress:18}},
      {p:6, txt:"Rien ne vient. Le service était bon, c'est déjà ça.", eff:{bonheur:4}}
    ]}
  ]
},
{
  id:"cu-fin", min:38, max:64, w:22, cond:s=>s.flags.resto&&s.job&&s.job.id==="cuisto"&&s.job.annees>=8,
  titre:"Cuisine",
  texte:"Vingt ans de coups de feu. Le dos ne suit plus, le second parle d'ouvrir ailleurs, et un groupe fait une offre pour le fonds.",
  choix:[
    { t:"Vendre", eff:{argent:90000, job:null, flag:{restoFini:true}, bonheur:6, stress:-30},
      txt:"Ils gardent le nom et changent la carte en six mois. Tu n'y remets plus les pieds." },
    { t:"Transmettre au second", eff:{argent:35000, job:null, flag:{restoFini:true}, bonheur:18, stress:-28},
      txt:"Moitié moins d'argent, et la maison qui continue de tourner comme tu l'as montée." },
    { t:"Tenir jusqu'au bout", eff:{sante:-14, stress:14, bonheur:-6}, res:[
      {p:5, txt:"Trois ans de plus, puis un dépôt de bilan un mardi de janvier.", eff:{argent:-20000, job:null, flag:{restoFini:true}, bonheur:-22}},
      {p:5, txt:"Tu tiens, plus petit, plus tranquille, et c'est très bien comme ça.", eff:{salaire:-0.2, bonheur:10}}
    ]}
  ]
},

{
  id:"po-militant", min:18, max:45, w:12, cond:s=>s.stats.charisme>52&&!s.flags.militant&&!s.flags.mandat&&!s.flags.politiqueFini,
  titre:"Politique",
  texte:"Une réunion de section dans une salle municipale, vingt personnes, des chaises en plastique et un thermos. On te demande si tu veux tracter samedi.",
  choix:[
    { t:"Y aller", eff:{flag:{militant:true}, charisme:6, bonheur:4, stress:6},
      txt:"Trois heures devant un marché sous la pluie. Deux personnes prennent un tract, une le jette devant toi." },
    { t:"Adhérer et t'investir vraiment", eff:{flag:{militant:true, engage:true}, charisme:10, bonheur:6, stress:12},
      txt:"Tu finis trésorier de la section en dix-huit mois, parce que personne d'autre ne voulait le faire." },
    { t:"Rentrer chez toi", eff:{bonheur:2},
      txt:"Tu écoutes la fin, tu remets ta veste, et tu ne reviens pas." }
  ]
},
{
  id:"po-liste", min:22, max:58, w:30, cond:s=>s.flags.militant&&!s.flags.mandat&&!s.flags.politiqueFini,
  titre:"Politique",
  texte:"On te propose la neuvième place sur la liste aux municipales. Éligible si la campagne se passe bien, décorative sinon.",
  choix:[
    { t:"Accepter", res:[
      {p:5, txt:"La liste passe. Tu entres au conseil municipal, délégué{e} à la voirie.",
        eff:{flag:{mandat:true}, jobId:"elu", charisme:8, bonheur:18, stress:10}},
      {p:5, txt:"Battu{e} de trois cents voix. Tu retournes au travail le lundi comme si de rien n'était.",
        eff:{bonheur:-12, charisme:4}}
    ]},
    { t:"Demander mieux que la neuvième place", cond:s=>s.stats.charisme>66, res:[
      {p:4, txt:"Quatrième. La liste passe et tu hérites d'une vraie délégation.",
        eff:{flag:{mandat:true}, jobId:"elu", charisme:12, bonheur:22, stress:16, salaire:0.1}},
      {p:6, txt:"On te trouve pressé{e}. La place saute, et la liste passe sans toi.",
        eff:{flag:{politiqueFini:true}, bonheur:-16}}
    ]},
    { t:"Refuser", eff:{bonheur:-4},
      txt:"Tu continues à coller des affiches pour les autres. C'est reposant et ça ne mène nulle part." }
  ]
},
{
  id:"po-mairie", min:26, max:62, w:24, cond:s=>s.job&&s.job.id==="elu"&&s.job.annees>=3,
  titre:"Politique",
  texte:"Le maire ne se représente pas. Trois personnes de la majorité se regardent en chiens de faïence depuis l'annonce.",
  choix:[
    { t:"Y aller", eff:{stress:18, argent:-3000}, res:[
      {p:5, txt:"Écharpe tricolore, quinze mille habitants, et un budget dans le rouge.", eff:{promo:true, salaire:0.3, charisme:12, bonheur:22}},
      {p:5, txt:"Tu perds la primaire interne. Le nouveau maire te retire ta délégation.", eff:{bonheur:-18, salaire:-0.1}}
    ]},
    { t:"Soutenir quelqu'un d'autre", eff:{charisme:4}, res:[
      {p:6, txt:"Ton camp gagne et se souvient de toi. Premier adjoint.", eff:{promo:true, salaire:0.15, bonheur:12}},
      {p:4, txt:"Tu as misé sur le mauvais cheval. Tu passes six ans au fond de la salle.", eff:{bonheur:-12}}
    ]},
    { t:"Rester où tu es", eff:{bonheur:2, stress:-6},
      txt:"Ta délégation, tes dossiers, tes permanences du samedi. Ça suffit à remplir une vie." }
  ]
},
{
  id:"po-campagne", min:26, max:62, w:20, cond:s=>s.job&&s.job.id==="elu"&&!s.flags.dette,
  titre:"Politique",
  texte:"Une campagne coûte cher, et le compte de campagne doit tenir debout devant une commission qui ne rigole pas.",
  choix:[
    { t:"Emprunter à la banque", req:{argent:4000}, eff:{argent:-4000, stress:10, bonheur:-4},
      txt:"Trente mille euros sur ton nom. Tu rembourseras que tu gagnes ou non." },
    { t:"Accepter l'aide d'un entrepreneur local", eff:{flag:{dette:true}, argent:12000, charisme:6, stress:8},
      txt:"Il ne demande rien. Il ne demandera rien pendant deux ans, et un jour il demandera." },
    { t:"Faire petit", eff:{charisme:-6, bonheur:4},
      txt:"Des affiches imprimées par ta belle-soeur et du porte à porte. Honnête, et invisible." }
  ]
},
{
  id:"po-affaire", min:28, max:68, w:18, cond:s=>s.job&&s.job.id==="elu"&&(s.flags.dette||s.flags.casier),
  titre:"Politique",
  texte:"Un journaliste local a passé six mois sur les marchés publics de la commune. Il t'appelle un jeudi soir pour te demander une réaction.",
  choix:[
    { t:"Te battre", eff:{stress:26, argent:-8000}, res:[
      {p:5, txt:"Relaxe au bout de trois ans. Le titre du jugement n'a jamais fait la une, contrairement à l'accusation.", eff:{bonheur:-14, charisme:-6}},
      {p:5, txt:"Condamné{e}, inéligible, et le nom qui restera associé à ça.",
        eff:{casier:true, job:null, flag:{politiqueFini:true}, bonheur:-30, charisme:-16}}
    ]},
    { t:"Démissionner tout de suite", eff:{job:null, flag:{politiqueFini:true}, bonheur:-18, stress:-14},
      txt:"Tu pars avant le procès. Ceux qui te défendaient te trouvent soudain très discret." },
    { t:"Tout nier", res:[
      {p:4, txt:"L'affaire s'éteint faute de pièces. Tu ne dors pas bien pendant deux ans.", eff:{stress:30, bonheur:-10}},
      {p:6, txt:"La perquisition a lieu à six heures du matin, devant les voisins.",
        eff:{casier:true, prison:1, job:null, flag:{politiqueFini:true}, bonheur:-34}}
    ]}
  ]
},
{
  id:"po-national", min:32, max:70, w:16, cond:s=>s.job&&s.job.id==="elu"&&s.job.annees>=8&&!s.flags.politiqueFini,
  titre:"Politique",
  texte:"La circonscription se libère. Paris, quatre jours par semaine, et une famille qui apprend la nouvelle par la radio.",
  choix:[
    { t:"Y aller", eff:{stress:22, bonheur:-6}, res:[
      {p:4, txt:"Élu{e}. Palais Bourbon, commission des finances, et deux cents kilomètres de train par semaine.",
        eff:{promo:true, salaire:0.45, charisme:14, bonheur:24}},
      {p:6, txt:"Battu{e} au second tour de neuf cents voix. Tu reprends ton mandat local, en plus petit.",
        eff:{bonheur:-20, charisme:-4}}
    ]},
    { t:"Rester local", eff:{bonheur:8, stress:-8},
      txt:"Tu connais tous les présidents d'association de la commune par leur prénom. Aucun député ne peut en dire autant." }
  ]
}

];

EVENTS.push.apply(EVENTS, EVENTS_CARRIERES);
