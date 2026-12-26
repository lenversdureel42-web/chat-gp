# Chat GP F1 — version 16

Une course de Formule 1 pilotée par le chat de ton live TikTok. Chaque spectateur écrit une **couleur** pour avoir sa F1, **BOOST** pour accélérer, **BOX** pour les pneus. Des robots complètent la grille, **Léo**, un commentateur dessiné, anime la course en voix, en image et en sous-titres, et tout tourne en boucle : grille → feux → course en rounds → duel final → podium → grille suivante.

## Règles du jeu

| Action du spectateur | Effet visible |
|---|---|
| Écrit **BLEU, ROUGE, NOIR, VERT, JAUNE, ORANGE** ou **VIOLET** | Sa F1 apparaît avec son pseudo et prend la place d'un robot. En pleine course, il entre à l'arrière. Pendant le podium, sa couleur compte pour la course suivante. |
| Écrit **BOOST** ou **TURBO** en course | Flamme bleue, traînées à la couleur de la F1, éclair au classement. Pendant les feux ou derrière la voiture de sécurité, le BOOST part tout seul au bon moment. |
| Écrit **BOX** | Passage par les stands, barre de progression des pneus. |
| Écrit **1, 2 ou 3** pendant la grille | Vote pour le prochain circuit. |
| Écrit **1 ou 2** pendant le duel final | Pronostic sur le vainqueur. Aucun effet sur la course. |
| **Tapote** l'écran | Compteur et jauge. Jauge pleine : Pluie de cœurs, flammes roses pour tous les spectateurs. |
| Envoie un **cadeau** | Flamme orange et or, de plus en plus grande selon le palier, et compte à rebours 🎁. |
| **S'abonne** | Bandeau en grand, annonce vocale, boost de 5 s, une fois par live. |

## Tous les chiffres

Ils sont regroupés en haut du code de `index.html`, dans le bloc `BAL`.

| Réglage | Valeur |
|---|---|
| **BOOST du chat** | +15 % en virage, jusqu'à +28 % en ligne droite, pendant 2,4 s |
| **Énergie** | coûte 34 sur 100, remonte de 7 par seconde, 6 s entre deux BOOST |
| **Surchauffe** | 4 BOOST envoyés trop tôt = 3 s à 80 % de la vitesse, avec un petit risque de tête-à-queue |
| **Pneus** | alerte sous 25 %, jusqu'à −20 % de vitesse, risque de tête-à-queue sous 10 % |
| **BOX** | arrêt de 2,2 s, pneus à 100 % |
| **Boost cadeau ou abonné** | +24 % en virage, jusqu'à +38 % en ligne droite |
| **Paliers cadeaux** | 1 à 49 pièces = 5 s · 50 à 499 = 10 s · 500 et plus = 30 s · valeur inconnue = 5 s · 60 s cumulées maximum |
| **Séries** | valeur totale comptée une fois, à la fin ou après 8 s de silence |
| **Pluie de cœurs** | turbo 3 s, énergie pleine, pneus +20 % ; objectif 200, puis 300, 400… (maximum 5 fois le départ) |
| **Niveau tiré au sort** | spectateurs 96,8 à 100,2 % · robots 93,6 à 99,1 % |
| **Tête-à-queue** | 2 s de glissade, puis ça repart ; 2 à 3 par course au total |
| **Pluie ou vent** | une fois par course, 13 s ou 9 s, jamais dans le dernier tour |
| **Voiture de sécurité** | environ 2 courses sur 3, 10 s, jamais au premier ni au dernier tour ; il faut au moins 3 tours |
| **Durées** | grille 30 s · feux 5,6 s · course de 4 tours : environ 2 min 20 à 3 min 20 · podium 14 s |
| **Rappels** | toutes les 90 s (60 ou 120 au choix) |

Le boost cadeau ne s'écoule ni au stand, ni en tête-à-queue, ni derrière la voiture de sécurité. Les secondes non utilisées à l'arrivée sont gardées pour le départ suivant.

### Équilibrage mesuré en simulation

20 F1, 128 courses, places de départ au hasard, 8 profils dans la même course :

