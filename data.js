const DATA = {};

// noms
DATA.prenomsF = ["Lina","Camille","Sarah","Manon","Inès","Chloé","Fatou","Léa","Jade","Nour",
  "Amandine","Yasmine","Clara","Maëlys","Zoé","Louise","Assia","Romane","Elsa","Awa",
  "Margaux","Solène","Nina","Alice","Ophélie","Kenza","Juliette","Anaïs","Maya","Théa"];
DATA.prenomsM = ["Enzo","Lucas","Mehdi","Théo","Gabriel","Malik","Hugo","Noah","Ibrahim","Raphaël",
  "Ilyes","Antoine","Jules","Sacha","Youssef","Nathan","Kylian","Adam","Baptiste","Amine",
  "Léo","Maxime","Samuel","Ryan","Tom","Elias","Victor","Rayan","Arthur","Kevin"];
DATA.noms = ["Moreau","Benali","Lefèvre","Diallo","Girard","Nguyen","Marchand","Traoré","Perrin","Da Silva",
  "Roussel","Bouchard","Chevalier","Sow","Renard","Fontaine","Leroy","Brunet","Mercier","Camara",
  "Dubois","Barbier","Vasseur","Klein","Payet","Colin","Guerin","Berger","Lambert","Faure"];

// origines
// tier : 0 tres pauvre, 1 modeste, 2 classe moyenne, 3 aise, 4 fortune
DATA.origines = [
  { ville:"Roubaix",     pays:"France",     tier:0, w:6, note:"Une barre d'immeuble qui sent le béton mouillé." },
  { ville:"Saint-Denis", pays:"France",     tier:0, w:6, note:"Quatrième étage, ascenseur en panne depuis six ans." },
  { ville:"Marseille",   pays:"France",     tier:1, w:7, note:"Les quartiers nord, le vent et le bruit." },
  { ville:"Valenciennes",pays:"France",     tier:1, w:5, note:"Une ville qui a connu mieux, et qui le rappelle souvent." },
  { ville:"Amiens",      pays:"France",     tier:1, w:5, note:"Pavillon en meulière, jardin de douze mètres carrés." },
  { ville:"Nantes",      pays:"France",     tier:2, w:7, note:"Classe moyenne tranquille, vacances en camping." },
  { ville:"Toulouse",    pays:"France",     tier:2, w:7, note:"Briques roses et un père qui bosse chez le sous-traitant d'en face." },
  { ville:"Lyon",        pays:"France",     tier:2, w:7, note:"Un immeuble haussmannien mal chauffé mais bien placé." },
  { ville:"Rennes",      pays:"France",     tier:2, w:5, note:"Pluie, école publique correcte, dimanches longs." },
  { ville:"Bordeaux",    pays:"France",     tier:3, w:5, note:"Maison de ville, deux voitures, une mère notaire." },
  { ville:"Annecy",      pays:"France",     tier:3, w:4, note:"Le lac, le ski, et une pression scolaire discrète." },
  { ville:"Neuilly",     pays:"France",     tier:4, w:2, note:"Tu ne sauras pas avant longtemps que ce n'est pas normal." },
  { ville:"Casablanca",  pays:"Maroc",      tier:1, w:4, note:"Une grand-mère qui décide de tout." },
  { ville:"Dakar",       pays:"Sénégal",    tier:1, w:4, note:"Une cour partagée, quatorze cousins, zéro intimité." },
  { ville:"Bucarest",    pays:"Roumanie",   tier:1, w:3, note:"Un appartement communiste repeint trois fois." },
  { ville:"Naples",      pays:"Italie",     tier:1, w:3, note:"Du bruit du matin au soir, et de la nourriture partout." },
  { ville:"Lisbonne",    pays:"Portugal",   tier:2, w:3, note:"Des grands-parents qui parlent de la France comme d'un pays riche." },
  { ville:"Montréal",    pays:"Canada",     tier:3, w:3, note:"Sept mois d'hiver, un système scolaire qui te laisse respirer." },
  { ville:"Genève",      pays:"Suisse",     tier:4, w:2, note:"Tout est propre, tout est cher, personne ne parle fort." },
  { ville:"Kinshasa",    pays:"RDC",        tier:0, w:3, note:"L'électricité va et vient, la débrouille est un métier." }
];

