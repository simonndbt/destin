const EVENTS = [

// Enfance 3-11
{
  id:"ec-jouet", min:4, max:8, w:12, titre:"Enfance",
  texte:"Au magasin, tu t'arrêtes devant un jouet hors de prix. Ta mère regarde l'étiquette et fait cette tête que tu connais déjà.",
  choix:[
    { t:"Faire une crise au milieu du rayon", eff:{charisme:-2}, res:[
      {p:5, txt:"Elle cède. Tu repars avec le jouet et un sentiment étrange de victoire sale.", eff:{bonheur:6,argent:-40}},
      {p:5, txt:"Elle te sort du magasin par le bras sans un mot. Tout le monde regarde.", eff:{bonheur:-8}}
    ]},
    { t:"Ne rien dire et reposer le jouet", eff:{bonheur:-3,intel:2}, txt:"Tu apprends à dix mètres du rayon jouets ce que veut dire le mot budget." },
    { t:"Demander gentiment", res:[
      {p:4, txt:"Elle te dit qu'on verra pour ton anniversaire. Elle y pensera vraiment.", eff:{bonheur:3}},
      {p:6, txt:"Non, c'est non. Mais elle te prend un pain au chocolat en sortant.", eff:{bonheur:2}}
    ]}
  ]
},
{
  id:"ec-lecture", min:5, max:10, w:11, titre:"Enfance",
  texte:"La maîtresse te tend un livre en te disant qu'il est un peu au-dessus de ton niveau, mais qu'elle a une intuition.",
  choix:[
    { t:"Le lire en entier", eff:{intel:7,bonheur:2}, txt:"Tu mets trois semaines. La dernière page te fait un effet que tu ne sais pas nommer." },
    { t:"L'abandonner page douze", eff:{intel:-1}, txt:"Trop de mots. Tu retournes à la cour de récré." },
    { t:"Faire semblant de l'avoir lu", eff:{charisme:4,intel:1}, txt:"Tu inventes la fin. Elle sourit et ne dit rien. Tu comprends qu'elle a compris." }
  ]
},
{
  id:"ec-velo", min:5, max:9, w:10, titre:"Enfance",
  texte:"Ton père enlève les petites roues du vélo et te dit qu'il tiendra la selle. Tu sais déjà qu'il va lâcher.",
  choix:[
    { t:"Foncer", res:[
      {p:6, txt:"Tu roules trente mètres avant de comprendre qu'il a lâché depuis longtemps.", eff:{physique:6,bonheur:8}},
      {p:4, txt:"Chute. Genou ouvert, gravier incrusté, hurlements.", eff:{sante:-5,bonheur:-4,physique:3}}
    ]},
    { t:"Refuser de monter", eff:{bonheur:-2,physique:-2}, txt:"Tu apprendras à onze ans, en cachette, tout seul." }
  ]
},
{
  id:"ec-harcele", min:7, max:11, w:10, titre:"Enfance",
  texte:"Un gamin de deux têtes de plus a décidé que c'était toi, cette année.",
  choix:[
    { t:"Rendre les coups", cond:s=>s.stats.physique>40, res:[
      {p:5, txt:"Tu prends une raclée mais il ne revient jamais. Le calcul en valait la peine.", eff:{sante:-6,charisme:8,bonheur:4}},
      {p:5, txt:"Tu gagnes. On te colle trois jours d'exclusion et une réputation.", eff:{charisme:6,bonheur:2,flag:{bagarreur:true}}}
    ]},
    { t:"En parler à un adulte", res:[
      {p:6, txt:"Ça s'arrête. Il te traite de balance pendant deux ans mais il ne te touche plus.", eff:{bonheur:3}},
      {p:4, txt:"On te répond d'éviter de le provoquer. Merci pour rien.", eff:{bonheur:-9}}
    ]},
    { t:"Encaisser en silence", eff:{bonheur:-12,charisme:-4,intel:2}, txt:"Tu deviens très bon{ne} pour disparaître dans un couloir." }
  ]
},
{
  id:"ec-chien", min:6, max:11, w:8, titre:"Enfance",
  texte:"Un chien errant te suit depuis l'école jusqu'à la maison. Il s'assoit devant la porte.",
  choix:[
    { t:"Supplier pour le garder", res:[
      {p:5, txt:"Ils disent oui. Tu l'appelles d'un nom ridicule et tu l'aimes onze ans.", eff:{bonheur:16,flag:{chien:true}}},
      {p:5, txt:"Ils disent non. Le lendemain il n'est plus là.", eff:{bonheur:-8}}
    ]},
    { t:"Appeler la fourrière", eff:{bonheur:-3,intel:2}, txt:"C'était la chose raisonnable à faire. Ça ne l'a pas rendue agréable." }
  ]
},
{
  id:"ec-sport", min:6, max:11, w:11, titre:"Enfance",
  texte:"Le club du quartier fait une journée portes ouvertes. Trois activités, une seule place dans le budget.",
  choix:[
    { t:"Le foot", eff:{physique:9,charisme:5,bonheur:5,flag:{sportEnfance:"foot"}}, txt:"Tu es moyen mais tu adores. Tu joues tous les mercredis pendant six ans." },
    { t:"La natation", eff:{physique:8,sante:7,bonheur:3,flag:{sportEnfance:"natation"}}, txt:"Le chlore, le froid du matin, et un corps qui change." },
    { t:"La musique", eff:{intel:8,charisme:4,bonheur:4,flag:{musiqueEnfance:true}}, txt:"Un instrument, un professeur patient, et des gammes à n'en plus finir." },
    { t:"Rien, tu préfères rentrer", eff:{bonheur:2,physique:-3}, txt:"Les mercredis après-midi sont à toi. C'est déjà quelque chose." }
  ]
},
{
  id:"ec-argent", min:8, max:11, w:9, titre:"Enfance",
  texte:"Tu trouves un billet de vingt euros par terre dans le couloir de l'immeuble.",
  choix:[
    { t:"Le garder", eff:{argent:20,bonheur:5,intel:1}, txt:"Bonbons, cartes à collectionner, et un secret de plus." },
    { t:"Le donner à tes parents", eff:{bonheur:2,charisme:4}, txt:"Ta mère te regarde comme si tu venais de grandir d'un coup." },
    { t:"Chercher le propriétaire", eff:{charisme:6,bonheur:-1}, txt:"La voisine du troisième pleure presque en le récupérant. C'était son mois." }
  ]
},
{
  id:"ec-divorce", min:5, max:11, w:10, cond:s=>s.famille.id!=="separee"&&s.famille.id!=="mono", titre:"Enfance",
  texte:"Les disputes ont changé de nature. Ce ne sont plus des cris, c'est du calme. Un soir, ils s'assoient tous les deux en face de toi.",
  choix:[
    { t:"Écouter sans rien dire", eff:{bonheur:-14,intel:4,flag:{divorce:true}}, txt:"Tu retiens chaque mot. Tu y repenseras à trente ans." },
    { t:"Partir en claquant la porte", eff:{bonheur:-10,charisme:-3,flag:{divorce:true}}, txt:"Tu marches jusqu'au bout de la rue. Personne ne vient te chercher tout de suite." },
    { t:"Demander si c'est ta faute", eff:{bonheur:-6,flag:{divorce:true}}, txt:"Ils répondent non tous les deux, en même temps, trop vite." }
  ]
},

// Adolescence 12-17
{
  id:"ad-clope", min:13, max:17, w:11, titre:"Adolescence",
  texte:"Derrière le gymnase, on te tend une cigarette. Cinq personnes te regardent.",
  choix:[
    { t:"Tirer une taffe", eff:{sante:-5,charisme:6,flag:{fumeur:true}}, txt:"Tu tousses. Ils rient. Tu es dedans." },
    { t:"Refuser", eff:{sante:2,charisme:-4,bonheur:-2}, txt:"On te lâche assez vite. Tu manges seul deux semaines." },
    { t:"Refuser en faisant une vanne", cond:s=>s.stats.charisme>50, eff:{charisme:4,sante:1}, txt:"Tu retournes la situation. Personne ne te repose la question." }
  ]
},
{
  id:"ad-premieramour", min:13, max:17, w:14, titre:"Adolescence",
  texte:s=>`Quelqu'un de ta classe te regarde depuis trois semaines. Aujourd'hui il n'y a plus personne dans le couloir.`,
  choix:[
    { t:"Se lancer", res:[
      {p:5, txt:"Premier baiser. Tu ne te souviendras pas du visage mais de la lumière du couloir, oui.", eff:{bonheur:18,charisme:8,flag:{premierAmour:true}}},
      {p:5, txt:"Refus poli. Puis toute l'école est au courant avant la fin de la journée.", eff:{bonheur:-12,charisme:-4}}
    ]},
    { t:"Attendre un signe plus clair", eff:{bonheur:-4}, txt:"Le signe ne viendra jamais. Deux mois plus tard, cette personne est avec quelqu'un d'autre." },
    { t:"En parler à un ami d'abord", cond:s=>s.stats.charisme>45, res:[
      {p:7, txt:"Il fait l'intermédiaire. Ça marche. Vous tiendrez huit mois.", eff:{bonheur:16,charisme:5,flag:{premierAmour:true}}},
      {p:3, txt:"Il te grille la place la semaine suivante.", eff:{bonheur:-14,charisme:-2}}
    ]}
  ]
},
{
  id:"ad-triche", min:13, max:17, w:11, titre:"Adolescence",
  texte:"Contrôle de maths. Tu n'as rien révisé. La copie du voisin est parfaitement lisible.",
  choix:[
    { t:"Copier", res:[
      {p:6, txt:"Quinze sur vingt. Le professeur te regarde bizarrement mais ne dit rien.", eff:{bonheur:4,intel:-2}},
      {p:4, txt:"Zéro et convocation. Tes parents sont appelés le soir même.", eff:{bonheur:-10,intel:-1,flag:{sanctionne:true}}}
    ]},
    { t:"Rendre copie blanche", eff:{intel:1,bonheur:-3}, txt:"Le zéro est mérité. C'est presque reposant." },
    { t:"Bluffer et improviser", cond:s=>s.stats.intel>55, eff:{intel:4,bonheur:2}, txt:"Tu retrouves la moitié du cours de mémoire. Onze sur vingt, arraché." }
  ]
},
{
  id:"ad-teuf", min:15, max:17, w:12, titre:"Adolescence",
  texte:"Soirée chez quelqu'un dont les parents sont partis pour le week-end. Il y a de l'alcool et deux personnes qui ne devraient pas être là.",
  choix:[
    { t:"Boire jusqu'au bout", res:[
      {p:5, txt:"Nuit mémorable dont tu ne te souviens pas. Réputation en hausse.", eff:{charisme:9,sante:-5,bonheur:6}},
      {p:3, txt:"Tu finis la tête dans les toilettes pendant que quelqu'un filme.", eff:{charisme:-8,sante:-6,bonheur:-8}},
      {p:2, txt:"Les voisins appellent la police. Tes parents viennent te chercher à deux heures du matin.", eff:{bonheur:-12,charisme:2,flag:{sanctionne:true}}}
    ]},
    { t:"Rester sobre et observer", eff:{intel:5,charisme:2}, txt:"Tu apprends beaucoup sur les gens quand ils ne se surveillent plus." },
    { t:"Ne pas y aller", eff:{bonheur:-5,intel:3}, txt:"Tu regardes les stories toute la nuit depuis ton lit." }
  ]
},
{
  id:"ad-orientation", min:14, max:16, w:13, titre:"Adolescence",
  texte:"Conseiller d'orientation. Il regarde ton dossier pendant huit secondes puis te propose une filière que tu n'as pas demandée.",
  choix:[
    { t:"Accepter, il sait sûrement mieux", eff:{intel:-2,bonheur:-4}, txt:"Tu suivras ce conseil pendant deux ans avant de comprendre qu'il ne t'avait pas écouté." },
    { t:"Défendre ton projet", cond:s=>s.stats.charisme>45, eff:{charisme:5,bonheur:5,intel:2}, txt:"Il finit par écrire ce que tu voulais. Première fois que tu obtiens quelque chose en argumentant." },
    { t:"Sortir du bureau", eff:{bonheur:2,charisme:-2}, txt:"Personne ne te rattrape dans le couloir." }
  ]
},
{
  id:"ad-boulot", min:16, max:17, w:11, titre:"Adolescence",
  texte:"Un job d'été se libère. Trois semaines, pas déclaré, payé en liquide.",
  choix:[
    { t:"Le prendre", eff:{argent:900,physique:4,bonheur:-2,intel:3}, txt:"Tu comprends très vite le rapport entre le temps et l'argent. Ça ne te quittera plus." },
    { t:"Profiter de tes vacances", eff:{bonheur:9}, txt:"Le dernier été où tu n'as vraiment rien fait. Tu ne le sais pas encore." }
  ]
},
{
  id:"ad-scooter", min:15, max:17, w:9, titre:"Adolescence",
  texte:"Un ami te propose son scooter pour un tour. Tu n'as ni casque ni permis.",
  choix:[
    { t:"Y aller", res:[
      {p:6, txt:"Vingt minutes de liberté totale sur le périphérique du quartier.", eff:{bonheur:10,charisme:4}},
      {p:2, txt:"Contrôle de police. Amende, et tes parents payent.", eff:{argent:-450,bonheur:-8}},
      {p:2, txt:"Chute dans un rond-point. Clavicule cassée.", eff:{sante:-16,physique:-6,bonheur:-10}}
    ]},
    { t:"Refuser", eff:{bonheur:-2,intel:2}, txt:"Il se plante deux semaines plus tard. Tu y penses souvent." }
  ]
},
{
  id:"ad-groupe", min:14, max:17, w:8, cond:s=>s.flags.musiqueEnfance||s.stats.charisme>60, titre:"Adolescence",
  texte:"Trois copains montent un groupe et il manque quelqu'un. Les répétitions sont le samedi, dans un garage qui sent l'essence.",
  choix:[
    { t:"En être", eff:{charisme:9,bonheur:12,flag:{groupe:true}}, txt:"Vous êtes mauvais. Vous êtes heureux. Vous jouerez devant quarante personnes en juin." },
    { t:"Décliner", eff:{bonheur:-3}, txt:"Ils trouvent quelqu'un d'autre en une semaine." }
  ]
},
{
  id:"ad-detection", min:14, max:16, w:9, cond:s=>s.stats.physique>62, titre:"Adolescence",
  texte:"Un recruteur d'un centre de formation vient voir un match. À la fin, il demande ton nom.",
  choix:[
    { t:"Tout miser dessus", eff:{flag:{centreFormation:true},physique:10,intel:-6,bonheur:8}, txt:"Internat, double entraînement, cours l'après-midi. Le rêve a un prix et il se paye tout de suite." },
    { t:"Refuser, l'école d'abord", eff:{intel:5,bonheur:-4}, txt:"Ta mère est soulagée. Toi, tu regarderas les matchs autrement pendant vingt ans." }
  ]
},
{
  id:"ad-reseaux", min:13, max:17, w:10, titre:"Adolescence",
  texte:"Une de tes vidéos fait dix mille vues en une nuit. Ton téléphone n'arrête plus de vibrer.",
  choix:[
    { t:"Poster tous les jours", eff:{charisme:8,bonheur:5,intel:-3,flag:{chaine:true}}, txt:"Tu apprends le rythme, le montage, et le vide qui suit chaque publication." },
    { t:"Supprimer le compte", eff:{bonheur:-2,intel:4}, txt:"Tu récupères ton attention. C'est plus précieux que tu ne le crois." },
    { t:"Ne rien changer", eff:{bonheur:2}, txt:"Le pic retombe en quatre jours. La vie reprend." }
  ]
},
{
  id:"ad-conflit-parent", min:14, max:17, w:10, titre:"Adolescence",
  texte:"Ton père fouille ta chambre et trouve quelque chose. La discussion démarre très fort.",
  choix:[
    { t:"Hurler plus fort que lui", eff:{bonheur:-8,charisme:2}, res:[
      {p:5, txt:"Il se tait le premier. Vous ne vous parlerez plus vraiment pendant six mois.", eff:{bonheur:-6}},
      {p:5, txt:"Il claque la porte. Ta mère vient te voir plus tard, sans rien dire.", eff:{bonheur:-2}}
    ]},
    { t:"Encaisser et attendre que ça passe", eff:{bonheur:-5,intel:3}, txt:"Ça passe. Tu deviens juste plus prudent sur les cachettes." },
    { t:"Reconnaître les faits", eff:{charisme:6,bonheur:2}, txt:"Il ne s'y attendait pas. La punition tombe quand même mais la conversation change." }
  ]
},

// Jeune adulte 18-25
{
  id:"ja-permis", min:18, max:23, w:12, cond:s=>!s.flags.permis, titre:"Jeune adulte",
  texte:"Le permis coûte l'équivalent de deux mois de loyer. Sans lui, la moitié des offres d'emploi te sont fermées.",
  choix:[
    { t:"Payer et le passer", req:{argent:1400}, eff:{argent:-1400}, res:[
      {p:7, txt:"Obtenu du premier coup. Tu ranges le papier rose comme un trophée.", eff:{flag:{permis:true},bonheur:10}},
      {p:3, txt:"Recalé{e}. Il faut repayer les heures.", eff:{argent:-500,bonheur:-6}}
    ]},
    { t:"Attendre d'avoir l'argent", eff:{bonheur:-4}, txt:"Tu prends le bus. Une heure dix le matin, une heure dix le soir." }
  ]
},
{
  id:"ja-coloc", min:18, max:26, w:11, titre:"Jeune adulte",
  texte:"Tu peux partir de chez tes parents. Un studio hors de prix ou une colocation à quatre.",
  choix:[
    { t:"Le studio, seul", req:{argent:1800}, eff:{argent:-1800,bonheur:6,intel:3,flag:{autonome:true}}, txt:"Le silence total le premier soir. Tu ne sais pas encore si c'est bien." },
    { t:"La colocation", req:{argent:600}, eff:{argent:-600,charisme:9,bonheur:9,flag:{autonome:true}}, txt:"Vaisselle sale, soirées improvisées, deux amitiés qui vont durer vingt ans." },
    { t:"Rester chez tes parents", eff:{argent:1500,bonheur:-6,charisme:-3}, txt:"Tu économises. On te le rappelle à chaque repas." }
  ]
},
{
  id:"ja-stage", min:19, max:25, w:11, cond:s=>s.edu.niveau>=2, titre:"Jeune adulte",
  texte:"Stage de fin d'année. Ton maître de stage te confie un dossier que personne ne veut, avec un délai intenable.",
  choix:[
    { t:"Y passer tes nuits", eff:{bonheur:-8,intel:6}, res:[
      {p:6, txt:"Tu livres. Il te propose une embauche à la sortie de tes études.", eff:{flag:{promesseEmbauche:true},charisme:5}},
      {p:4, txt:"Tu livres. Il s'attribue le travail en réunion.", eff:{bonheur:-8,intel:4}}
    ]},
    { t:"Dire que le délai est intenable", cond:s=>s.stats.charisme>50, res:[
      {p:6, txt:"Il révise l'échéance. Tu montes d'un cran dans son estime.", eff:{charisme:7,intel:3}},
      {p:4, txt:"Il te répond que c'est le métier. Ambiance jusqu'à la fin du stage.", eff:{bonheur:-6}}
    ]},
    { t:"Bâcler", eff:{intel:-2,bonheur:2,charisme:-5}, txt:"Personne ne relit. Personne ne te rappelle non plus." }
  ]
},
{
  id:"ja-crypto", min:19, max:30, w:10, titre:"Jeune adulte",
  texte:"Un ami te jure qu'il a triplé sa mise en six semaines. Il te montre son écran. Les chiffres sont verts.",
  choix:[
    { t:"Mettre 2000 euros", req:{argent:2000}, eff:{argent:-2000}, res:[
      {p:3, txt:"Tu revends au bon moment. Sept mille euros.", eff:{argent:7000,bonheur:12,intel:2}},
      {p:3, txt:"Ça stagne un an puis tu récupères à peu près ta mise.", eff:{argent:1900,bonheur:-2}},
      {p:4, txt:"Le projet disparaît du jour au lendemain. Le site aussi.", eff:{bonheur:-12,intel:6}}
    ]},
    { t:"Mettre 200 euros pour voir", req:{argent:200}, eff:{argent:-200}, res:[
      {p:4, txt:"Six cents euros. Tu te demandes ce qui serait arrivé avec plus.", eff:{argent:600,bonheur:5}},
      {p:6, txt:"Perdu. Ce n'est pas grave, c'était le prix de la leçon.", eff:{intel:4}}
    ]},
    { t:"Refuser", eff:{intel:3}, txt:"Six mois plus tard il ne veut plus en parler." }
  ]
},
{
  id:"ja-ami-toxique", min:18, max:30, w:9, titre:"Jeune adulte",
  texte:"Un ami proche te demande de l'argent pour la quatrième fois. Il n'a jamais rendu les trois premières.",
  choix:[
    { t:"Prêter encore", req:{argent:800}, eff:{argent:-800,bonheur:-3}, res:[
      {p:3, txt:"Il rembourse tout, six mois plus tard, avec des excuses sincères.", eff:{argent:800,bonheur:8}},
      {p:7, txt:"Il ne répond plus à tes messages à partir de mars.", eff:{bonheur:-10,charisme:2}}
    ]},
    { t:"Refuser franchement", eff:{charisme:4,bonheur:-4}, txt:"Il le prend très mal. Tu perds un ami et tu gardes ton argent. Les deux font mal, inégalement." }
  ]
},
{
  id:"ja-depression", min:18, max:35, w:9, cond:s=>s.stats.bonheur<35, titre:"Jeune adulte",
  texte:"Tu n'arrives plus à te lever avant quatorze heures. Ça dure depuis six semaines et personne n'a rien remarqué.",
  choix:[
    { t:"Consulter", req:{argent:300}, eff:{argent:-300,sante:6,bonheur:18}, txt:"Trois séances pour oser dire l'essentiel. Puis ça commence à bouger." },
    { t:"Attendre que ça passe", res:[
      {p:4, txt:"Ça finit par passer. Il en reste quelque chose.", eff:{bonheur:6,sante:-4}},
      {p:6, txt:"Ça ne passe pas. Tu apprends juste à fonctionner par-dessus.", eff:{bonheur:-8,sante:-8}}
    ]},
    { t:"En parler à un proche", eff:{bonheur:11,charisme:3}, txt:"Il ne sait pas quoi répondre mais il reste. C'est déjà énorme." }
  ]
},
{
  id:"ja-voyage", min:19, max:30, w:10, titre:"Jeune adulte",
  texte:"Un billet d'avion aller simple, une destination que tu ne sais pas placer sur une carte, et trois mois devant toi.",
  choix:[
    { t:"Partir", req:{argent:2500}, eff:{argent:-2500,bonheur:22,charisme:8,intel:6,flag:{voyage:true}}, txt:"Tu reviens avec vingt photos floues et une manière différente de regarder ta propre ville." },
    { t:"Rester et travailler", eff:{argent:2200,bonheur:-5}, txt:"Tu regardes les photos des autres. C'est raisonnable et c'est un peu triste." }
  ]
},
{
  id:"ja-mariage-demande", min:22, max:45, w:11, cond:s=>s.relations.some(r=>r.type==="couple"&&r.affection>62)&&!s.flags.marie, titre:"Vie de couple",
  texte:s=>{const p=s.relations.find(r=>r.type==="couple")||{duree:3,nom:"cette personne"};
    return `Ça fait ${p.duree} ans avec ${p.nom}. La question est sur la table, posée par quelqu'un d'autre au repas de famille, et tout le monde attend.`},
  choix:[
    { t:"Demander en mariage", req:{argent:3000}, eff:{argent:-3000}, res:[
      {p:8, txt:"Oui. Le mariage aura lieu l'été suivant.", eff:{bonheur:26,flag:{marie:true},relBoost:14}},
      {p:2, txt:"Un non gêné, puis une longue explication. Vous ne vous en remettez pas.", eff:{bonheur:-24,relEnd:true}}
    ]},
    { t:"Dire que rien ne presse", eff:{bonheur:-5,relBoost:-10}, txt:"La conversation retombe. Elle reviendra." },
    { t:"Emménager ensemble à la place", eff:{bonheur:12,argent:-1200,relBoost:8,flag:{concubinage:true}}, txt:"Un bail à deux noms. C'est un engagement moins solennel et tout aussi réel." }
  ]
},

// Adulte 26-49
{
  id:"ad-augmentation", min:24, max:58, w:12, titre:"Travail",
  cond:s=>s.job&&s.job.annees>=2&&s.job.entreprise,
  texte:s=>`Trois ans que tu n'as pas été augmenté chez ${s.job?s.job.entreprise:"ton employeur"}. Un collègue arrivé après toi gagne plus.`,
  choix:[
    { t:"Demander un entretien", res:[
      {p:4, txt:"Accordé. Huit pour cent, et un peu de respect en plus.", eff:{salaire:0.08,bonheur:10,charisme:4}},
      {p:4, txt:"On te promet d'y réfléchir au prochain exercice. On n'y réfléchira pas.", eff:{bonheur:-8}},
      {p:2, txt:"On te répond que le marché est tendu. Tu es catalogué{e} comme difficile.", eff:{bonheur:-10,flag:{catalogue:true}}}
    ]},
    { t:"Chercher ailleurs en silence", eff:{intel:3}, res:[
      {p:5, txt:"Une offre à quinze pour cent de plus. Ton patron s'aligne pour te garder.", eff:{salaire:0.15,bonheur:14,charisme:6}},
      {p:5, txt:"Rien de sérieux ne sort. Tu restes, un peu plus amer.", eff:{bonheur:-6}}
    ]},
    { t:"Laisser couler", eff:{bonheur:-6}, txt:"Tu te dis que ce n'est pas le moment. Ce ne sera jamais le moment." }
  ]
},
{
  id:"ad-burnout", min:26, max:58, w:10, cond:s=>s.job&&s.stress>65, titre:"Travail",
  texte:"Tu pleures dans ta voiture sur le parking avant d'entrer. Ce n'est pas la première fois cette semaine.",
  choix:[
    { t:"Arrêt maladie", eff:{bonheur:16,sante:10,argent:-1500,stress:-45}, txt:"Deux mois. Les trois premières semaines tu dors. Ensuite tu recommences à penser." },
    { t:"Démissionner", eff:{job:null,bonheur:12,stress:-60,charisme:2}, txt:"Tu poses ta lettre un mardi matin. Le soulagement est immédiat, la panique arrive en octobre." },
    { t:"Tenir", res:[
      {p:4, txt:"Ça se tasse. Tu as juste perdu quelque chose en route.", eff:{bonheur:-8,sante:-10,stress:-10}},
      {p:6, txt:"Ça casse. Hospitalisation, et un arrêt beaucoup plus long que si tu avais écouté.", eff:{sante:-22,bonheur:-18,argent:-2500,stress:-50}}
    ]}
  ]
},
{
  id:"ad-enfant-question", min:26, max:42, w:11, cond:s=>s.relations.some(r=>r.type==="couple"&&r.affection>55)&&s.enfants.length===0, titre:"Vie de couple",
  texte:"La conversation revient tous les deux mois maintenant. Un enfant, ou pas.",
  choix:[
    { t:"Essayer", res:[
      {p:6, txt:"Ça marche vite. La première échographie ne ressemble à rien et tu la regardes trente fois.", eff:{naissance:true,bonheur:22}},
      {p:3, txt:"Deux ans d'essais, de rendez-vous, d'attentes. Puis oui.", eff:{naissance:true,bonheur:16,argent:-3000,sante:-5}},
      {p:1, txt:"Ça ne vient pas. Vous finissez par arrêter d'en parler.", eff:{bonheur:-16,relBoost:-8}}
    ]},
    { t:"Attendre encore", eff:{bonheur:-3,relBoost:-5}, txt:"Deux ans de plus. La question ne disparaît pas, elle se tend." },
    { t:"Dire non, clairement", res:[
      {p:5, txt:"L'autre l'accepte. Vous construisez autre chose et ça tient.", eff:{bonheur:6,relBoost:4,flag:{sansEnfant:true}}},
      {p:5, txt:"C'était une condition. La séparation prend six mois.", eff:{bonheur:-20,relEnd:true}}
    ]}
  ]
},
{
  id:"ad-achat-immo", min:26, max:52, w:11, cond:s=>!s.biens.some(b=>b.cat==="immo")&&s.salaire>22000, titre:"Argent",
  texte:"Le banquier te reçoit vingt minutes. Il regarde tes fiches de paie et il annonce un montant.",
  choix:[
    { t:"Signer pour vingt-cinq ans", req:{argent:12000}, eff:{argent:-12000,acheteImmo:true,bonheur:18}, txt:"Les clés dans la main, l'appartement vide, l'écho quand tu parles. Et une dette qui te suivra jusqu'à cinquante ans." },
    { t:"Attendre un meilleur taux", eff:{bonheur:-4,intel:2}, txt:"Les taux montent l'année suivante. Les prix aussi." },
    { t:"Rester locataire par principe", eff:{bonheur:2,argent:2000}, txt:"Tu gardes ta liberté de bouger. On te dira toute ta vie que tu jettes ton argent par les fenêtres." }
  ]
},
{
  id:"ad-infidelite", min:24, max:60, w:9, cond:s=>s.relations.some(r=>r.type==="couple"), titre:"Vie de couple",
  texte:"Un collègue s'attarde après le pot de départ. Il est clair sur ce qu'il propose et il y a un taxi qui attend.",
  choix:[
    { t:"Accepter", eff:{bonheur:8}, res:[
      {p:5, txt:"Personne ne saura jamais. Toi si.", eff:{bonheur:-12,flag:{infidele:true}}},
      {p:5, txt:"Un message mal effacé. Tout s'écroule en une soirée.", eff:{bonheur:-26,relEnd:true,flag:{infidele:true}}}
    ]},
    { t:"Rentrer chez toi", eff:{bonheur:4,relBoost:6}, txt:"Tu rentres et tu regardes la personne endormie autrement." },
    { t:"En parler à ton conjoint", eff:{relBoost:12,charisme:5,bonheur:6}, txt:"Conversation difficile et utile. Vous en sortez plus solides que vous n'y êtes entrés." }
  ]
},
{
  id:"ad-parent-malade", min:30, max:60, w:11, titre:"Famille",
  texte:"Ta mère t'appelle un mardi soir. Elle a des résultats et elle a attendu trois jours pour te le dire.",
  choix:[
    { t:"Tout lâcher pour être présent", eff:{bonheur:-8,sante:-4,argent:-2500,charisme:6,flag:{aidant:true}}, txt:"Tu poses des congés, tu fais des allers-retours, tu apprends le vocabulaire de l'hôpital." },
    { t:"Aider financièrement à distance", req:{argent:6000}, eff:{argent:-6000,bonheur:-6}, txt:"Tu payes ce que tu peux. Ça soulage tout le monde sauf ta conscience." },
    { t:"Garder tes distances", eff:{bonheur:-16,charisme:-4}, txt:"Tu appelles une fois par mois. Tu raccroches toujours trop vite." }
  ]
},
{
  id:"ad-reconversion", min:28, max:50, w:10, cond:s=>s.job&&s.stats.bonheur<48, titre:"Travail",
  texte:"Quinze ans dans le même secteur. Tu ouvres par hasard une page sur une formation qui n'a rien à voir et tu la lis en entier.",
  choix:[
    { t:"Tout plaquer pour se reconvertir", req:{argent:7000}, eff:{argent:-7000,job:null,intel:8,bonheur:14,flag:{reconversion:true}}, txt:"Un an sans salaire, des cours avec des gens de vingt ans, et une énergie que tu croyais perdue." },
    { t:"Se former le soir en gardant le poste", eff:{bonheur:-6,intel:6,sante:-4,flag:{formationSoir:true}}, txt:"Deux ans de nuits courtes. Tu tiens parce que tu vois la sortie." },
    { t:"Fermer l'onglet", eff:{bonheur:-6}, txt:"Tu y repenseras chaque année au moment des entretiens annuels." }
  ]
},
{
  id:"ad-heritage", min:30, max:65, w:8, titre:"Famille",
  texte:"Une grand-tante que tu voyais deux fois par an est morte. Le notaire te convoque.",
  choix:[
    { t:"Accepter la succession", res:[
      {p:4, txt:"Vingt-huit mille euros. Tu ne sais pas quoi ressentir.", eff:{argent:28000,bonheur:6}},
      {p:4, txt:"Une maison en ruine dans un village vide, et des travaux.", eff:{argent:-4000,bonheur:2,flag:{maisonFamille:true}}},
      {p:2, txt:"Des dettes. Tu passes six mois à te battre pour t'en sortir.", eff:{argent:-6000,bonheur:-10,intel:4}}
    ]},
    { t:"Renoncer", eff:{bonheur:-2,intel:2}, txt:"Un courrier, une signature, et l'histoire s'arrête là." }
  ]
},
{
  id:"ad-accident", min:20, max:70, w:8, titre:"Imprévu",
  texte:"Une voiture grille un feu. Tu la vois arriver et tu n'as pas le temps de faire autre chose que de te contracter.",
  choix:[
    { t:"Subir", res:[
      {p:4, txt:"Trois côtes, six semaines d'arrêt, et une peur qui reste aux carrefours.", eff:{sante:-18,bonheur:-10,argent:-800}},
      {p:3, txt:"Beaucoup de tôle, aucun blessé. L'assurance couvre.", eff:{sante:-4,bonheur:-4}},
      {p:2, txt:"Hospitalisation longue. Tu ne remarcheras jamais tout à fait pareil.", eff:{sante:-32,physique:-20,bonheur:-18,argent:-3000,flag:{sequelles:true}}},
      {p:1, txt:"Tu t'en sors sans une égratignure. Le conducteur d'en face non.", eff:{bonheur:-16,intel:4}}
    ]}
  ]
},
{
  id:"ad-promotion-choix", min:28, max:56, w:10, cond:s=>s.job&&s.job.grade<s.job.echelons.length-1&&s.job.annees>=3, titre:"Travail",
  texte:s=>`On te propose le poste au-dessus. Plus d'argent, plus d'heures, et tu deviens le supérieur de gens avec qui tu déjeunes.`,
  choix:[
    { t:"Accepter", eff:{promo:true,bonheur:8,stress:18}, txt:"Le premier mois est grisant. Le deuxième t'apprend ce que veut dire arbitrer." },
    { t:"Refuser pour garder ta vie", eff:{bonheur:10,stress:-8,charisme:-3}, txt:"On ne te le proposera plus. Tu rentres à dix-huit heures pendant vingt ans et tu ne le regrettes pas." }
  ]
},
{
  id:"ad-entreprise", min:25, max:52, w:9, cond:s=>!s.flags.entreprise&&s.stats.charisme>52, titre:"Argent",
  texte:"Tu as une idée depuis deux ans. Quelqu'un vient de lancer à peu près la même chose et ça marche.",
  choix:[
    { t:"Se lancer quand même", req:{argent:9000}, eff:{argent:-9000,flag:{entreprise:true},job:null,bonheur:12,stress:25}, txt:"Statut déposé, premier client en quatre mois, et des nuits à faire les comptes." },
    { t:"Le faire en parallèle du travail", req:{argent:2000}, eff:{argent:-2000,flag:{entrepriseSide:true},bonheur:5,sante:-6,stress:15}, txt:"Les week-ends y passent. Ça avance lentement mais ça avance." },
    { t:"Laisser tomber", eff:{bonheur:-8,intel:2}, txt:"Trois ans plus tard tu vois leur logo dans le métro." }
  ]
},

// Milieu 50-64
{
  id:"mi-corps", min:48, max:64, w:12, titre:"Le corps",
  texte:"Le médecin regarde ta prise de sang plus longtemps que d'habitude, puis il repose ses lunettes.",
  choix:[
    { t:"Changer complètement d'hygiène de vie", eff:{sante:18,physique:10,bonheur:-4,argent:-1200}, txt:"Sport trois fois par semaine, moins d'alcool, plus de sommeil. C'est ennuyeux et ça marche." },
    { t:"Prendre le traitement et rien changer", eff:{sante:5,argent:-600}, txt:"Une boîte de comprimés sur la table de la cuisine, tous les matins, pour toujours." },
    { t:"Ignorer", eff:{sante:-16,bonheur:3}, txt:"Tu jettes l'ordonnance. Ça te rattrapera, mais pas tout de suite." }
  ]
},
{
  id:"mi-nid-vide", min:48, max:62, w:11, cond:s=>s.enfants.length>0, titre:"Famille",
  texte:"Le dernier vient de partir. La maison fait un bruit que tu ne lui connaissais pas.",
  choix:[
    { t:"Reprendre quelque chose que tu avais lâché", eff:{bonheur:14,intel:5,charisme:4}, txt:"Un instrument, une langue, un projet de vingt ans d'âge. Ça revient plus vite que prévu." },
    { t:"Déménager plus petit", eff:{argent:35000,bonheur:6,vendImmo:true}, txt:"Vous vendez. Le jour du départ, tu fais le tour des pièces vides une dernière fois." },
    { t:"Ne rien changer", eff:{bonheur:-8}, txt:"Tu gardes leur chambre en l'état pendant huit ans." }
  ]
},
{
  id:"mi-licenciement", min:45, max:62, w:10, cond:s=>!!s.job, titre:"Travail",
  texte:"Plan social. Ton nom est sur la liste. On te parle de restructuration et d'accompagnement personnalisé.",
  choix:[
    { t:"Négocier le départ", cond:s=>s.stats.charisme>48, res:[
      {p:6, txt:"Rupture conventionnelle avantageuse. Tu sors avec de quoi voir venir.", eff:{job:null,argent:24000,bonheur:4}},
      {p:4, txt:"Ils ne bougent pas d'un euro. Tu signes quand même.", eff:{job:null,argent:9000,bonheur:-8}}
    ]},
    { t:"Contester aux prud'hommes", eff:{job:null,bonheur:-6,argent:-2000}, res:[
      {p:5, txt:"Trois ans de procédure. Tu gagnes.", eff:{argent:32000,bonheur:10}},
      {p:5, txt:"Trois ans de procédure. Tu perds et tu as payé l'avocat.", eff:{argent:-3000,bonheur:-14}}
    ]},
    { t:"Partir sans faire de vagues", eff:{job:null,argent:11000,bonheur:-4}, txt:"Un pot de départ tiède, un discours générique, et un badge rendu à l'accueil." }
  ]
},
{
  id:"mi-retrouvailles", min:45, max:66, w:9, titre:"Imprévu",
  texte:"Un message d'une personne que tu n'as pas vue depuis vingt-cinq ans. Elle passe dans ta ville jeudi.",
  choix:[
    { t:"Accepter le café", eff:{bonheur:12,charisme:4}, txt:"Deux heures qui passent en dix minutes. Vous vous promettez de recommencer et vous le ferez peut-être." },
    { t:"Ne pas répondre", eff:{bonheur:-5}, txt:"Le message reste en attente sur ton téléphone pendant des mois." }
  ]
},

// Senior 65+
{
  id:"se-retraite", min:62, max:70, w:14, cond:s=>!!s.job&&!s.flags.retraite, titre:"Retraite",
  texte:s=>`Tu as l'âge. Le calcul est fait : ta pension sera d'environ ${Math.round(s.salaire*0.52/1000)} mille euros par an.`,
  choix:[
    { t:"Partir maintenant", eff:{retraite:true,bonheur:16,stress:-40}, txt:"Le dernier jour, tu emportes un carton avec trois objets et une plante à moitié morte." },
    { t:"Continuer trois ans de plus", eff:{bonheur:-6,sante:-6,pensionBonus:0.12}, txt:"Trois ans pour une pension un peu meilleure. Le calcul se discute." }
  ]
},
{
  id:"se-petitsenfants", min:58, max:80, w:12, cond:s=>s.enfants.some(e=>e.age>26), titre:"Famille",
  texte:"On te met un nourrisson dans les bras et on te dit que c'est le tien, en quelque sorte.",
  choix:[
    { t:"Être très présent", eff:{bonheur:22,sante:4,argent:-2000}, txt:"Les mercredis, les vacances, les goûters. Tu es meilleur qu'avec tes propres enfants et tu le sais." },
    { t:"Rester à distance respectueuse", eff:{bonheur:6}, txt:"Tu les vois aux fêtes. Ils t'aiment bien sans te connaître vraiment." }
  ]
},
{
  id:"se-deuil", min:60, max:95, w:11, cond:s=>s.relations.some(r=>r.type==="couple"&&r.duree>18), titre:"Deuil",
  texte:s=>{const p=s.relations.find(r=>r.type==="couple")||{nom:"La personne avec qui tu vivais"};
    return `${p.nom} est mort cette nuit. Tu étais dans la pièce d'à côté.`},
  choix:[
    { t:"S'effondrer", eff:{bonheur:-32,sante:-12,relEnd:true}, txt:"Tu ne ranges rien pendant deux ans. Les vêtements restent dans l'armoire." },
    { t:"Tenir pour les autres", eff:{bonheur:-20,charisme:6,relEnd:true}, txt:"Tu organises tout, tu réponds à tout le monde, et tu pleures seul en février." }
  ]
},
{
  id:"se-bilan", min:70, max:95, w:10, titre:"Bilan",
  texte:"Un enfant, ou un journaliste local, ou simplement quelqu'un dans une salle d'attente te demande si tu as des regrets.",
  choix:[
    { t:"Dire que non", eff:{bonheur:8}, txt:"Tu mens un peu. C'est plus simple et ça fait plaisir à tout le monde." },
    { t:"Dire la vérité", eff:{bonheur:12,charisme:8}, txt:"Tu en cites deux, précisément. La personne en face ne s'attendait pas à autant d'honnêteté." },
    { t:"Ne pas répondre", eff:{bonheur:-4}, txt:"Tu regardes par la fenêtre jusqu'à ce qu'on parle d'autre chose." }
  ]
},

// Evenements recurrents
{
  id:"rc-controle", min:18, max:80, w:5, once:false, cond:s=>s.flags.permis, titre:"Imprévu",
  texte:"Contrôle routier. Tu roulais un peu trop vite et tu le sais.",
  choix:[
    { t:"Rester poli", res:[
      {p:6, txt:"Simple avertissement.", eff:{}},
      {p:4, txt:"Cent trente-cinq euros et un point.", eff:{argent:-135,bonheur:-3}}
    ]},
    { t:"Contester sur place", cond:s=>s.stats.charisme>60, res:[
      {p:4, txt:"Il te laisse partir en soupirant.", eff:{charisme:3}},
      {p:6, txt:"Il ajoute une contravention pour le pneu arrière.", eff:{argent:-230,bonheur:-6}}
    ]}
  ]
},
{
  id:"rc-loyer", min:20, max:70, w:5, once:false, cond:s=>s.argent<400&&!s.biens.some(b=>b.cat==="immo"), titre:"Argent",
  texte:"Le loyer tombe dans quatre jours et il n'y a pas assez sur le compte.",
  choix:[
    { t:"Demander une avance au travail", cond:s=>!!s.job, res:[
      {p:7, txt:"Accordé, avec un regard.", eff:{argent:900,bonheur:-4}},
      {p:3, txt:"Refusé. Politique de l'entreprise.", eff:{bonheur:-8}}
    ]},
    { t:"Emprunter à un proche", eff:{argent:800,bonheur:-6,charisme:-3}, txt:"Tu y arrives, et tu détestes chaque seconde du coup de fil." },
    { t:"Découvert et frais bancaires", eff:{argent:-180,bonheur:-6}, txt:"Agios, commission d'intervention, lettre d'information payante. La pauvreté coûte cher." }
  ]
},
{
  id:"rc-collegue", min:20, max:64, w:6, once:false, cond:s=>!!s.job, titre:"Travail",
  texte:"Un collègue s'attribue publiquement un travail que tu as fait seul.",
  choix:[
    { t:"Le reprendre en réunion", cond:s=>s.stats.charisme>50, res:[
      {p:6, txt:"Silence gêné puis tout le monde a compris. Il ne recommence pas.", eff:{charisme:6,bonheur:6}},
      {p:4, txt:"Tu passes pour mesquin. Injuste mais efficace, pour lui.", eff:{charisme:-5,bonheur:-6}}
    ]},
    { t:"Envoyer un mail avec les preuves", eff:{intel:3}, res:[
      {p:6, txt:"Le chef comprend sans le dire. Ça compte pour la suite.", eff:{bonheur:5,promoChance:true}},
      {p:4, txt:"Aucune réponse. Le mail existe, c'est déjà ça.", eff:{bonheur:-4}}
    ]},
    { t:"Laisser passer", eff:{bonheur:-7}, txt:"Tu te tais et tu comptes. C'est la troisième fois." }
  ]
},
{
  id:"rc-solitude", min:25, max:90, w:5, once:false, cond:s=>s.relations.filter(r=>r.type!=="parent").length===0, titre:"Solitude",
  texte:"Trois jours sans adresser la parole à quelqu'un autrement que pour commander à manger.",
  choix:[
    { t:"Forcer une sortie", eff:{bonheur:8,charisme:4,argent:-60}, txt:"C'est laborieux au début. Puis tu ris pour de vrai vers vingt-trois heures." },
    { t:"S'y habituer", eff:{bonheur:-9,intel:4}, txt:"On peut vivre longtemps comme ça. Beaucoup de gens le font." }
  ]
}
];