| Profil | Place moyenne | Victoires |
|---|---|---|
| Booste dès que l'énergie le permet, et va au stand | 2,0 | 50 % |
| Booste de temps en temps, et va au stand | 3,9 | 23 % |
| Spamme BOOST chaque seconde | 3,7 | 14 % |
| Booste bien mais ne va jamais au stand | 7,1 | 2 % |
| Gros cadeau (30 s) mais n'écrit jamais BOOST | 7,5 | 6 % |
| N'écrit que sa couleur et BOX | 12,2 | 0 % |
| N'écrit que sa couleur | 15,0 | 0 % |

- **Couleurs** : la couleur n'entre dans aucun calcul de vitesse. Sur 240 courses à niveau égal, place moyenne entre 10,4 et 10,6 pour les 7 couleurs.
- **Robots** : seul contre 19 robots, un spectateur qui booste bien gagne environ 8 fois sur 10 ; un spectateur inactif finit en moyenne 15e.

## Léo, le commentateur à l'écran

- **Personnage inventé**, dessiné en code : casque-micro, polo d'équipe imaginaire, aucune personne réelle, aucun logo. Son étiquette dit « LÉO, voix du jeu » : on voit que c'est un personnage, pas un humain qui te remplace.
- **Case** : sous le classement en course, à gauche des règles en grille, au-dessus de la 3e marche au podium. Petite ou moyenne en course, à gauche ou à droite. Taille et place fixes en grille et au podium, pour ne rien recouvrir. Quand la piste tourne vers la case, un bout de décor ou de piste peut passer dessous, jamais la F1 suivie. Le sous-titre peut masquer un instant une F1 qui suit derrière.
- **Animations** : respiration, clignements, regard, hochements, main au casque. Réactions : joie (cadeau, abonné, podium), surprise (tête-à-queue, voiture de sécurité), excitation (prise de tête, dernier tour), concentration (feux).
- **Bouche** : calée sur les lettres de la phrase, puis recalée sur les mots quand l'appareil les signale. C'est approximatif.
- **Sous-titre** : le texte exact de la phrase, sur deux lignes au plus, coupé à la fin d'un mot au-delà de 112 caractères.
- **Voix coupée, ou bloquée par l'appareil** : Léo continue en image et en sous-titres.

### Rythme

| Fréquence | Silence avant une phrase d'ambiance en course | Plus long silence mesuré en course |
|---|---|---|
| **Calme** | 12 s | 12 s |
| **Normale** (défaut) | 7,5 s | 7,5 s |
| **Bavarde** | 3,5 s | 3,5 s |

Mesuré en simulation, avec des durées de phrases estimées. En Normale : 8,4 s au plus en grille et 4 s au podium. Dans une course très animée, Léo parle environ 70 % du temps. Si tu veux plus de place pour ta propre voix, choisis **Calme**.

**Priorités** : 6 départ, arrivée, podium, duel · 5 cadeau, abonné, événement, compte à rebours, dernier tour · 4 cœurs, zone rouge, fin de round · 3 prise de tête · 2 course · 1 ambiance et rappels. Un moment fort coupe une phrase d'ambiance. Plusieurs cadeaux, abonnés, BOOST ou arrivées d'un coup deviennent une seule phrase. Une phrase devenue fausse (leader déjà dépassé, phase terminée) n'est pas dite.

### Banque de phrases

Règle anti-répétition : toutes les phrases d'une famille passent avant qu'une seule revienne, et la moitié dite en dernier attend le plus longtemps. Un robot est appelé par sa couleur (« la rouge »). Aucune marque, écurie ou personne réelle.