// familles
DATA.famillesTypes = [
  { id:"unie",     w:32, label:"Famille unie",        note:"Ils ne sont pas riches mais ils sont là.", bonheur:12, mods:{} },
  { id:"separee",  w:24, label:"Parents séparés",     note:"Un week-end sur deux et beaucoup de silences.", bonheur:-8, mods:{} },
  { id:"stricte",  w:14, label:"Éducation stricte",   note:"Les notes comptent plus que le reste.", bonheur:-6, mods:{intel:8} },
  { id:"absente",  w:12, label:"Parents absents",     note:"Tu apprends très tôt à te débrouiller.", bonheur:-14, mods:{charisme:6} },
  { id:"mono",     w:12, label:"Famille monoparentale", note:"Une seule personne pour tout tenir.", bonheur:-4, mods:{} },
  { id:"nombreuse",w:10, label:"Fratrie nombreuse",   note:"On mange bien mais on ne choisit rien.", bonheur:4, mods:{charisme:5} },
  { id:"accueil",  w:4,  label:"Placé{e} en famille d'accueil", note:"Tu changeras d'adresse plusieurs fois.", bonheur:-20, mods:{} }
];

// traits
DATA.traits = [
  { id:"curieux",   label:"Curieux",       bon:true,  desc:"Tu retiens plus vite que les autres.",       mods:{intel:8} },
  { id:"charmeur",  label:"Charmeur",      bon:true,  desc:"Les gens te trouvent agréable sans savoir pourquoi.", mods:{charisme:10} },
  { id:"costaud",   label:"Costaud",       bon:true,  desc:"Un corps qui encaisse.",                     mods:{physique:10,sante:5} },
  { id:"beau",      label:"Joli visage",   bon:true,  desc:"On te laisse passer devant, souvent.",       mods:{apparence:14} },
  { id:"resilient", label:"Résilient",     bon:true,  desc:"Tu remontes toujours la pente.",             mods:{bonheur:8} },
  { id:"chanceux",  label:"Né sous une bonne étoile", bon:true, desc:"Le hasard te sourit un peu plus souvent.", mods:{} },
  { id:"discipline",label:"Discipliné",    bon:true,  desc:"Tu finis ce que tu commences.",              mods:{intel:5,physique:5} },
  { id:"anxieux",   label:"Anxieux",       bon:false, desc:"Ton cerveau tourne la nuit.",               mods:{bonheur:-10} },
  { id:"fragile",   label:"Santé fragile", bon:false, desc:"Tu attrapes tout ce qui passe.",            mods:{sante:-14} },
  { id:"impulsif",  label:"Impulsif",      bon:false, desc:"Tu décides avant de réfléchir.",            mods:{intel:-5} },
  { id:"timide",    label:"Timide",        bon:false, desc:"Tu laisses passer les occasions.",          mods:{charisme:-10} },
  { id:"reveur",    label:"Rêveur",        bon:false, desc:"L'école et toi, ça fait deux.",             mods:{intel:-8,bonheur:6} },
  { id:"colerique", label:"Colérique",     bon:false, desc:"Ça part vite et ça coûte cher.",            mods:{charisme:-6} }
];

// etudes
// niveau : 0 rien, 1 CAP, 2 bac, 3 bac+2, 4 licence, 5 master, 6 doctorat
DATA.niveauxLabel = ["sans diplôme","CAP","baccalauréat","BTS / DUT","licence","master","doctorat"];