const FLAVOR = [
  { min:3, max:11, t:"Tu perds une dent en mordant dans une pomme. Tu la gardes dans une boîte." },
  { min:3, max:11, t:"Une sortie scolaire au musée. Tu retiens surtout le sandwich." },
  { min:6, max:12, t:"Tu apprends à faire du vélo sans les mains et tu le montres à tout le monde." },
  { min:12, max:17, t:"Une chanson te retourne le cerveau. Tu l'écoutes quatre cents fois." },
  { min:12, max:18, t:"Tu changes de coupe de cheveux. Les photos vieilliront mal." },
  { min:13, max:19, t:"Tu découvres un film qui devient une référence pour toute ta vie." },
  { min:18, max:30, t:"Un ami se marie. Tu danses jusqu'à quatre heures du matin." },
  { min:18, max:40, t:"Tu déménages encore. Les cartons ne sont jamais vraiment défaits." },
  { min:20, max:60, t:"Un mois entier passe sans que rien de notable ne se produise." },
  { min:22, max:60, t:"Tu prends conscience que les gens autour de toi vieillissent aussi." },
  { min:25, max:70, t:"Tu recroises un professeur dans la rue. Il ne te reconnaît pas." },
  { min:30, max:70, t:"Un dimanche d'octobre parfaitement vide et parfaitement bien." },
  { min:35, max:80, t:"Tu retrouves une photo de toi à vingt ans et tu restes dessus longtemps." },
  { min:45, max:90, t:"Un enterrement. Vous étiez du même âge." },
  { min:60, max:95, t:"Tu mets plus longtemps à te lever le matin. Rien de grave, juste plus longtemps." }
];