| Situation | Phrases | Trois exemples |
|---|---|---|
| **Accueil et circuit** | 58 | Bienvenue à {circuit} ! Écrivez votre couleur pour prendre le départ ! / À Monaco, les pneus souffrent dans les virages lents, pensez au BOX ! / La nuit est tombée sur Las Vegas, le spectacle peut commencer ! |
| **Arrivées sur la grille** | 40 | {pseudo} rejoint la grille, bienvenue ! / {pseudo} répond présent, bravo ! / {nombre} voitures pilotées par le chat, ça va être chaud ! |
| **Appel à participer** | 28 | Allez, participez, écrivez votre couleur et entrez dans la course ! / Votre pseudo sur une Formule 1, ça vous tente ? Écrivez une couleur ! / Venez soutenir votre couleur, ou mieux, venez la piloter ! |
| **Feux et compte à rebours** | 31 | Les pilotes sont prêts, écrivez BOOST pour le départ ! / Tout va se jouer dans les premiers mètres ! / Les moteurs grondent, cinq, quatre, trois, deux, un ! |
| **Départ** | 25 | Et c’est parti ! / C’est parti, écrivez BOOST pour accélérer ! / La horde s’élance, quelle image ! |
| **Leader et écarts** | 62 | {pseudo} prend la tête ! / {écart} entre {pseudo} et {autre pseudo}, ça devient sérieux ! / La chasse est lancée, {autre pseudo} fond sur {pseudo} ! |
| **Bataille et dépassement** | 41 | Gros duel entre {pseudo} et {autre pseudo} ! / {pseudo} sent le souffle de {autre pseudo} dans son dos ! / Joli coup de volant de {pseudo} face à {autre pseudo} ! |
| **Remontée** | 25 | Quelle remontée de {pseudo}, {nombre} places gagnées ! / Rien n’arrête {pseudo}, {nombre} voitures de moins devant ! / La remontée fantastique de {pseudo} ! |
| **BOOST** | 35 | BOOST pour {pseudo}, ça décolle ! / {pseudo} n’est pas venu pour regarder le paysage ! / Les pilotes du chat sont en grande forme ! |
| **Surchauffe** | 25 | Surchauffe pour {pseudo}, trop de BOOST d’un coup ! / La cocotte-minute, c’est la voiture de {pseudo} ! / Un petit temps mort pour {pseudo}, le moteur a trop chaud ! |
| **BOX et pneus** | 25 | Les pneus de {pseudo} sont usés, il faut écrire BOX ! / Les gommes de {pseudo} ont tout donné ! / La stratégie parle, {pseudo} s’arrête ! |
| **Tête-à-queue** | 25 | Oh là là, {pseudo} part en tête-à-queue ! / Un joli trois cent soixante pour {pseudo} ! / {pseudo} tourne sur place, et c’est déjà reparti ! |
| **Voiture de sécurité** | 29 | Voiture de sécurité ! Le peloton se regroupe. / Les pneus refroidissent, les pilotes zigzaguent ! / La course reprend, quel paquet de voitures ! |
| **Pluie et vent** | 26 | La pluie arrive, attention aux pneus usés ! / Les pilotes marchent sur des œufs ! / Les drapeaux claquent, les pilotes s’accrochent ! |
| **Cadeau** | 35 | Merci {pseudo} pour le cadeau, {secondes} secondes de boost ! / {pseudo} sort un très joli cadeau, merci ! / Ça n’arrête plus, merci à chacun d’entre vous ! |
| **Nouvel abonné** | 30 | Bienvenue {pseudo}, merci pour l’abonnement ! {secondes} secondes de boost ! / Bravo {pseudo}, un abonnement et un boost en prime ! / Merci à tous ceux qui s’abonnent, vous êtes super ! |
| **Pluie de cœurs** | 25 | Pluie de cœurs ! Turbo pour tous les spectateurs ! / Merci à tous ceux qui tapotent, voilà le turbo ! / Encore des cœurs, et la prochaine pluie arrive vite ! |
| **Mi-course** | 25 | Nous sommes à la mi-course, {pseudo} mène ! / Le cap de la mi-course est franchi ! / On passe le milieu de la course, BOOST autorisé et recommandé ! |
| **Dernier tour** | 32 | Dernier tour ! {pseudo} est en tête ! / Dernière chance pour tout changer, dernier tour ! / La victoire se joue maintenant, sous vos yeux ! |
| **Arrivée** | 43 | {pseudo} gagne la course ! / La plus belle des récompenses pour {pseudo}, la victoire ! / Record du tour battu par {pseudo} ! |
| **Podium** | 26 | Voici le podium : première place {pseudo}, deuxième {autre pseudo}, troisième {autre pseudo} ! / Un podium de rêve avec {pseudo}, {autre pseudo} et {autre pseudo} ! / {autre pseudo} et {autre pseudo} voudront leur revanche, c’est certain ! |
| **Prochaine course** | 25 | On enchaîne dans un instant, choisissez déjà votre couleur ! / Tout le monde repart à zéro à la prochaine course ! / Bientôt un nouveau départ, bientôt une nouvelle histoire ! |
| **Encouragements** | 55 | Ne lâchez rien, tout peut encore changer ! / Une course se gagne aussi avec la tête, pensez au BOX ! / Vas-y {pseudo}, fonce ! |
| **Ambiance de course** | 25 | Nous sommes au tour {tour}, {pseudo} mène la danse ! / Le peloton tourne à plein régime, tour {tour} ! / Une voiture de plus dans la bagarre, {pseudo} ! |
| **Rounds et zone rouge** | 45 | Attention, zone rouge ! Les {nombre} derniers quittent la piste dans quelques secondes ! / On applaudit {pseudo}, qui repart avec nous à la prochaine manche ! / Round {nombre}, chaque place vaut de l’or ! |
| **Duel final et pronostic** | 36 | Duel final ! {pseudo} contre {autre pseudo} ! Écrivez 1 ou 2, à vous de choisir votre champion ! / {pseudo} devant, {autre pseudo} en chasse, quel final ! / Quel retournement, {nombre} pour cent avaient choisi le vainqueur ! |
| **Rappels** | 54 | Tapotez l’écran, chaque cœur remplit la jauge ! / Votez pour le prochain circuit, écrivez 1, 2 ou 3 ! / Un BOOST bien placé vaut mieux que dix à la suite ! |
| **Pause et essais** | 10 | Nous revoilà, la course reprend ! / Et on relance les moteurs ! / Bonjour à tous, ici Léo, le son et l’image sont en place ! |
| **Total** | **941** | |