DATA.filieres = [
  { id:"cap",      label:"CAP",                 duree:2, niveau:1, cout:0,     reqIntel:0,  desc:"Deux ans, un métier au bout, et la paix." },
  { id:"bac-pro",  label:"Bac professionnel",   duree:3, niveau:2, cout:0,     reqIntel:25, desc:"Du concret, des stages, un diplôme utile." },
  { id:"bac-gen",  label:"Bac général",         duree:3, niveau:2, cout:0,     reqIntel:40, desc:"La voie longue. Ça ouvre des portes plus tard." },
  { id:"bts",      label:"BTS",                 duree:2, niveau:3, cout:0,     reqIntel:35, reqNiveau:2, desc:"Deux ans, très demandé sur le marché." },
  { id:"licence",  label:"Licence à la fac",    duree:3, niveau:4, cout:400,   reqIntel:45, reqNiveau:2, desc:"Peu cher, beaucoup d'autonomie, gros taux d'abandon." },
  { id:"prepa",    label:"Classe préparatoire", duree:2, niveau:3, cout:600,   reqIntel:70, reqNiveau:2, desc:"Deux ans d'enfer pour viser une grande école.", stress:22 },
  { id:"ecole-co", label:"École de commerce",   duree:3, niveau:5, cout:11000, reqIntel:55, reqNiveau:2, desc:"Cher. Le réseau vaut plus que les cours." },
  { id:"ecole-ing",label:"École d'ingénieurs",  duree:3, niveau:5, cout:2500,  reqIntel:68, reqNiveau:3, desc:"Exigeant, mais l'emploi est quasi garanti." },
  { id:"master",   label:"Master",              duree:2, niveau:5, cout:500,   reqIntel:55, reqNiveau:4, desc:"La suite logique de la licence." },
  { id:"medecine", label:"Médecine",            duree:9, niveau:6, cout:3000,  reqIntel:78, reqNiveau:2, desc:"Neuf ans. Tu ressortiras différent.", stress:28 },
  { id:"droit",    label:"Droit",               duree:5, niveau:5, cout:900,   reqIntel:62, reqNiveau:2, desc:"Beaucoup de par cœur, un métier au bout." },
  { id:"doctorat", label:"Doctorat",            duree:4, niveau:6, cout:0,     reqIntel:75, reqNiveau:5, desc:"Trois ans payés une misère pour un titre." }
];

