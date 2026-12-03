# Destin

Simulateur de vie en choix textuels. Tu nais quelque part, au hasard, et tu joues
année par année jusqu'à ta mort. Toutes les carrières sont accessibles, pas
seulement une : études, métier, argent, santé, relations, enfants, et les
mauvaises décisions qui vont avec.

C'est un prototype local. Aucune installation, aucune dépendance, aucun serveur.

## Lancer le jeu

Double-clique sur `index.html`. C'est tout.

Le jeu fonctionne en `file://` parce qu'il n'utilise que des scripts classiques,
sans modules ni `fetch`. La partie en cours est sauvegardée automatiquement dans
le navigateur, et le bouton **Reprendre** de l'écran titre la recharge. La
sauvegarde est effacée à la mort du personnage.

## Comment ça se joue

Chaque année tu as **2 ou 3 actions** puis tu passes à l'année suivante avec le
bouton `+1 an`. Entre les deux, un ou deux événements tombent et demandent un
choix. Les choix grisés sont ceux pour lesquels tu n'as pas assez d'argent, de
charisme ou d'intelligence.

Les cinq panneaux du bas :

| Panneau | Ce qu'on y fait |
|---|---|
| Études | S'inscrire dans une filière, réviser, lire |
| Travail | Chercher un emploi, bosser dur, demander une augmentation, démissionner, partir à la retraite |
| Relations | Voir ses proches, chercher quelqu'un, se marier, avoir un enfant |
| Activités | Sport, médecin, psy, formation, voyage, bénévolat, illégal |
| Argent | Acheter et vendre des biens, placer en bourse, jouer au loto |

À la mort, un score sur environ 130 résume la vie : bonheur, patrimoine,
carrière, liens conservés, longévité, diplômes.

## Structure des fichiers

```
index.html    structure des quatre écrans
styles.css    tout le style, sombre, pensé mobile d'abord
data.js       tables de référence : noms, villes, traits, métiers, filières
content.js    les événements écrits à la main, par tranche d'âge
content-arcs.js  les arcs de carrière, la détention et les arcs sur les enfants
content-carrieres.js  armée, médecine, cuisine et politique
content-ages.js  enfance, adolescence, vieillesse, et les répétables du milieu
content-sports.js  tennis, cyclisme, boxe et handball professionnels
oracle.js     le générateur d'événements (procédural, et le branchement IA)
engine.js     l'état de la partie et toutes les règles, sans aucun DOM
ui.js         le rendu et les branchements d'interface
tests/bench.js   le banc d'équilibrage, joue des milliers de vies dans Node
```

La séparation importante est entre `engine.js` et `ui.js` : le moteur ne touche
jamais au DOM, ce qui permet de le faire tourner en dehors du navigateur pour
tester l'équilibrage sur des milliers de vies.

## Ajouter un événement

Cinq fichiers portent du contenu, un sujet chacun :

| Tu écris | Ça va dans |
|---|---|
| un événement de la vie courante, par tranche d'âge | `content.js` |
| un arc de football, musique, création, entreprise, trafic, la détention, les enfants | `content-arcs.js` |
| un arc d'armée, de médecine, de cuisine, de politique | `content-carrieres.js` |
| l'enfance, l'adolescence, la vieillesse, un répétable du milieu de vie | `content-ages.js` |
| un sport professionnel autre que le football | `content-sports.js` |

Un événement ressemble à ça :

```js
{
  id:"ja-permis", min:18, max:23, w:12,
  cond: s => !s.flags.permis,
  titre:"Jeune adulte",
  texte:"Le permis coûte l'équivalent de deux mois de loyer.",
  choix:[
    { t:"Payer et le passer", req:{argent:1400}, eff:{argent:-1400}, res:[
      {p:7, txt:"Obtenu du premier coup.", eff:{flag:{permis:true}, bonheur:10}},
      {p:3, txt:"Recalé{e}. Il faut repayer les heures.", eff:{argent:-500, bonheur:-6}}
    ]},
    { t:"Attendre", eff:{bonheur:-4}, txt:"Tu prends le bus." }
  ]
}
```

- `min` / `max` : bornes d'âge. Rien n'est tiré avant 5 ans, un événement dont
  le `max` est inférieur à 5 ne tombera jamais
- `w` : poids de tirage, 10 par défaut
- `once` : `false` si l'événement peut retomber plusieurs fois dans une vie
- `cond` : condition supplémentaire, revérifiée juste avant l'affichage
- `req:{argent:n}` : grise le choix si le compte est trop bas
- `eff` : effets immédiats, `res` : plusieurs issues tirées au sort

Clés d'effets disponibles : `sante intel charisme physique apparence bonheur`,
`argent`, `stress`, `salaire` (multiplicateur), `flag`, `trait`, `promo`,
`retraite`, `naissance`, `nouveauCouple`, `relBoost`, `relEnd`, `acheteImmo`,
`vendImmo`, `casier`, `job:null`, `jobId` (métier précis), `embauche`, `prison` (années), `prisonReduc`, `enfantAff`, `relEndAmi`.