## Rounds, zone rouge et duel final

Réglages → Course → **Championnat en rounds** (activé par défaut, il faut au moins 3 tours et 5 F1).

| Moment | Ce qui se passe avec 20 F1 |
|---|---|
| **Round 1** | Course normale. On peut encore entrer en piste. |
| **36 % de la course** | Zone rouge annoncée 12 s à l'avance, puis il reste 60 % des F1 (12). |
| **50 %** | Même annonce, puis il reste la moitié (6). |
| **64 %** | Même annonce, puis il reste 2 F1 : duel final. |
| **Duel final** | 20 s pour voter 1 ou 2, puis la course se termine. Le résultat du pronostic est donné au podium. |

- **Protection des spectateurs** : à moins d'une seconde d'écart, un robot sort à la place d'un spectateur.
- **Sortie en douceur** : la F1 s'écarte, avec « Merci {pseudo} ! ». Ses boosts non utilisés sont gardés, et il repart à la manche suivante s'il a été actif dans les 7 dernières minutes.
- **Nouveau venu ou cadeau après le début du tri** : place et boost gardés pour la manche suivante. C'est la contrepartie des rounds.
- **Pronostic** : aucun effet sur la vitesse. Un vote par personne, modifiable.
- **Deux robots en finale** : le duel oppose leurs couleurs.
- La voiture de sécurité, la pluie et le vent ne se déclenchent pas pendant une zone rouge ni pendant le duel. Un événement déjà en cours retarde le round suivant.
- **Équilibrage inchangé** : vitesses, boosts, pneus et paliers sont ceux de la version 14. Seule la règle d'élimination s'ajoute ; coupe les rounds pour retrouver la course classique.

## Menu, pause et plein écran

- **Barre rapide** toujours visible : Pause ou Reprendre, Plein écran, Son, Retour, et l'état de la connexion.
- **Cinq sections** : Connexion, Course, Son et commentateur, Règles, Tests. Une seule ouverte à la fois.
- **Pause** : tout se fige, Léo fait signe en silence. Les couleurs, votes, cadeaux, abonnements et cœurs reçus sont gardés et joués une seule fois à la reprise. Un même mot répété par la même personne compte une fois.
- **Plein écran** : si le navigateur refuse (Safari sur iPhone), un message explique la solution de l'icône sur l'écran d'accueil.

## Consigne rotative

La bande jaune montre une seule action à la fois et change toutes les 4 secondes (3 à 6 au choix), en 0,3 s. Étiquette noire = mot à écrire dans le chat. Icône = geste à faire.