// metiers
// base = salaire net annuel de depart en euros
DATA.metiers = [
  // sans diplome
  { id:"manut",   titre:"Manutentionnaire",  fam:"ouvrier", niveau:0, base:18500, req:{physique:35}, stress:12, prestige:1, echelons:["","Chef d'équipe","Responsable de quai"] },
  { id:"caisse",  titre:"Caissier",          fam:"service", niveau:0, base:17800, req:{}, stress:10, prestige:1, echelons:["","Hôte principal","Chef de rayon"] },
  { id:"livreur", titre:"Livreur",           fam:"service", niveau:0, base:17000, req:{physique:25}, stress:14, prestige:1, echelons:["","Livreur confirmé","Chef d'exploitation"] },
  { id:"serveur", titre:"Serveur",           fam:"service", niveau:0, base:18000, req:{charisme:30}, stress:14, prestige:1, echelons:["","Chef de rang","Maître d'hôtel"] },
  { id:"agentnet",titre:"Agent d'entretien", fam:"service", niveau:0, base:17200, req:{}, stress:9,  prestige:1, echelons:["","Chef d'équipe","Responsable de site"] },
  { id:"secu",    titre:"Agent de sécurité", fam:"securite",niveau:0, base:19000, req:{physique:45}, stress:13, prestige:1, echelons:["","Chef de poste","Responsable sûreté"] },

  // CAP / bac
  { id:"cuisto",  titre:"Cuisinier",         fam:"service", niveau:1, base:21000, req:{}, stress:20, prestige:2, echelons:["","Second de cuisine","Chef de cuisine","Chef étoilé"] },
  { id:"coiffeur",titre:"Coiffeur",          fam:"service", niveau:1, base:19500, req:{charisme:35}, stress:11, prestige:2, echelons:["","Coiffeur confirmé","Gérant de salon"] },
  { id:"macon",   titre:"Maçon",             fam:"ouvrier", niveau:1, base:21500, req:{physique:50}, stress:16, prestige:2, echelons:["","Chef d'équipe","Artisan à son compte"] },
  { id:"elec",    titre:"Électricien",       fam:"ouvrier", niveau:1, base:23000, req:{physique:35,intel:30}, stress:14, prestige:2, echelons:["","Électricien confirmé","Artisan à son compte"] },
  { id:"mecano",  titre:"Mécanicien",        fam:"ouvrier", niveau:1, base:22000, req:{physique:35,intel:30}, stress:13, prestige:2, echelons:["","Mécanicien confirmé","Chef d'atelier"] },
  { id:"vendeur", titre:"Vendeur",           fam:"service", niveau:2, base:20500, req:{charisme:40}, stress:12, prestige:2, echelons:["","Vendeur confirmé","Responsable de magasin"] },
  { id:"aidesoin",titre:"Aide-soignant",     fam:"sante",   niveau:2, base:21500, req:{sante:40}, stress:24, prestige:3, echelons:["","Aide-soignant confirmé","Référent de service"] },
  { id:"militaire",titre:"Militaire du rang",fam:"securite",niveau:2, base:22000, req:{physique:60}, stress:26, prestige:3, echelons:["","Caporal","Sergent","Adjudant"] },
  { id:"pompier", titre:"Sapeur-pompier",    fam:"securite",niveau:2, base:23000, req:{physique:65,sante:55}, stress:28, prestige:4, echelons:["","Caporal","Lieutenant","Capitaine"] },
  { id:"policier",titre:"Policier",          fam:"securite",niveau:2, base:24000, req:{physique:50,intel:40}, stress:27, prestige:3, echelons:["","Brigadier","Lieutenant","Commissaire"] },

  // bac+2 / +3
  { id:"compta",  titre:"Comptable",         fam:"bureau",  niveau:3, base:26000, req:{intel:50}, stress:15, prestige:3, echelons:["","Comptable confirmé","Chef comptable","Directeur financier"] },
  { id:"infirm",  titre:"Infirmier",         fam:"sante",   niveau:3, base:27000, req:{intel:50,sante:45}, stress:30, prestige:4, echelons:["","Infirmier confirmé","Cadre de santé"] },
  { id:"dev",     titre:"Développeur",       fam:"tech",    niveau:3, base:32000, req:{intel:58}, stress:17, prestige:4, echelons:["","Développeur confirmé","Lead développeur","Directeur technique"] },
  { id:"commerc", titre:"Commercial",        fam:"business",niveau:3, base:27000, req:{charisme:55}, stress:22, prestige:3, echelons:["","Commercial confirmé","Responsable des ventes","Directeur commercial"] },
  { id:"assist",  titre:"Assistant de direction", fam:"bureau", niveau:3, base:24000, req:{charisme:45,intel:40}, stress:16, prestige:2, echelons:["","Assistant confirmé","Office manager"] },
  { id:"kine",    titre:"Kinésithérapeute",  fam:"sante",   niveau:4, base:31000, req:{intel:60,physique:45}, stress:18, prestige:4, echelons:["","Kiné confirmé","Cabinet à son compte"] },
  { id:"prof",    titre:"Professeur",        fam:"education",niveau:5,base:26500, req:{intel:60,charisme:45}, stress:25, prestige:4, echelons:["","Professeur confirmé","Professeur agrégé","Proviseur"] },
  { id:"journal", titre:"Journaliste",       fam:"art",     niveau:4, base:24500, req:{intel:60,charisme:50}, stress:22, prestige:4, echelons:["","Journaliste confirmé","Chef de rubrique","Rédacteur en chef"] },
  { id:"graph",   titre:"Graphiste",         fam:"art",     niveau:3, base:24000, req:{intel:45}, stress:15, prestige:3, echelons:["","Graphiste confirmé","Directeur artistique"] },

  // bac+5 et plus
  { id:"ingen",   titre:"Ingénieur",         fam:"tech",    niveau:5, base:38000, req:{intel:68}, stress:20, prestige:5, echelons:["","Ingénieur confirmé","Chef de projet","Directeur d'ingénierie"] },
  { id:"datasci", titre:"Data scientist",    fam:"tech",    niveau:5, base:41000, req:{intel:72}, stress:19, prestige:5, echelons:["","Data scientist confirmé","Lead data","Chief data officer"] },
  { id:"conseil", titre:"Consultant",        fam:"business",niveau:5, base:40000, req:{intel:65,charisme:60}, stress:30, prestige:5, echelons:["","Consultant confirmé","Manager","Associé"] },
  { id:"avocat",  titre:"Avocat",            fam:"droit",   niveau:5, base:36000, req:{intel:70,charisme:60}, stress:31, prestige:6, echelons:["","Avocat confirmé","Associé","Ténor du barreau"] },
  { id:"notaire", titre:"Notaire",           fam:"droit",   niveau:5, base:45000, req:{intel:72}, stress:20, prestige:6, echelons:["","Notaire associé","Étude à son nom"] },
  { id:"archi",   titre:"Architecte",        fam:"art",     niveau:5, base:33000, req:{intel:66}, stress:22, prestige:5, echelons:["","Architecte confirmé","Agence à son nom"] },
  { id:"pharma",  titre:"Pharmacien",        fam:"sante",   niveau:6, base:44000, req:{intel:72}, stress:17, prestige:5, echelons:["","Pharmacien titulaire","Propriétaire d'officine"] },
  { id:"medecin", titre:"Médecin généraliste",fam:"sante",  niveau:6, base:58000, req:{intel:78}, stress:30, prestige:7, echelons:["","Médecin installé","Chef de service"] },
  { id:"chirurg", titre:"Chirurgien",        fam:"sante",   niveau:6, base:82000, req:{intel:84,sante:55}, stress:38, prestige:8, echelons:["","Chirurgien titulaire","Chef de bloc","Sommité"] },
  { id:"cherch",  titre:"Chercheur",         fam:"education",niveau:6,base:30000, req:{intel:78}, stress:20, prestige:6, echelons:["","Chargé de recherche","Directeur de recherche"] },

  // voies particulieres, debloquees par evenement
  { id:"footpro", titre:"Footballeur professionnel", fam:"sport", niveau:0, base:90000, req:{physique:80}, flag:"centreFormation", clubs:"foot", stress:26, prestige:8, echelons:["","Titulaire","Cadre du vestiaire","International"] },
  { id:"musicien",titre:"Musicien professionnel",    fam:"art",   niveau:0, base:21000, req:{charisme:60}, flag:"groupe", stress:20, prestige:5, echelons:["","Musicien de session","Artiste signé","Tête d'affiche"] },
  { id:"creator", titre:"Créateur de contenu",       fam:"art",   niveau:0, base:14000, req:{charisme:55}, flag:"chaine", stress:22, prestige:4, echelons:["","Créateur suivi","Créateur installé","Star du web"] },
  { id:"entrepr", titre:"Entrepreneur",              fam:"business",niveau:0,base:16000, req:{charisme:50}, flag:"entreprise", stress:34, prestige:6, echelons:["","Dirigeant","Patron reconnu","Magnat"] },
  { id:"dealer",  titre:"Trafiquant",                fam:"crime", niveau:0, base:34000, req:{}, flag:"reseau", stress:40, prestige:0, echelons:["","Semi-grossiste","Grossiste","Intouchable"] },
  { id:"elu",     titre:"Élu local",                 fam:"business",niveau:0,base:32000, req:{charisme:58}, flag:"mandat", stress:38, prestige:6, echelons:["","Maire","Député","Ministre"] },
  { id:"tennispro",titre:"Joueur de tennis",         fam:"sport", niveau:0, base:45000, req:{physique:76}, flag:"tennisPro", stress:32, prestige:7, echelons:["","Top 200","Top 100","Top 20"] },
  { id:"cyclopro", titre:"Coureur cycliste",         fam:"sport", niveau:0, base:40000, req:{physique:80}, flag:"cycloPro", clubs:"cyclo", stress:30, prestige:6, echelons:["","Équipier","Leader","Vainqueur d'étape"] },
  { id:"boxpro",   titre:"Boxeur professionnel",     fam:"sport", niveau:0, base:12000, req:{physique:74}, flag:"boxePro", stress:34, prestige:5, echelons:["","Espoir","Champion national","Champion d'Europe"] },
  { id:"handpro",  titre:"Handballeur professionnel",fam:"sport", niveau:0, base:35000, req:{physique:74}, flag:"handPro", clubs:"hand", stress:26, prestige:5, echelons:["","Titulaire","Cadre du vestiaire","International"] }
];