Un événement marqué `prison:true` ne se déclenche qu'en détention, et ceux qui ne le sont pas n'y apparaissent jamais.

### Accord grammatical

Le personnage peut être une fille ou un garçon. Les textes s'écrivent avec des
marqueurs remplacés à l'affichage : `Recalé{e}`, `très bon{ne}`, `heureu{se}`.
Ces trois-là existent, il n'y en a pas d'autres : toute autre accolade reste
telle quelle à l'écran, et le banc la refuse. Évite les mots dont le féminin
change l'accent ou la racine (fier devient fière, écolier devient écolière) :
dans ces cas-là, écris les deux formes à la main.

Les intitulés de métier passent par `DATA.feminin`, y compris les échelons de
promotion. Un métier ajouté sans son entrée féminine donnera « Élu local » à une
joueuse.

## Le contenu hybride

Deux sources alimentent les événements.

**Écrit à la main** (`content.js`) : environ soixante-dix pour cent des tirages
tant qu'il reste des événements non vus pour l'âge en cours. C'est ce qui donne
le ton et les moments qui comptent.

**Généré** (`oracle.js`) : dix-huit gabarits paramétrés par l'état du joueur, qui
prennent le relais quand le contenu écrit s'épuise. Les montants sont mis à
l'échelle du niveau de vie, donc trois cents euros restent une somme à vingt ans
et deviennent une broutille à cinquante.

### Brancher l'IA

`Oracle.ia` est prêt mais désactivé. Le contrat est le même : le service renvoie
un objet `{titre, texte, choix:[...]}` identique à ce que produit un gabarit.

```js
Oracle.ia.actif = true;
Oracle.ia.endpoint = "http://localhost:8787/evenement";
```

**La clé d'API ne doit jamais se trouver dans ces fichiers.** Le navigateur
l'exposerait à quiconque ouvre les outils de développement. Il faut un petit
relais serveur qui reçoit le contexte de jeu envoyé par `Oracle.ia.contexte()`,
appelle l'API avec la clé côté serveur, et renvoie le JSON.

Tout ce qui arrive de l'extérieur passe par `Oracle.valider()`, qui refuse les
événements malformés et plafonne les effets pour qu'un modèle ne puisse pas
offrir cent points de bonheur ou un million d'euros. En cas d'échec ou de délai
dépassé, le jeu retombe silencieusement sur le générateur procédural.

## Tester l'équilibrage

Le moteur tourne sans navigateur. Le banc joue des milliers de vies au hasard et
vérifie à la fois l'équilibrage et l'intégrité du corpus :

```
node tests/bench.js
```

Huit mille vies, une quinzaine de secondes. Il sort en erreur si un identifiant
est en double, si un événement ne se déclenche jamais, s'il reste un marqueur
d'accord non résolu, si un événement n'a aucun choix jouable, ou si les repères
s'écartent de `tests/baseline.json`.

Deux mille vies suffisent pour vérifier la couverture des événements, et pas
pour la mortalité : quatre vies sur cent s'arrêtent avant 50 ans, donc on compte
quelques dizaines de décès, et l'aléa de ce comptage vaut à lui seul deux points.
C'est pour ça que le défaut est à huit mille.

Les tolérances sont plus larges que la dispersion du banc lui-même, qui est
d'environ un an sur l'âge médian, un demi-point sur les morts avant 50 ans et
trois pour cent sur le patrimoine :

| Repère | Tolérance |
|---|---|
| Âge médian au décès | 2 ans |
| Part de morts avant 50 ans | 1 point |
| Patrimoine final médian | 10 % |

Pour refaire la référence après un changement assumé :

```
node tests/bench.js 8000 --baseline 3
```

Elle est calculée sur trois passes, parce qu'un tirage unique tombe parfois au
bord de sa propre dispersion et déclenche ensuite de fausses régressions.

Le corpus compte 210 événements écrits, dont 38 répétables, et tous se
déclenchent au moins une fois.

Attention : le banc a sa propre façon de jouer, plus négligente qu'un joueur
optimal, sinon tout le monde vivrait jusqu'à quatre-vingt-quinze ans. Ses
chiffres n'ont de sens que comparés à eux-mêmes.

Attention en écrivant du contenu : une action prise pendant l'année N est lue
pendant la résolution de l'année N+1, via `S.faitsPrec`. Lire `S.faits` dans
`anneeSuivante` ne donne rien, il vient d'être remis à zéro.

## Les arcs de carrière