| Phase | Messages, dans l'ordre |
|---|---|
| **Grille** | Choisis ta COULEUR pour commencer → Vote pour le prochain circuit : écris 1, 2 ou 3 → COULEUR → TAPOTE l'écran pour remplir la jauge cœurs. Les 6 dernières secondes : COULEUR. |
| **Feux** | Fixe : Prépare-toi… écris BOOST dès le départ ! |
| **Course** | Une fois sur deux : Écris BOOST pour accélérer. Entre deux : Passe au BOX pour tes pneus → Choisis une COULEUR pour rejoindre la course → TAPOTE pour la Pluie de cœurs → Un CADEAU = un boost pour ta F1 → ABONNE-TOI, boost offert. |
| **Voiture de sécurité** | Fixe : Écris BOOST pour la relance (le BOOST part vraiment à ce moment-là). |
| **Zone rouge** | Fixe : Zone rouge : BOOST pour rester en course. |
| **Duel final** | Fixe pendant le vote : Duel final : écris 1 ou 2 pour ton champion. |
| **Dernier tour** | Dernier tour, écris BOOST pour tout donner ! deux fois sur trois, puis TAPOTE. |
| **Après l'arrivée** | Fixe : Choisis ta COULEUR pour la prochaine course. |
| **Podium** | BRAVO aux gagnants !, le résultat du pronostic s'il y a eu des votes, puis Choisis ta COULEUR pour la prochaine course. |

- Les 7 couleurs s'affichent sous la bande pendant le message « rejoindre la course ». Une alerte de pneus ou de surchauffe passe devant.
- Vote, cadeau et abonnement disparaissent de la rotation si leur réglage est coupé. Avec 40 spectateurs en piste, le message promet la course suivante.
- Pendant un rappel en course, la bande reste sur BOOST.
- Léo reprend parfois la consigne affichée, au plus une fois toutes les 40 s.
- **Réglages → Course → Consigne rotative** : coupée, on retrouve la consigne fixe et la petite ligne de conseils de la version 13.

## Rendu hérité de la version 13

- **F1** : modélisées en code, 7 livrées et 7 numéros inventés, aucun logo ni marque. Images préparées une fois à deux fois la taille réelle affichée sur l'iPhone (six fois la taille en points), puis réutilisées. Robots plus ternes, roues avant fixes.
- **Panneaux en course** : 20 % de l'écran au lieu de 29 % en version 12 ; ils s'arrêtent à 40 % de la hauteur au lieu de 48 %. En grille : 59 % de la hauteur au lieu de 66 %.
- **Transparence** : dégradés, sans flou d'arrière-plan. Un flou recalculé à chaque image coûterait trop de fluidité et de batterie.
- **Énergie et pneus** : deux filets fins sous le pseudo, seulement pour les spectateurs. Bleu = énergie, vert = pneus.
- **Lumière** : fin de journée à Monaco et Suzuka, brume à Spa, nuit à Las Vegas, plein jour ailleurs. Piste brillante sous la pluie.
- **Mécaniques et équilibrage** : identiques à la version 12.

## Grille, robots et plafonds

- **20 F1 au départ** par défaut (réglable de 6 à 40), robots compris. Robots coupés : 4 F1 minimum pour que la boucle continue.
- **40 F1 maximum en piste**, limite réelle. Tant qu'il reste des robots, un spectateur prend la place d'un robot. Sans robot, la grille grandit jusqu'à 40.
- **Au-delà de 40 spectateurs** : liste d'attente, prioritaire à la course suivante. Leurs boosts sont gardés. Avant le départ, un cadeau ou un abonnement fait entrer tout de suite, à la place d'un pilote sans boost qui passe en tête de la liste d'attente. En pleine course avec 40 spectateurs, l'entrée se fait à la course suivante.
- **Affichage** : 14 F1 avec ombre à l'écran au maximum. Au-delà, on simplifie d'abord les robots, jamais la carrosserie des spectateurs. 7 étiquettes de pseudo au maximum. 320 particules au maximum.
- **Fluidité** : sous 48 images par seconde pendant 2 s, les effets baissent d'un cran (2 crans possibles). Au dernier cran, l'image passe aussi de 1320 à 1080 points de large. Ils remontent après 15 s fluides.
- Un pilote reste inscrit tant qu'il a joué, tapoté ou offert un cadeau dans les 7 dernières minutes.

## Bandeaux de course

La zone rouge passe au même rang que la voiture de sécurité, la fin de round au même rang que les cadeaux.

Un seul à la fois, par priorité :