DATA.clubs = {
  foot:  ["FC Valenciennes", "AS Nancy", "Le Havre AC", "Stade Brestois", "RC Lens", "Amiens SC"],
  hand:  ["Dunkerque HGL", "Chambéry Savoie", "US Créteil", "Limoges Handball", "Cesson Rennes"],
  cyclo: ["Groupama FDJ", "Arkéa Samsic", "Cofidis", "Total Energies", "Team Continental Vendée"]
};

DATA.feminin = {
  // metiers
  "Caissier":"Caissière", "Livreur":"Livreuse", "Serveur":"Serveuse",
  "Cuisinier":"Cuisinière", "Coiffeur":"Coiffeuse", "Maçon":"Maçonne",
  "Électricien":"Électricienne", "Mécanicien":"Mécanicienne", "Vendeur":"Vendeuse",
  "Aide-soignant":"Aide-soignante", "Policier":"Policière", "Infirmier":"Infirmière",
  "Développeur":"Développeuse", "Commercial":"Commerciale",
  "Assistant de direction":"Assistante de direction", "Professeur":"Professeure",
  "Ingénieur":"Ingénieure", "Consultant":"Consultante", "Avocat":"Avocate",
  "Pharmacien":"Pharmacienne", "Chirurgien":"Chirurgienne", "Chercheur":"Chercheuse",
  "Footballeur professionnel":"Footballeuse professionnelle",
  "Musicien professionnel":"Musicienne professionnelle",
  "Créateur de contenu":"Créatrice de contenu",
  "Entrepreneur":"Entrepreneuse", "Trafiquant":"Trafiquante", "Élu local":"Élue locale", "Député":"Députée",
  "Chef d'équipe":"Cheffe d'équipe", "Chef de rayon":"Cheffe de rayon",
  "Chef d'exploitation":"Cheffe d'exploitation", "Chef de rang":"Cheffe de rang",
  "Chef de poste":"Cheffe de poste", "Chef de cuisine":"Cheffe de cuisine",
  "Chef d'atelier":"Cheffe d'atelier", "Chef comptable":"Cheffe comptable",
  "Chef de rubrique":"Cheffe de rubrique", "Chef de projet":"Cheffe de projet",
  "Chef de service":"Cheffe de service", "Chef de bloc":"Cheffe de bloc",
  "Second de cuisine":"Seconde de cuisine",
  "Agent d'entretien":"Agente d'entretien", "Agent de sécurité":"Agente de sécurité",
  "Caporal":"Caporale", "Sergent":"Sergente", "Adjudant":"Adjudante",
  "Lieutenant":"Lieutenante", "Sapeur-pompier":"Sapeuse-pompière",
  "Magnat":"Magnate",
  "Joueur de tennis":"Joueuse de tennis", "Coureur cycliste":"Coureuse cycliste",
  "Boxeur professionnel":"Boxeuse professionnelle",
  "Handballeur professionnel":"Handballeuse professionnelle",
  "Équipier":"Équipière", "Vainqueur d'étape":"Vainqueure d'étape",
  "Champion national":"Championne nationale", "Champion d'Europe":"Championne d'Europe",
  "International":"Internationale",

  // echelons
  "Hôte principal":"Hôtesse principale", "Livreur confirmé":"Livreuse confirmée",
  "Chef étoilé":"Cheffe étoilée", "Coiffeur confirmé":"Coiffeuse confirmée",
  "Gérant de salon":"Gérante de salon", "Artisan à son compte":"Artisane à son compte",
  "Électricien confirmé":"Électricienne confirmée",
  "Mécanicien confirmé":"Mécanicienne confirmée",
  "Vendeur confirmé":"Vendeuse confirmée",
  "Aide-soignant confirmé":"Aide-soignante confirmée",
  "Référent de service":"Référente de service", "Brigadier":"Brigadière",
  "Comptable confirmé":"Comptable confirmée", "Directeur financier":"Directrice financière",
  "Infirmier confirmé":"Infirmière confirmée",
  "Développeur confirmé":"Développeuse confirmée", "Lead développeur":"Lead développeuse",
  "Directeur technique":"Directrice technique",
  "Commercial confirmé":"Commerciale confirmée", "Directeur commercial":"Directrice commerciale",
  "Assistant confirmé":"Assistante confirmée", "Kiné confirmé":"Kiné confirmée",
  "Professeur confirmé":"Professeure confirmée", "Professeur agrégé":"Professeure agrégée",
  "Proviseur":"Proviseure", "Journaliste confirmé":"Journaliste confirmée",
  "Rédacteur en chef":"Rédactrice en chef", "Graphiste confirmé":"Graphiste confirmée",
  "Directeur artistique":"Directrice artistique",
  "Ingénieur confirmé":"Ingénieure confirmée", "Directeur d'ingénierie":"Directrice d'ingénierie",
  "Data scientist confirmé":"Data scientist confirmée",
  "Consultant confirmé":"Consultante confirmée", "Associé":"Associée",
  "Avocat confirmé":"Avocate confirmée", "Notaire associé":"Notaire associée",
  "Architecte confirmé":"Architecte confirmée", "Pharmacien titulaire":"Pharmacienne titulaire",
  "Médecin installé":"Médecin installée", "Chirurgien titulaire":"Chirurgienne titulaire",
  "Chargé de recherche":"Chargée de recherche", "Directeur de recherche":"Directrice de recherche",
  "International":"Internationale", "Musicien de session":"Musicienne de session",
  "Artiste signé":"Artiste signée", "Créateur suivi":"Créatrice suivie",
  "Créateur installé":"Créatrice installée", "Dirigeant":"Dirigeante",
  "Patron reconnu":"Patronne reconnue"
};

