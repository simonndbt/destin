const EVENTS_AGES = [

{
  id:"pe-fratrie", min:2, max:8, w:20, cond:s=>!s.flags.fratrie,
  titre:"La maison",
  texte:"Ta mère revient avec un paquet qui pleure. On te demande de faire moins de bruit, et pour la première fois la maison ne tourne plus autour de toi.",
  choix:[
    { t:"L'adopter tout de suite", eff:{flag:{fratrie:true}, bonheur:8, charisme:3},
      txt:"Tu passes des heures à côté du berceau à commenter ce qui s'y passe." },
    { t:"Faire des bêtises pour qu'on te regarde", eff:{flag:{fratrie:true}, bonheur:-4}, res:[
      {p:6, txt:"Ça marche trois jours, puis plus du tout.", eff:{bonheur:-4}},
      {p:4, txt:"Tes parents comprennent et te gardent une place. Tu t'en souviendras.", eff:{bonheur:10}}
    ]},
    { t:"Faire comme si de rien n'était", eff:{flag:{fratrie:true}, bonheur:-2},
      txt:"Tu apprends très tôt à ne rien demander. C'est pratique, et ça se paye plus tard." }
  ]
},
{
  id:"pe-garde", min:5, max:8, w:14,
  titre:"La maison",
  texte:"L'école finit à seize heures trente et le travail à dix-huit. Il faut bien que quelqu'un comble les deux heures du milieu.",
  choix:[
    { t:"La garderie", eff:{charisme:4, bonheur:-2},
      txt:"Une salle avec trente enfants, une dame qui compte les têtes, et les devoirs faits n'importe comment." },
    { t:"Chez ta grand-mère", eff:{bonheur:6, physique:-2},
      txt:"Trop de goûter, la télé allumée, et des histoires sur ta mère enfant que personne d'autre ne te raconterait." },
    { t:"Seul{e} à la maison avec la clé autour du cou", eff:{intel:3, bonheur:-4, charisme:-2},
      txt:"Deux heures de silence tous les jours. Tu deviens très autonome et très doué{e} pour t'ennuyer." }
  ]
},
{
  id:"pe-maladie", min:2, max:8, w:16, once:false,
  titre:"La maison",
  texte:"Quarante de fièvre à deux heures du matin. Le médecin de garde met une heure à venir.",
  choix:[
    { t:"Pleurer toute la nuit", eff:{sante:-3, bonheur:-2},
      txt:"Ta mère ne dort pas non plus. Au matin la fièvre tombe toute seule." },
    { t:"Dormir contre quelqu'un", eff:{sante:-2, bonheur:3},
      txt:"Tu te réveilles dans le lit des parents, en travers, comme d'habitude." }
  ]
},
{
  id:"pe-dispute", min:4, max:8, w:14,
  titre:"La maison",
  texte:"Une porte fermée, deux voix qui montent derrière, et ton prénom qui revient trois fois.",
  choix:[
    { t:"Aller frapper à la porte", eff:{bonheur:-3, charisme:3},
      txt:"Les voix s'arrêtent net. On te dit que tout va bien, sur un ton qui dit le contraire." },
    { t:"Retourner dans ta chambre", eff:{trait:"anxieux", bonheur:-5},
      txt:"Tu apprends à repérer le bruit d'une dispute deux pièces plus loin. Ça ne se désapprend pas." },
    { t:"Monter le son des dessins animés", eff:{bonheur:-1},
      txt:"Ça couvre à peu près. C'est la première fois que tu fais semblant de ne pas entendre." }
  ]
},
{
  id:"pe-demenagement", min:4, max:6, w:12,
  titre:"La maison",
  texte:"Des cartons partout pendant deux semaines, puis une chambre qui sent la peinture et dont tu ne connais pas les bruits.",
  choix:[
    { t:"Explorer tout de suite", eff:{charisme:3, bonheur:4},
      txt:"Tu as fait le tour du jardin et des voisins avant que le camion soit vide." },
    { t:"Réclamer l'ancienne maison pendant six mois", eff:{bonheur:-4},
      txt:"Tu la décris à qui veut l'entendre, en ajoutant chaque fois une pièce qui n'a jamais existé." }
  ]
},
{
  id:"pe-doudou", min:5, max:7, w:10, once:false,
  titre:"La maison",
  texte:"Le doudou reste dans un caddie, dans un train, ou sous un banc. On s'en aperçoit à l'heure du coucher.",
  choix:[
    { t:"Refuser tout remplaçant", eff:{bonheur:-4, physique:-1},
      txt:"Trois nuits difficiles pour toute la maison, et un objet racheté à l'identique qui ne trompe personne." },
    { t:"En adopter un autre le soir même", eff:{bonheur:2},
      txt:"Le nouveau prend le même prénom. Personne ne relève." }
  ]
},
{
  id:"pe-mots", min:5, max:7, w:12,
  titre:"École",
  texte:"Tu inverses des lettres et tu bloques sur des mots que les autres lisent sans y penser. La maîtresse en parle à tes parents un soir de novembre.",
  choix:[
    { t:"Aller chez l'orthophoniste", eff:{intel:5, bonheur:-2},
      txt:"Deux ans de séances le jeudi. À la fin tu lis comme les autres, et tu sais ce que ça coûte." },
    { t:"Faire comme si de rien n'était", eff:{intel:-3, bonheur:-4, charisme:2},
      txt:"Tu apprends surtout à deviner les mots au lieu de les lire. Ça tient jusqu'au collège." }
  ]
},
{
  id:"pe-parc", min:4, max:7, w:12,
  titre:"Dehors",
  texte:"Le square, un bac à sable, et un enfant qui a le seau que tu voulais.",
  choix:[
    { t:"Le lui prendre", eff:{physique:2, charisme:-2}, res:[
      {p:5, txt:"Ça marche. Sa mère te regarde d'un air que tu ne comprends pas encore.", eff:{bonheur:2}},
      {p:5, txt:"Il te pousse, tu tombes, tu hurles. Fin de la sortie.", eff:{bonheur:-4, sante:-1}}
    ]},
    { t:"Proposer d'échanger", eff:{charisme:5, bonheur:4},
      txt:"Vous jouez ensemble une heure. Tu ne le reverras jamais et tu t'en souviendras longtemps." },
    { t:"Aller voir ailleurs", eff:{bonheur:-1, intel:2},
      txt:"Tu passes la sortie à regarder les fourmis au pied du toboggan. C'était mieux que le seau." }
  ]
},

{
  id:"enf-instit", min:6, max:11, w:16,
  titre:"École",
  texte:"Le maître de cette année ne ressemble à aucun autre. Il parle aux enfants comme à des gens, et il ne laisse rien passer.",
  choix:[
    { t:"Travailler pour lui plaire", eff:{intel:6, bonheur:6},
      txt:"Tu apprends des choses sans t'en apercevoir. Trente ans plus tard, tu te souviendras de son nom." },
    { t:"Le tester", eff:{charisme:4}, res:[
      {p:6, txt:"Il ne s'énerve pas et te confie les clés du placard. Tu ne recommences pas.", eff:{intel:4, bonheur:6}},
      {p:4, txt:"Il te met au fond, seul{e}, pour l'année entière.", eff:{bonheur:-8, intel:-2}}
    ]},
    { t:"Passer inaperçu{e}", eff:{intel:2},
      txt:"Une année de plus, une case cochée, et rien qui reste." }
  ]
},
{
  id:"enf-cantine", min:6, max:11, w:10, once:false,
  titre:"École",
  texte:"À la cantine, il y a la table où on rigole et la table où il reste de la place.",
  choix:[
    { t:"Forcer un peu pour la première", eff:{charisme:4, bonheur:3},
      txt:"On te fait une place en soupirant, puis on te la garde le lendemain." },
    { t:"T'asseoir où il reste de la place", eff:{bonheur:-2, intel:2},
      txt:"Tu manges avec un garçon qui connaît le nom de tous les os du corps humain." }
  ]
},
{
  id:"enf-anniversaire", min:6, max:11, w:12,
  titre:"École",
  texte:"Douze invitations distribuées à la récréation, un gâteau prévu pour douze, et le mercredi qui arrive.",
  choix:[
    { t:"Inviter toute la classe", eff:{charisme:5}, res:[
      {p:6, txt:"Dix-huit enfants dans le salon. Ta mère met trois jours à s'en remettre, toi jamais tout à fait.", eff:{bonheur:12}},
      {p:4, txt:"Quatre viennent. Vous jouez quand même, et c'est plus calme.", eff:{bonheur:-4, charisme:2}}
    ]},
    { t:"N'inviter que deux personnes", eff:{bonheur:6, charisme:2},
      txt:"Trois enfants, une piscine gonflable, et personne pour gâcher la journée." }
  ]
},
{
  id:"enf-ecran", min:8, max:12, w:12,
  titre:"La maison",
  texte:"Une heure par jour, pas plus, et pas avant les devoirs. La règle est affichée sur le frigo.",
  choix:[
    { t:"La contourner", eff:{intel:-2, sante:-2, bonheur:4}, res:[
      {p:5, txt:"Tu deviens très bon{ne} pour entendre les clés dans la serrure.", eff:{charisme:3}},
      {p:5, txt:"Trois semaines de privation totale après t'être fait prendre.", eff:{bonheur:-8}}
    ]},
    { t:"La respecter", eff:{intel:3, bonheur:-1},
      txt:"Une heure, chronomètre en main. Tu deviens redoutable dans ce que tu choisis d'en faire." }
  ]
},
{
  id:"enf-colonie", min:8, max:12, w:12,
  titre:"Vacances",
  texte:"Deux semaines en colonie, à trois cents kilomètres, sans personne de connu.",
  choix:[
    { t:"Y aller", eff:{charisme:6, physique:3, bonheur:6},
      txt:"Tu rentres avec deux adresses, un tee-shirt qui n'est pas le tien et l'idée qu'on peut vivre ailleurs." },
    { t:"Refuser", eff:{bonheur:-3},
      txt:"Deux semaines chez toi à faire du vélo dans la même rue. C'était très bien aussi." },
    { t:"Y aller et vouloir rentrer dès le deuxième jour", eff:{bonheur:-6, charisme:3},
      txt:"On te passe tes parents au téléphone. Tu finis la colonie et tu ne la refais jamais." }
  ]
},
{
  id:"enf-argentpoche", min:7, max:11, w:12, once:false,
  titre:"La maison",
  texte:"Deux euros par semaine, versés le samedi, contre la table débarrassée tous les soirs.",
  choix:[
    { t:"Tout dépenser en bonbons", eff:{argent:-8, bonheur:5, sante:-2},
      txt:"Le sachet dure un après-midi. Tu recommences le samedi suivant." },
    { t:"Garder dans une boîte", eff:{argent:40, bonheur:2, intel:2},
      txt:"Quarante euros en fin d'année, comptés trois fois par semaine." }
  ]
},
{
  id:"enf-betise", min:6, max:11, w:14, once:false,
  titre:"La maison",
  texte:"La vitre du garage, un ballon, et personne d'autre dans le jardin au moment des faits.",
  choix:[
    { t:"Avouer", eff:{charisme:3}, res:[
      {p:7, txt:"Une engueulade courte et l'affaire est close. On t'en reparle vingt ans après en riant.", eff:{bonheur:4}},
      {p:3, txt:"Deux semaines sans sortir. La vitre coûtait plus cher que tu ne croyais.", eff:{bonheur:-6}}
    ]},
    { t:"Accuser le chien du voisin", eff:{bonheur:-2}, res:[
      {p:5, txt:"Ça passe. Tu y repenses chaque fois que tu vois ce chien.", eff:{charisme:2}},
      {p:5, txt:"Ça ne passe pas du tout, et le mensonge coûte plus cher que la vitre.", eff:{bonheur:-8, charisme:-3}}
    ]}
  ]
},
{
  id:"enf-musique", min:6, max:11, w:14,
  titre:"Mercredi",
  texte:"Solfège le mercredi à quatorze heures, décidé par quelqu'un d'autre que toi.",
  choix:[
    { t:"T'y mettre pour de bon", eff:{intel:5, bonheur:4, flag:{musique:true}},
      txt:"Trois ans plus tard tu joues correctement, et personne ne se souvient que tu ne voulais pas y aller." },
    { t:"Faire semblant", eff:{bonheur:-3, charisme:2},
      txt:"Tu apprends surtout à faire croire que tu as travaillé, ce qui servira ailleurs." },
    { t:"Refuser d'y retourner", eff:{bonheur:2},
      txt:"Grosse dispute, un mercredi libre, et un instrument qui prend la poussière dans un placard." }
  ]
},
{
  id:"enf-classe", min:7, max:11, w:12,
  titre:"École",
  texte:"Le conseil de fin d'année hésite. Redoubler pour consolider, ou passer et suivre comme on peut.",
  choix:[
    { t:"Redoubler", eff:{intel:5, bonheur:-8, charisme:-3},
      txt:"Une année de plus, des camarades plus jeunes, et des bases qui tiennent enfin." },
    { t:"Passer", eff:{bonheur:4}, res:[
      {p:5, txt:"Tu t'accroches et tu rattrapes en un trimestre.", eff:{intel:4}},
      {p:5, txt:"Tu passes l'année entière à courir derrière.", eff:{intel:-3, bonheur:-6}}
    ]}
  ]
},
{
  id:"enf-nouveau", min:6, max:11, w:12,
  titre:"École",
  texte:"Un nouvel élève arrive en février, avec un accent et des chaussures dont tout le monde parle.",
  choix:[
    { t:"L'inviter à jouer", eff:{charisme:5, bonheur:5},
      txt:"Il devient ton meilleur ami jusqu'au collège, puis vous vous perdez de vue sans raison." },
    { t:"Suivre les autres", eff:{charisme:2, bonheur:-5},
      txt:"Tu ne dis rien de méchant. Tu ne dis rien du tout, et c'est bien ce qui te restera." }
  ]
},
{
  id:"enf-recre", min:6, max:11, w:10, once:false,
  titre:"École",
  texte:"On fait les équipes dans la cour. Deux capitaines choisissent à tour de rôle.",
  choix:[
    { t:"Te mettre en avant", eff:{charisme:4}, res:[
      {p:5, txt:"Choisi{e} en troisième. Tu marques, en plus.", eff:{bonheur:6, physique:2}},
      {p:5, txt:"Choisi{e} en dernier quand même. La cour a une mémoire longue.", eff:{bonheur:-5}}
    ]},
    { t:"Aller jouer à autre chose", eff:{bonheur:2, intel:2},
      txt:"Vous êtes quatre au fond de la cour à inventer un jeu que personne d'autre ne comprend." }
  ]
},
{
  id:"enf-secret", min:8, max:11, w:12,
  titre:"La maison",
  texte:"Une lettre de la banque laissée sur la table, et le mot saisi ce soir là : découvert. Personne ne t'explique.",
  choix:[
    { t:"Poser la question", eff:{intel:4, bonheur:-3},
      txt:"On te répond que ce ne sont pas tes affaires, d'une voix qui te dit que si, un peu." },
    { t:"Ne rien demander et faire attention", eff:{trait:"anxieux", intel:3, bonheur:-4},
      txt:"Tu arrêtes de réclamer quoi que ce soit pendant deux ans. Personne ne remarque." }
  ]
},

{
  id:"ado-corps", min:12, max:15, w:14,
  titre:"Adolescence",
  texte:"Le corps change plus vite que le reste, et pas dans l'ordre que tu aurais choisi. Les photos de classe de cette année là, tu ne les montreras à personne.",
  choix:[
    { t:"Te cacher sous des vêtements trop grands", eff:{apparence:-3, charisme:-4, bonheur:-4},
      txt:"Deux ans de sweat à capuche par trente degrés. Ça passe, comme tout le reste." },
    { t:"En faire une blague avant les autres", eff:{charisme:6, bonheur:3},
      txt:"Tu apprends à dire toi-même ce que les autres allaient dire. C'est une arme qui sert longtemps." },
    { t:"T'y mettre sérieusement", eff:{physique:6, apparence:4, bonheur:4},
      txt:"Des pompes dans ta chambre tous les soirs, comptées à voix basse pour que personne n'entende." }
  ]
},
{
  id:"ado-ami", min:12, max:17, w:14,
  titre:"Adolescence",
  texte:"Ton meilleur ami depuis le primaire s'est mis à traîner avec d'autres. Ce midi, il a ri à une blague qui te visait.",
  choix:[
    { t:"Lui en parler seul à seul", eff:{charisme:4}, res:[
      {p:6, txt:"Il ne s'en était pas rendu compte. Ça repart, un peu différemment.", eff:{bonheur:8}},
      {p:4, txt:"Il te répond que tu prends tout mal. Vous ne vous parlez plus jusqu'en juin.", eff:{bonheur:-12}}
    ]},
    { t:"Prendre les devants et t'éloigner", eff:{bonheur:-8, charisme:3},
      txt:"Tu changes de table, de groupe, de trajet. Personne ne te demande pourquoi." },
    { t:"Faire comme si de rien n'était", eff:{bonheur:-5},
      txt:"Vous restez amis deux ans de plus, sans jamais reparler de ce midi là." }
  ]
},
{
  id:"ado-jeux", min:13, max:17, w:14, once:false,
  titre:"Adolescence",
  texte:"Cinq heures par soir sur le même jeu, avec des gens que tu n'as jamais vus et qui comptent plus que ceux du lycée.",
  choix:[
    { t:"Continuer", eff:{sante:-4, bonheur:6, charisme:-2, intel:2},
      txt:"Vous montez très haut dans le classement. Personne autour de toi ne comprend ce que ça représente." },
    { t:"Te limiter le week-end", eff:{intel:3, bonheur:-2},
      txt:"Deux soirs par semaine au lieu de sept. Les notes remontent, l'ennui aussi." },
    { t:"Vendre ton compte", eff:{argent:300, bonheur:-6},
      txt:"Trois cents euros et deux ans de soirées effacés en un clic. Tu regrettes le lendemain matin." }
  ]
},
{
  id:"ado-conduite", min:16, max:17, w:14,
  titre:"Adolescence",
  texte:"La conduite accompagnée coûte moins cher et prend plus de temps. Il faut trois mille kilomètres avec un parent dans le siège de droite.",
  choix:[
    { t:"T'y mettre", req:{argent:1100}, eff:{argent:-1100, flag:{conduiteAcc:true}, intel:3, bonheur:6},
      txt:"Trois mille kilomètres à écouter des remarques sur ta façon de freiner. Tu auras le permis du premier coup." },
    { t:"Attendre dix-huit ans", eff:{bonheur:-3},
      txt:"Comme presque tout le monde. Ça coûtera plus cher et ça prendra plus longtemps." },
    { t:"Conduire quand même la voiture de la maison", eff:{bonheur:4}, res:[
      {p:6, txt:"Deux tours de quartier un dimanche matin, jamais découverts.", eff:{charisme:3}},
      {p:4, txt:"Un pare-choc contre un poteau et une facture que tu rembourses sur deux ans.", eff:{argent:-900, bonheur:-10}}
    ]}
  ]
},
{
  id:"ado-engagement", min:14, max:17, w:12,
  titre:"Adolescence",
  texte:"Une manifestation part du lycée à dix heures. Certains y vont pour la cause, d'autres pour ne pas aller en cours.",
  choix:[
    { t:"Y aller et t'impliquer vraiment", eff:{charisme:6, intel:3, bonheur:6, flag:{engageJeune:true}},
      txt:"Tu finis à prendre la parole devant le lycée, la voix qui tremble et les idées claires." },
    { t:"Y aller pour sécher", eff:{bonheur:4, intel:-2},
      txt:"Trois heures dehors, un sandwich, et aucune idée de ce qui était demandé." },
    { t:"Rester en cours", eff:{intel:3, charisme:-2},
      txt:"Vous êtes six dans la salle. Le professeur fait cours normalement, ce qui vous met tous mal à l'aise." }
  ]
},
{
  id:"ado-grandparent", min:12, max:17, w:14,
  titre:"Adolescence",
  texte:"Ta grand-mère meurt en février. C'est le premier enterrement où tu comprends ce qui se passe.",
  choix:[
    { t:"Parler devant tout le monde", eff:{charisme:6, bonheur:-10},
      txt:"Tu lis trois phrases écrites la veille. Ta mère te serre le bras à la fin et ne dit rien." },
    { t:"Rester au fond", eff:{bonheur:-12},
      txt:"Tu passes la cérémonie à regarder tes chaussures. Ça remonte des années plus tard, à des moments inattendus." },
    { t:"T'occuper des autres", eff:{charisme:4, bonheur:-8, trait:"resilient"},
      txt:"Tu sers le café, tu ranges les chaises, tu réponds au téléphone. Tu ne pleures pas ce jour là." }
  ]
},
{
  id:"ado-bulletin", min:12, max:16, w:12, once:false,
  titre:"Adolescence",
  texte:"Le bulletin arrive par courrier. Tu es devant la boîte aux lettres avant tout le monde.",
  choix:[
    { t:"Le donner tel quel", eff:{bonheur:-2, charisme:2},
      txt:"Une soirée pénible, des promesses, et le sujet clos jusqu'au trimestre suivant." },
    { t:"Le faire disparaître", eff:{bonheur:3}, res:[
      {p:5, txt:"Personne ne réclame. Tu recommences au trimestre suivant.", eff:{intel:-3}},
      {p:5, txt:"Le professeur principal appelle à la maison un mardi soir.", eff:{bonheur:-12, intel:2}}
    ]},
    { t:"Imiter la signature", eff:{charisme:3}, res:[
      {p:4, txt:"Ça passe toute l'année. Tu gardes ce talent pour plus tard.", eff:{bonheur:4}},
      {p:6, txt:"Ça ne passe pas, et le mensonge pèse plus lourd que les notes.", eff:{bonheur:-14}}
    ]}
  ]
},
{
  id:"ado-fugue", min:14, max:17, w:10,
  titre:"Adolescence",
  texte:"Après une dispute de trop, tu prends un sac et tu sors. Il est vingt heures et il fait déjà nuit.",
  choix:[
    { t:"Aller chez un ami", eff:{bonheur:-4, charisme:3},
      txt:"Ses parents préviennent les tiens à vingt-deux heures. Tu rentres, et on parle enfin." },
    { t:"Marcher toute la nuit", eff:{sante:-5, bonheur:-8, trait:"resilient"},
      txt:"Sept heures dehors et un retour à l'aube. Personne ne t'a cherché{e}, c'est ça le pire." },
    { t:"Faire demi-tour au bout de la rue", eff:{bonheur:-2},
      txt:"Tu poses le sac dans l'entrée. La télé est allumée, on ne t'a même pas vu{e} partir." }
  ]
},

{
  id:"re-lundi", min:63, max:75, w:24, cond:s=>s.flags.retraite,
  titre:"Retraite",
  texte:"Le premier hiver sans travail. Les journées sont longues d'une façon dont personne ne t'avait parlé.",
  choix:[
    { t:"Te fabriquer un emploi du temps", eff:{bonheur:10, intel:3, physique:2},
      txt:"Piscine le mardi, marché le samedi, et un cahier où tu notes ce que tu fais. Ça tient." },
    { t:"Ne rien décider", eff:{bonheur:-10, sante:-4},
      txt:"La télé s'allume de plus en plus tôt. Les mois passent sans que rien les distingue." },
    { t:"Reprendre une activité payée", cond:s=>s.stats.sante>45, eff:{argent:5000, bonheur:6, stress:6},
      txt:"Quelques heures par semaine, moins pour l'argent que pour avoir une raison de sortir." }
  ]
},
{
  id:"re-corps", min:65, max:79, w:16, once:false,
  titre:"Santé",
  texte:"Le genou, la cataracte, ou l'épaule. Une opération de confort, comme dit le médecin, qui n'a jamais eu mal à l'épaule.",
  choix:[
    { t:"Se faire opérer", eff:{argent:-900, sante:6, bonheur:4},
      txt:"Trois semaines de rééducation et l'impression de récupérer dix ans." },
    { t:"Repousser", eff:{sante:-3, bonheur:-3},
      txt:"Tu apprends à faire les choses autrement, plus lentement, en évitant certains gestes." }
  ]
},
{
  id:"re-assoc", min:63, max:79, w:14,
  titre:"Retraite",
  texte:"L'association du quartier cherche quelqu'un pour tenir la permanence du jeudi. Personne ne se propose depuis six mois.",
  choix:[
    { t:"Prendre le jeudi", eff:{bonheur:12, charisme:6, stress:4},
      txt:"Tu y vas deux ans, puis on te confie la trésorerie, puis la présidence, sans jamais l'avoir demandé." },
    { t:"Donner un coup de main de temps en temps", eff:{bonheur:5, charisme:2},
      txt:"Deux samedis par trimestre. Ça suffit à connaître trente personnes par leur prénom." },
    { t:"Refuser", eff:{bonheur:-2},
      txt:"Tu as travaillé quarante ans, tu estimes avoir donné. C'est un argument recevable." }
  ]
},
{
  id:"re-arnaque", min:68, max:79, w:14,
  titre:"Retraite",
  texte:"Un conseiller de ta banque t'appelle un mardi matin. Il connaît ton nom, ton agence, et il est très rassurant.",
  choix:[
    { t:"Suivre ses instructions", eff:{argent:-6000, bonheur:-16, stress:14},
      txt:"La vraie banque rappelle le lendemain. L'argent est parti dans un pays dont tu n'as jamais entendu parler." },
    { t:"Raccrocher et rappeler ton agence toi-même", eff:{bonheur:6, intel:2},
      txt:"Ta conseillère confirme que personne ne t'a appelé. Tu passes l'après-midi à prévenir tes voisins." },
    { t:"Demander à un de tes enfants", cond:s=>s.enfants.length>0, eff:{bonheur:4, enfantAff:3},
      txt:"Ton fils te dit de ne jamais répondre à ça. Il te le redit trois fois, un peu trop fort." }
  ]
},
{
  id:"re-voyage", min:62, max:78, w:12, once:false,
  titre:"Retraite",
  texte:"Le voyage repoussé pendant quarante ans, celui dont vous parliez en début de carrière. Les brochures sont sur la table depuis mars.",
  choix:[
    { t:"Partir", req:{argent:4000}, eff:{argent:-4000, bonheur:18, sante:-2},
      txt:"Trois semaines. Tu en parles pendant deux ans et tu regardes les photos beaucoup plus souvent que prévu." },
    { t:"Partir moins loin", eff:{argent:-900, bonheur:8},
      txt:"Une semaine à trois cents kilomètres, dans une location correcte. C'était bien, vraiment." },
    { t:"Encore repousser", eff:{bonheur:-6},
      txt:"L'an prochain, quand le chauffage sera changé. L'an prochain, quand le genou ira mieux." }
  ]
},
{
  id:"re-jardin", min:63, max:79, w:12, once:false,
  titre:"Retraite",
  texte:"Un bout de terrain, un établi, ou une machine à coudre remise en route. Quelque chose à faire de ses mains.",
  choix:[
    { t:"T'y mettre sérieusement", eff:{bonheur:8, physique:3, argent:-200},
      txt:"Tu donnes des tomates à tout l'immeuble en août, que les gens en veuillent ou non." },
    { t:"Laisser tomber au bout d'un mois", eff:{bonheur:-3, argent:-150},
      txt:"Le matériel prend la poussière dans le garage, à côté du reste." }
  ]
},
{
  id:"re-medecin", min:65, max:79, w:14, once:false,
  titre:"Santé",
  texte:"Un courrier de dépistage, gratuit, à faire dans les trois mois. Il est sur le buffet depuis six semaines.",
  choix:[
    { t:"Le faire", eff:{sante:5, bonheur:2}, res:[
      {p:8, txt:"Rien à signaler. Tu ranges la lettre et tu n'y penses plus.", eff:{bonheur:4}},
      {p:2, txt:"Quelque chose de pris très tôt. Le traitement est lourd, le pronostic est bon.", eff:{sante:-3, argent:-1200, bonheur:-8}}
    ]},
    { t:"Le laisser sur le buffet", eff:{sante:-3, bonheur:-2},
      txt:"Tu te dis que tu le feras. Tu te le dis encore l'année suivante." }
  ]
},
{
  id:"re-enfantloin", min:62, max:79, w:14, cond:s=>s.enfants.length>0,
  titre:"Famille",
  texte:"Un de tes enfants annonce qu'il part travailler à l'autre bout du pays. Ça se décide en trois semaines.",
  choix:[
    { t:"L'encourager", eff:{enfantAff:6, bonheur:-6},
      txt:"Tu l'aides à charger le camion et tu attends d'être rentré{e} pour t'asseoir dans la cuisine." },
    { t:"Dire ce que tu penses vraiment", eff:{enfantAff:-6, bonheur:-4},
      txt:"Il part quand même. Vous mettez deux ans à en reparler normalement." },
    { t:"Proposer d'aider financièrement", req:{argent:5000}, eff:{argent:-5000, enfantAff:10, bonheur:4},
      txt:"La caution et le premier mois. Il te rembourse en trois fois, ce que tu n'avais pas demandé." }
  ]
},
{
  id:"re-heritage", min:62, max:76, w:14, cond:s=>!s.flags.parentsPartis,
  titre:"Famille",
  texte:"Ton dernier parent meurt en novembre. Il reste une maison, des papiers dans une boîte à chaussures, et une succession à régler entre vous.",
  choix:[
    { t:"Prendre les choses en main", eff:{flag:{parentsPartis:true}, argent:38000, bonheur:-12, stress:16},
      txt:"Six mois de notaire, de vide-maison et de discussions qui remontent à l'enfance. Tout le monde signe." },
    { t:"Laisser ta fratrie s'en occuper", eff:{flag:{parentsPartis:true}, argent:22000, bonheur:-10},
      txt:"Tu signes ce qu'on te présente. Ta part est plus petite et tu n'as jamais demandé pourquoi." },
    { t:"Refuser de vendre la maison", eff:{flag:{parentsPartis:true}, argent:-3000, bonheur:4, stress:10},
      txt:"Vous la gardez en indivision. Les charges tombent tous les ans et personne n'y va jamais." }
  ]
},
{
  id:"re-permis", min:74, max:79, w:14,
  titre:"Retraite",
  texte:"Deux accrochages en un an sur le parking du supermarché. Tes enfants abordent le sujet du permis avec beaucoup de précautions.",
  choix:[
    { t:"Rendre les clés", eff:{argent:4000, bonheur:-14, charisme:2},
      txt:"Tu vends la voiture. Le monde se réduit à ce qui est accessible à pied et au bus de quatorze heures." },
    { t:"Passer un contrôle médical", eff:{argent:-150}, res:[
      {p:6, txt:"Apte, avec des lunettes neuves et l'interdiction de conduire la nuit.", eff:{bonheur:8, sante:2}},
      {p:4, txt:"Inapte. Ce n'est pas ta famille qui décide, c'est un médecin, et ça change tout.", eff:{argent:4000, bonheur:-10}}
    ]},
    { t:"Continuer comme si de rien n'était", eff:{bonheur:4}, res:[
      {p:6, txt:"Deux ans de plus sans incident, sur des trajets que tu connais par coeur.", eff:{bonheur:4}},
      {p:4, txt:"Un troisième accrochage, avec quelqu'un dans l'autre voiture cette fois.", eff:{argent:-3500, sante:-8, bonheur:-18}}
    ]}
  ]
},
{
  id:"re-aidant", min:64, max:79, w:16, cond:s=>s.relations.some(r=>r.type==="couple"),
  titre:"Famille",
  texte:"La personne avec qui tu vis ne peut plus faire seule ce qu'elle faisait l'an dernier. Ça s'installe sans qu'on décide rien.",
  choix:[
    { t:"T'en occuper toi-même", eff:{sante:-6, stress:24, bonheur:-6, relBoost:10},
      txt:"Lever, toilette, repas, médicaments. Tu ne sors plus qu'à la pharmacie et tu ne t'en plains à personne." },
    { t:"Faire venir une aide à domicile", eff:{argent:-9000, stress:-8, bonheur:4, relBoost:4},
      txt:"Deux heures le matin, deux heures le soir. Ça coûte le prix d'un salaire et ça sauve les deux." },
    { t:"Demander de l'aide à la famille", cond:s=>s.enfants.length>0, eff:{enfantAff:-4, stress:-12, bonheur:2},
      txt:"Un week-end sur trois, en alternance, avec un tableau sur le frigo. Ça tient huit mois." }
  ]
},
{
  id:"re-numerique", min:66, max:79, w:12, once:false,
  titre:"Retraite",
  texte:"La banque ferme l'agence, les impôts passent en ligne, et le médecin ne prend plus que par application.",
  choix:[
    { t:"Apprendre", eff:{intel:5, bonheur:6, stress:8},
      txt:"Un atelier à la médiathèque, un carnet avec les mots de passe écrits dedans, et beaucoup de patience." },
    { t:"Demander à quelqu'un à chaque fois", eff:{bonheur:-6, charisme:-2},
      txt:"Tu deviens dépendant{e} d'un voisin pour des choses que tu faisais seul{e} depuis cinquante ans." },
    { t:"Renoncer à certaines démarches", eff:{argent:-800, bonheur:-8},
      txt:"Des aides auxquelles tu as droit et que tu ne demandes pas, parce que le formulaire est en ligne." }
  ]
},

{
  id:"ga-ehpad", min:82, max:110, w:22, cond:s=>!s.flags.ehpad,
  titre:"Grand âge",
  texte:"L'établissement coûte deux mille six cents euros par mois. Ta pension en couvre la moitié. La question n'est plus d'y aller, elle est de savoir qui paye.",
  choix:[
    { t:"Vendre ce que tu possèdes", cond:s=>s.biens.length>0, eff:{flag:{ehpad:true}, vendImmo:true, argent:60000, bonheur:-14},
      txt:"La maison part en quatre mois. L'argent tient six ans, ce qui est plus que nécessaire." },
    { t:"Demander l'aide sociale", eff:{flag:{ehpad:true}, argent:-4000, bonheur:-8},
      txt:"Un dossier de vingt pages. Le département récupérera sur la succession, on te le fait signer." },
    { t:"Laisser tes enfants participer", cond:s=>s.enfants.length>0, eff:{flag:{ehpad:true}, enfantAff:-6, argent:-2000, bonheur:-10},
      txt:"Trois cents euros par mois et par enfant. Personne ne dit non, et le sujet empoisonne les repas." }
  ]
},
{
  id:"ga-testament", min:80, max:110, w:20, cond:s=>(s.enfants.length>0||s.biens.length>0)&&!s.flags.testament,
  titre:"Grand âge",
  texte:"Le notaire propose un rendez-vous pour mettre les choses au clair de ton vivant, plutôt que de les laisser se régler après.",
  choix:[
    { t:"Partager à parts égales", eff:{flag:{testament:true}, enfantAff:4, bonheur:8, argent:-400},
      txt:"C'est le plus simple et ce n'est pas toujours le plus juste. Tu choisis la paix." },
    { t:"Avantager celui qui s'est occupé de toi", eff:{flag:{testament:true}, enfantAff:-4, bonheur:4, argent:-400},
      txt:"Tu as tes raisons, elles sont bonnes, et elles feront trois ans de brouille après ta mort." },
    { t:"Ne rien écrire", eff:{bonheur:-4},
      txt:"Ils se débrouilleront. C'est ce que ton père avait dit aussi." }
  ]
},
{
  id:"ga-souvenir", min:80, max:110, w:14, once:false,
  titre:"Grand âge",
  texte:"Une odeur de cire dans un couloir, et te voilà à sept ans, dans une maison démolie depuis quarante ans.",
  choix:[
    { t:"Le raconter à quelqu'un", eff:{bonheur:8, charisme:2},
      txt:"On t'écoute poliment. Toi, tu y es vraiment retourné{e} pendant deux minutes." },
    { t:"Le garder", eff:{bonheur:4},
      txt:"Tu restes assis{e} un moment sans rien dire. Personne ne s'en aperçoit." }
  ]
},
{
  id:"ga-chute", min:80, max:110, w:16, once:false,
  titre:"Grand âge",
  texte:"Le tapis du couloir, un pied qui accroche, et le sol qui arrive beaucoup plus vite qu'avant.",
  choix:[
    { t:"Appeler tout de suite", eff:{sante:-3, argent:-300, bonheur:-4},
      txt:"Les pompiers, la radio, un poignet plâtré. Tu rentres le soir même." },
    { t:"Attendre d'y arriver seul{e}", eff:{sante:-7, bonheur:-8},
      txt:"Quarante minutes par terre à essayer, et tu ne le racontes à personne." }
  ]
},
{
  id:"ga-visite", min:80, max:110, w:16, once:false, cond:s=>s.enfants.length>0,
  titre:"Grand âge",
  texte:"On t'a dit dimanche. Tu as sorti les tasses le matin et tu es installé{e} dans le fauteuil qui voit la porte.",
  choix:[
    { t:"Ils viennent", eff:{bonheur:12, enfantAff:2},
      txt:"Deux heures, du gâteau, des nouvelles de gens dont tu ne te souviens plus. C'est très bien." },
    { t:"Ils annulent la veille", eff:{bonheur:-10},
      txt:"Un empêchement, une autre fois, promis. Tu ranges les tasses." }
  ]
},
{
  id:"ga-lettre", min:82, max:110, w:12,
  titre:"Grand âge",
  texte:"Un nom qui te revient sans arrêt depuis des semaines. Quelqu'un que tu n'as pas revu depuis cinquante ans et à qui tu dois quelque chose.",
  choix:[
    { t:"Écrire", eff:{bonheur:10}, res:[
      {p:5, txt:"La réponse arrive trois semaines plus tard, longue de six pages.", eff:{bonheur:14}},
      {p:5, txt:"C'est sa fille qui répond. Il est mort en 2019 et il parlait de toi.", eff:{bonheur:-6}}
    ]},
    { t:"Ne pas écrire", eff:{bonheur:-4},
      txt:"Tu prépares la lettre dans ta tête pendant des mois, et elle reste là." }
  ]
},
{
  id:"ga-vendre", min:80, max:110, w:12, cond:s=>s.biens.length>0&&!s.flags.ehpad,
  titre:"Grand âge",
  texte:"Il faut vider la maison. Soixante ans d'affaires, et des enfants qui ne veulent presque rien parce qu'ils n'ont pas la place.",
  choix:[
    { t:"Tout vendre en bloc", eff:{vendImmo:true, argent:120000, bonheur:-16},
      txt:"Un acheteur, une signature, et un camion qui emporte le reste à la déchetterie." },
    { t:"Donner ce qui compte, vendre le reste", eff:{vendImmo:true, argent:105000, bonheur:-6, enfantAff:6},
      txt:"Chacun repart avec trois objets et une histoire à raconter dessus. C'est plus long et ça vaut mieux." }
  ]
},
{
  id:"ga-anniversaire", min:88, max:110, w:14,
  titre:"Grand âge",
  texte:"Quatre-vingt-dix ans. Ils veulent tous venir, avec les petits, les gâteaux et un photographe.",
  choix:[
    { t:"Accepter la grande fête", eff:{bonheur:16},
      txt:"Trente-six personnes dans une salle des fêtes. Tu es fatigué{e} à seize heures et tu n'aurais manqué ça pour rien." },
    { t:"Demander quelque chose de petit", eff:{bonheur:10},
      txt:"Six personnes autour d'une table, et le temps de parler à chacun." },
    { t:"Refuser", eff:{bonheur:-6},
      txt:"Tu dis que ce n'est pas la peine. Ils insistent trois fois, puis n'insistent plus." }
  ]
},
{
  id:"ga-necro", min:82, max:110, w:14, once:false,
  titre:"Grand âge",
  texte:"Encore un nom connu dans le carnet du journal local. C'est le troisième cette année.",
  choix:[
    { t:"Aller à l'enterrement", eff:{bonheur:-6, charisme:2},
      txt:"Vous êtes onze dans l'église. Vous vous reconnaissez tous et vous savez pourquoi vous êtes là." },
    { t:"Arrêter de lire cette page", eff:{bonheur:2},
      txt:"Tu sautes directement aux pages sport. Ça ne change rien et ça fait du bien." }
  ]
},
{
  id:"ga-sommeil", min:80, max:110, w:12, once:false,
  titre:"Grand âge",
  texte:"Tu es réveillé{e} à quatre heures tous les matins, et la maison ne fait aucun bruit avant sept.",
  choix:[
    { t:"Te lever et occuper ces heures", eff:{bonheur:6, intel:3},
      txt:"Radio en sourdine, café, mots croisés. Ce sont devenues tes meilleures heures." },
    { t:"Rester au lit à attendre", eff:{bonheur:-6},
      txt:"Trois heures à passer en revue tout ce qui aurait pu se passer autrement." }
  ]
},

{
  id:"tr-voiture", min:25, max:64, w:5, once:false,
  titre:"Ordinaire",
  texte:"La voiture ne démarre pas, un lundi, à sept heures dix.",
  choix:[
    { t:"Faire réparer", eff:{argent:-1300, bonheur:-2},
      txt:"Le garagiste parle d'une pièce dont tu n'avais jamais entendu le nom. Tu paies sans discuter." },
    { t:"Bricoler toi-même", eff:{intel:2}, res:[
      {p:5, txt:"Une vidéo, deux heures et quinze euros de pièce. Elle repart.", eff:{argent:-15, bonheur:6}},
      {p:5, txt:"Tu abîmes autre chose en essayant.", eff:{argent:-1800, bonheur:-6}}
    ]},
    { t:"T'en passer un moment", eff:{argent:-60, physique:2, bonheur:-3},
      txt:"Bus, vélo, covoiturage. Ça marche mieux que prévu et c'est fatigant." }
  ]
},
{
  id:"tr-bilan", min:30, max:64, w:5, once:false,
  titre:"Ordinaire",
  texte:"Le médecin du travail t'envoie faire une prise de sang de routine.",
  choix:[
    { t:"Y aller", eff:{argent:-40}, res:[
      {p:7, txt:"Tout est normal, sauf une carence qu'un comprimé règle.", eff:{sante:4, bonheur:3}},
      {p:3, txt:"Un chiffre trop haut. Régime, contrôle dans six mois, et l'impression d'avoir vieilli d'un coup.", eff:{sante:-3, bonheur:-5}}
    ]},
    { t:"Oublier", eff:{sante:-3},
      txt:"L'ordonnance reste dans la poche d'un manteau jusqu'au printemps suivant." }
  ]
},
{
  id:"tr-routine", min:25, max:62, w:5, once:false, cond:s=>s.job,
  titre:"Travail",
  texte:"Une journée comme les autres, sauf qu'on te demande de former quelqu'un pendant deux semaines.",
  choix:[
    { t:"Le faire correctement", eff:{charisme:3, stress:4, bonheur:3},
      txt:"Il apprend vite et te le dit. Personne d'autre ne le remarque." },
    { t:"Expédier", eff:{stress:-2, charisme:-2},
      txt:"Tu lui donnes les documents et tu retournes à tes dossiers." }
  ]
},
{
  id:"tr-vacances", min:25, max:64, w:5, once:false,
  titre:"Ordinaire",
  texte:"Trois semaines à poser avant décembre, et rien de prévu.",
  choix:[
    { t:"Partir quelque part", req:{argent:1800}, eff:{argent:-1800, bonheur:9, stress:-14},
      txt:"Une semaine ailleurs. Tu rentres avec du sable dans une valise et l'envie d'y retourner." },
    { t:"Rester et faire les travaux", eff:{argent:-700, bonheur:2, physique:2},
      txt:"Le couloir est repeint. Ce n'étaient pas des vacances mais ça ne t'a pas déplu." },
    { t:"Ne rien faire du tout", eff:{bonheur:4, stress:-8},
      txt:"Dix jours à ne pas mettre de réveil. Personne ne comprend, toi si." }
  ]
},
{
  id:"tr-panne", min:25, max:64, w:5, once:false,
  titre:"Ordinaire",
  texte:"La chaudière lâche en janvier, ou la fuite du dessus traverse le plafond de la chambre.",
  choix:[
    { t:"Faire venir quelqu'un tout de suite", eff:{argent:-3200, stress:4},
      txt:"Réparé en deux jours, à un prix de janvier." },
    { t:"Attendre le devis d'un autre", eff:{argent:-2400, bonheur:-4, sante:-2},
      txt:"Trois semaines avec un radiateur d'appoint et un seau dans la chambre." }
  ]
},
{
  id:"tr-invitation", min:25, max:64, w:5, once:false,
  titre:"Ordinaire",
  texte:"Un mariage à quatre cents kilomètres, un samedi de juin. Le cadeau, l'hôtel, le costume.",
  choix:[
    { t:"Y aller", eff:{argent:-700, charisme:4, bonheur:7},
      txt:"Tu revois douze personnes d'un coup et tu danses plus longtemps que prévu." },
    { t:"Envoyer un mot et un cadeau", eff:{argent:-120, bonheur:-2},
      txt:"Personne ne t'en veut vraiment. Tu regardes les photos le lendemain." }
  ]
},
{
  id:"tr-animal", min:25, max:60, w:5, once:false, cond:s=>!s.flags.animal,
  titre:"Ordinaire",
  texte:"Le refuge de la ville organise une journée portes ouvertes. Il y a un chien de sept ans que personne ne prend.",
  choix:[
    { t:"L'adopter", eff:{flag:{animal:true}, argent:-900, bonheur:10, physique:3},
      txt:"Trois sorties par jour, du poil partout, et quelqu'un qui t'attend derrière la porte." },
    { t:"Rentrer sans rien", eff:{bonheur:-3},
      txt:"Tu y penses pendant deux semaines, puis un peu moins." }
  ]
},
{
  id:"tr-nuit", min:28, max:64, w:5, once:false,
  titre:"Ordinaire",
  texte:"Trois heures du matin, les yeux ouverts, et la liste de tout ce qui n'est pas réglé qui défile dans l'ordre.",
  choix:[
    { t:"Te lever et en régler un", eff:{stress:-8, sante:-2, intel:2},
      txt:"Un mail écrit à trois heures et relu au matin. Il était étonnamment bien tourné." },
    { t:"Attendre que ça passe", eff:{stress:4, sante:-2, bonheur:-3},
      txt:"Tu te rendors vers cinq heures et la journée se paye en café." },
    { t:"En parler à quelqu'un le lendemain", eff:{stress:-10, bonheur:4, charisme:2},
      txt:"Dit à voix haute, ça pèse la moitié de ce que ça pesait à trois heures du matin." }
  ]
}

];

EVENTS.push.apply(EVENTS, EVENTS_AGES);