1. Voiture de sécurité, pluie ou vent, arrivée
2. Cadeau, abonné, Pluie de cœurs
3. Dernier tour
4. Prise de tête (12 s minimum entre deux)
5. Remontée d'au moins 5 places en 6 s grâce à un boost (28 s), tête-à-queue (15 s), meilleur tour (22 s)
6. Rappels

Aucun bandeau pendant les feux. Au podium, ils attendent 5 s. Une information de course vieille de 6 s est abandonnée. « Meilleur tour » compte les tours complets sans arrêt au stand, sans tête-à-queue et sans voiture de sécurité.

## Voix

- Voix française gratuite de ton appareil. Aucun service, aucune clé, aucun fichier audio.
- Une seule voix à la fois. Moteur et musique descendent à 28 % pendant la voix, puis remontent.
- Léo ne dit que des pseudos filtrés. Le filtre repasse juste avant de parler : au moindre doute, il dit seulement la couleur. Les longues suites de chiffres d'un pseudo ne sont pas lues.

## Valeur des cadeaux : champs lus par le serveur

- **Valeur d'un cadeau** : `giftDetails.diamondCount` ou `gift.diamondCount`, puis `diamond_count`, `giftValue`, `value`, `coins`, `coinCount`, `extendedGiftInfo`.
- **Nombre** : `repeatCount`, puis `repeat_count`, `comboCount`, `count`.
- **Total déjà calculé** : `totalDiamondCount`, s'il existe.
- **Fin de série** : `repeatEnd`, avec `groupId` pour ne pas compter deux fois.

Les premiers noms de chaque ligne sont ceux déclarés par `tiktok-live-connector` 2.6.0. **À ton premier vrai live**, avant d'annoncer les cadeaux : fais envoyer une rose (5 s attendues), puis un cadeau de 50 pièces ou plus (10 s attendues). Si le deuxième donne 5 s, la valeur n'arrive pas.

## Mise en ligne

1. **GitHub** : dépôt **chat-gp**, **Add file > Upload files**, envoie `index.html`, `server.js`, `package.json`, `README.md` (exactement ces noms, sans « (1) »), puis **Commit changes**.
2. **Render** redéploie tout seul. Rien à changer : Build `npm install`, Start `npm start`. Attends quelques minutes, puis recharge la page.
3. **Si l'ancienne version s'affiche encore** : supprime le raccourci de l'écran d'accueil, ouvre l'adresse Render dans Safari, recharge, puis recrée le raccourci (**Partager > Sur l'écran d'accueil**).

**Clé Euler Stream** : dans le jeu (Réglages → Connexion TikTok) ou dans Render (onglet **Environment**, variable `EULER_KEY`). **Jamais dans GitHub.** Ton pseudo, ta clé et tes réglages des versions 11 à 15 sont repris.

## Checklist de test hors live

Si ton live est relié, appuie d'abord sur **Déconnecter**. Ferme les Réglages pour voir l'effet de chaque test.