// possessions
DATA.biens = [
  { id:"scooter", label:"Scooter d'occasion", prix:900,    entretien:180,  cat:"vehicule", bonheur:4,  desc:"Il démarre une fois sur deux, mais il démarre." },
  { id:"clio",    label:"Citadine d'occasion",prix:4500,   entretien:900,  cat:"vehicule", bonheur:6,  desc:"Deux cent mille kilomètres et un parfum de sapin." },
  { id:"berline", label:"Berline récente",    prix:26000,  entretien:2200, cat:"vehicule", bonheur:12, desc:"L'odeur du neuf pendant trois semaines." },
  { id:"sport",   label:"Voiture de sport",   prix:78000,  entretien:6500, cat:"vehicule", bonheur:20, desc:"Bruyante, inconfortable, et tu la regardes en partant." },
  { id:"studio",  label:"Studio en périphérie",prix:82000, entretien:1400, cat:"immo", bonheur:14, rend:0.02, desc:"Vingt-huit mètres carrés à toi." },
  { id:"t3",      label:"Appartement T3",     prix:190000, entretien:2600, cat:"immo", bonheur:22, rend:0.025,desc:"De la place pour une vie de famille." },
  { id:"maison",  label:"Maison avec jardin", prix:340000, entretien:4200, cat:"immo", bonheur:30, rend:0.025,desc:"Un endroit d'où tu ne veux plus partir." },
  { id:"villa",   label:"Villa",              prix:1200000,entretien:16000,cat:"immo", bonheur:38, rend:0.03, desc:"Le genre de maison qu'on montre aux gens." }
];