Cinq voies ne s'obtiennent pas en postulant, elles se débloquent par un
événement : footballeur, musicien, créateur de contenu, entrepreneur et
trafiquant. Chacune a ensuite sa propre suite d'événements dans
`content-arcs.js` : le contrat pro puis la blessure puis la fin de carrière, le
label puis la tournée, le sponsor puis le bad buzz, le premier salarié puis la
perte du gros client, la montée en grade puis la descente de police.

Ces métiers sont exercés à ton compte, sans employeur, sauf le football qui
passe par un club. C'est ce que teste `S.job.entreprise`, à laisser tel quel :
plusieurs événements de bureau en dépendent pour ne pas tomber sur un
indépendant.

Quatre autres arcs sont dans `content-carrieres.js` et fonctionnent autrement.
L'armée, la médecine et la cuisine se branchent sur des métiers ordinaires, qui
existaient depuis le début sans avoir la moindre histoire : on décrochait le
poste et il ne se passait plus rien. Leurs événements se déclenchent sur
`s.job.id`, il n'y a rien à débloquer.

La politique, elle, est une voie au sens des cinq précédentes : le métier `elu`
porte `flag:"mandat"` et n'apparaît jamais dans les offres tant qu'une élection
ne l'a pas posé. Elle s'exerce sans employeur, comme l'entrepreneuriat.

## Les sports

Le football n'est plus le seul. `content-sports.js` ajoute le tennis, le
cyclisme, la boxe et le handball, et l'idée est que chacun coûte et rapporte
autre chose :

| Sport | Base | Ce qui filtre l'entrée | Ce qui finit la carrière |
|---|---|---|---|
| Football | 90 000 | la détection à 14 ans | le genou, puis 34 ans |
| Tennis | 45 000 | l'argent des parents pour l'académie | le circuit secondaire, qui coûte plus qu'il ne rapporte |
| Cyclisme | 40 000 | rien, un club suffit | la chute, ou ce qu'on te propose de prendre |
| Handball | 35 000 | la sélection régionale | l'épaule, et la double vie en deuxième division |
| Boxe | 12 000 | rien, une licence à quarante euros | les coups pris, que personne ne rend |

Une seule voie sportive par vie : chaque entrée teste et pose `flags.voieSport`,
et le centre de formation de football ferme les quatre autres.

L'employeur vient de `DATA.clubs`, par sport, via la clé `clubs` du métier. Un
métier sans cette clé mais avec un `flag` s'exerce à son compte : c'est le cas du
tennis et de la boxe. Sans ça un boxeur signerait dans un club de football.

Ces carrières sont rares, c'est voulu : environ 3 % des vies pour le football,
2 % pour le handball, 1,3 % pour le cyclisme, 0,5 % pour le tennis et la boxe,
dont les arcs comptent une étape d'attrition de plus. Six pour cent des vies au
total deviennent sportives professionnelles, ce qui reste beaucoup.

### Le sport de tout le monde

Les carrières ne concernent qu'une vie sur seize. Le reste du fil sportif
concerne les autres, et se lit dans `content-sports.js` sous le préfixe `sp-` :
le club du dimanche à trente ans, le genou à trente-six, l'équipe vétérans, le
samedi matin à encadrer des enfants de neuf ans, le semi-marathon, l'abonnement
en salle utilisé onze fois, et le jour où on raccroche. Environ 13 % des vies
prennent une licence adulte, et 99 % croisent au moins un événement sportif.

Deux drapeaux font tenir l'ensemble :

- `sportEnfance`, posé par l'événement d'enfance `ec-sport`, était relu par
  personne. Il ouvre maintenant `sp-licence`, la compétition à dix ans, qui
  donne le physique qui ouvre les portes du haut niveau.
- `aEtePro` est posé au moment de signer, dans les cinq sports. Les drapeaux de
  fin de carrière ne pouvaient pas servir à reconnaître un ancien professionnel :
  ils sont posés aussi par ceux qui ont renoncé avant. Il déclenche ce que laisse
  une carrière : les radios d'un homme de soixante-quinze ans à quarante-cinq
  ans, l'ancien coéquipier qui a une affaire en or, et le type dans la file
  d'attente qui se souvient d'un match dont tu n'as aucun souvenir.

## La détention

Une condamnation coûte l'emploi et les études en cours, puis chaque année se
joue normalement : deux actions au lieu de trois, un jeu réduit à lire, faire du
sport, se former et demander des parloirs, et des événements marqués
`prison:true` qui ne tombent que là. Les événements du dehors et ceux du dedans
ne se mélangent jamais, et rien n'est généré en cellule.

Les parloirs ralentissent nettement l'érosion des liens : sans eux, un conjoint
finit souvent par ne plus venir.

## Ce qui n'est pas encore fait

- Pas de succès à débloquer ni d'historique des vies précédentes
- Les biens ne se dégradent pas et l'immobilier ne prend pas de valeur
- Le divorce n'a pas de conséquence patrimoniale au-delà d'un forfait
- Les petits-enfants existent dans un seul événement, sans suivi