1. **Réglages** → **« Chat GP F1 — version 16 »**. Sinon, c'est encore l'ancienne version.
2. **Pilotes : les 7 couleurs** → ✅ 7 F1 de couleurs différentes.
3. **Grille pleine de robots** → ✅ « 1 spectateur + 19 robots ». **Plusieurs pilotes** → ✅ 6/6.
4. **Pseudo interdit** → 🛡️ et bande rouge « Un pilote au pseudo interdit a été recalé. »
5. **BOOST** → flamme bleue. **Spam de BOOST** → fumée, 🔥, bande rouge sous la ligne des cœurs. **BOX** → arrêt au stand.
6. **Cadeaux** 1 pièce, moyen, gros, série, sans valeur → +5, +10, +30, +10, +5 s, flammes de plus en plus grandes.
7. **Nouvel abonné** → bandeau bleu et annonce vocale. **Tapotages** → +25. **Pluie de cœurs** → flammes roses.
8. **Prise de tête**, **Tête-à-queue**, **Voiture de sécurité**, **Pluie / vent** (deux fois), **Dernier tour** → ✅, bandeau et effet en piste.
9. **Vote du circuit** → le gagnant. **Circuit suivant**, 8 fois → tous les tracés.
10. **Podium** → 3 marches, classement complet, puis retour à la grille. **Rappel**, **Départ manuel**, **Réinitialiser** → ✅.
11. **Son et commentateur** → **Tester le commentateur** : voix, bouche, geste et sous-titre ensemble. Déplace **Volume commentateur**, reteste. Coupe **Voix du commentateur** : Léo continue en sous-titres. Change la taille, le côté et la fréquence pendant une course : elle continue.
12. **Voix et pseudo interdit** → 🛡️ « jamais prononcé ».
13. **Consigne : tout vérifier** → ✅ avec le nombre de messages et de BOOST. **Consigne : voir phase par phase**, 5 fois → grille, feux, course, dernier tour, podium ; ferme les Réglages à chaque fois pour lire la bande jaune.
14. Coupe **Consigne rotative** → « Écris BOOST pour accélérer » reste fixe en course. Remets-la.
15. **Léo : voir phase par phase**, 5 fois. **Léo : rien n'est recouvert**, **Léo : priorités**, **Banque de phrases** → ✅.
16. **Attaque de pseudos** → 🛡️ 82 sur 82 bloqués, 15 pseudos normaux acceptés.
17. **Rounds : zone rouge** → bande rouge et compte à rebours, le spectateur est protégé. **Rounds : duel final** → panneau 1 contre 2, 60 % / 40 %.
18. **Pause et reprise** → ✅ chaque événement compté une fois. Puis **Pause** dans la barre, **Retour** : écran PAUSE, et **Reprendre**.
19. **Plein écran** dans la barre → plein écran, ou message clair. **Sections du menu** → ✅.
20. Coupe **Championnat en rounds** → course classique. Remets-le.
21. Laisse tourner deux manches sans rien toucher.

## À chaque live

1. Ouvre le jeu depuis ton adresse Render (une minute de réveil après une pause).
2. Touche l'écran une fois : l'iPhone l'exige pour le son et la voix.
3. Lance ton live en partage d'écran, puis reviens sur le jeu. Active « Ne pas déranger ».

## Sécurité

- Filtre des pseudos validé recopié à l'identique, côté serveur et côté page, avant tout affichage, tout sous-titre et toute parole.
- **Complément ajouté à côté** (bloc `COMPLEMENT` dans les deux fichiers) : la batterie d'attaque a trouvé 10 écritures détournées qui passaient encore. Il ne fait qu'ajouter des refus.
- Quelques pseudos innocents restent refusés par le filtre d'origine, par exemple ceux qui contiennent « salopette ».
- Le texte du chat ne quitte jamais le serveur : seuls les mots-clés du jeu sont transmis.
- Garde aussi tes mots-clés bloqués actifs dans TikTok. Le filtre contrôle le pseudo, pas la photo de profil.

## À valider en vrai

- La connexion TikTok et le format réel des cadeaux et abonnements (outil non officiel, TikTok peut le bloquer).
- Sur ton iPhone : la qualité de la voix, son volume (certaines versions d'iOS ignorent le réglage de volume de la voix), et si TikTok la capte bien dans le partage d'écran.
- La fluidité et la chaleur sur un long live. Sur ordinateur, même fluidité qu'en version 14 (environ 60 images par seconde avec 40 F1). Léo est redessiné 30 fois par seconde au plus ; si l'iPhone chauffe, masque sa case.
- La lisibilité de la case, des sous-titres et du classement en partage d'écran et sur la tablette filmée.
- Le plein écran sur ton iPhone et ta tablette.
- L'effet sur la recommandation TikTok : aucune garantie.

## Retour arrière

Renvoie sur GitHub les 4 fichiers de la version 14, avec les mêmes noms.

## Crédits

Tracés : [f1-circuits](https://github.com/bacinger/f1-circuits), licence MIT. Données non officielles. Ce jeu n'est ni affilié à la Formule 1 ni approuvé par elle.

> Copyright (c) 2019-2025 Tomislav Bacinger
> 
> Permission is hereby granted, free of charge, to any person obtaining a copy
> of this software and associated documentation files (the "Software"), to deal
> in the Software without restriction, including without limitation the rights
> to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
> copies of the Software, and to permit persons to whom the Software is
> furnished to do so, subject to the following conditions:
> 
> The above copyright notice and this permission notice shall be included in all
> copies or substantial portions of the Software.
> 
> THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
> IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
> FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
> AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
> LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
> OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
> SOFTWARE.