// épitaphes
DATA.epitaphes = [
  "Il paraît qu'on ne retient d'une vie que trois ou quatre journées. Voici les tiennes.",
  "Personne n'a rien dit d'intelligent à l'enterrement. C'est souvent comme ça.",
  "On a fermé le dossier. Il pesait moins lourd qu'on ne l'aurait cru.",
  "Le monde a continué exactement comme avant. C'est ce qu'il y a de plus dur à accepter.",
  "Quelqu'un se souviendra de toi encore une soixantaine d'années. Après, plus personne."
];

DATA.epicenes = [
  "Manutentionnaire", "Militaire du rang", "Maître d'hôtel",
  "Responsable de quai", "Responsable de site", "Responsable sûreté",
  "Responsable de magasin", "Responsable des ventes",
  "Capitaine", "Commissaire", "Comptable", "Cadre de santé", "Office manager",
  "Kinésithérapeute", "Journaliste", "Graphiste", "Data scientist", "Lead data",
  "Chief data officer", "Manager", "Ténor du barreau", "Notaire", "Architecte",
  "Médecin généraliste", "Sommité", "Propriétaire d'officine",
  "Cabinet à son compte", "Étude à son nom", "Agence à son nom",
  "Titulaire", "Cadre du vestiaire", "Tête d'affiche", "Star du web",
  "Semi-grossiste", "Grossiste", "Intouchable", "Maire", "Ministre",
  "Top 200", "Top 100", "Top 20", "Leader", "Espoir"
];
