# Chat GP F1 — version 14

Une course de Formule 1 pilotée par le chat de ton live TikTok. Chaque spectateur écrit une **couleur** pour avoir sa F1, **BOOST** pour accélérer, **BOX** pour les pneus. Des robots complètent la grille, un commentateur vocal anime la course, et tout tourne en boucle : grille → feux → course → podium → grille suivante.

## Règles du jeu

| Action du spectateur | Effet visible |
|---|---|
| Écrit **BLEU, ROUGE, NOIR, VERT, JAUNE, ORANGE** ou **VIOLET** | Sa F1 apparaît avec son pseudo et prend la place d'un robot. En pleine course, il entre à l'arrière. Pendant le podium, sa couleur compte pour la course suivante. |
| Écrit **BOOST** ou **TURBO** en course | Flamme bleue, traînées à la couleur de la F1, éclair au classement. Pendant les feux ou derrière la voiture de sécurité, le BOOST part tout seul au bon moment. |
| Écrit **BOX** | Passage par les stands, barre de progression des pneus. |
| Écrit **1, 2 ou 3** pendant la grille | Vote pour le prochain circuit. |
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

## Consigne rotative (version 14)

La bande jaune montre une seule action à la fois et change toutes les 4 secondes (3 à 6 au choix), en 0,3 s. Étiquette noire = mot à écrire dans le chat. Icône = geste à faire.

| Phase | Messages, dans l'ordre |
|---|---|
| **Grille** | Choisis ta COULEUR pour commencer → Vote pour le prochain circuit : écris 1, 2 ou 3 → COULEUR → TAPOTE l'écran pour remplir la jauge cœurs. Les 6 dernières secondes : COULEUR. |
| **Feux** | Fixe : Prépare-toi… écris BOOST dès le départ ! |
| **Course** | Une fois sur deux : Écris BOOST pour accélérer. Entre deux : Passe au BOX pour tes pneus → Choisis une COULEUR pour rejoindre la course → TAPOTE pour la Pluie de cœurs → Un CADEAU = un boost pour ta F1 → ABONNE-TOI, boost offert. |
| **Voiture de sécurité** | Fixe : Écris BOOST pour la relance (le BOOST part vraiment à ce moment-là). |
| **Dernier tour** | Dernier tour, écris BOOST pour tout donner ! deux fois sur trois, puis TAPOTE. |
| **Après l'arrivée** | Fixe : Choisis ta COULEUR pour la prochaine course. |
| **Podium** | BRAVO aux gagnants ! (une fois), puis Choisis ta COULEUR pour la prochaine course. |

- Les 7 couleurs s'affichent sous la bande pendant le message « rejoindre la course ». Une alerte de pneus ou de surchauffe passe devant.
- Vote, cadeau et abonnement disparaissent de la rotation si leur réglage est coupé. Avec 40 spectateurs en piste, le message promet la course suivante.
- Pendant un rappel en course, la bande reste sur BOOST.
- Le commentateur reprend parfois la consigne affichée, au plus une fois toutes les 75 s.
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

Un seul à la fois, par priorité :

1. Voiture de sécurité, pluie ou vent, arrivée
2. Cadeau, abonné, Pluie de cœurs
3. Dernier tour
4. Prise de tête (12 s minimum entre deux)
5. Remontée d'au moins 5 places en 6 s grâce à un boost (28 s), tête-à-queue (15 s), meilleur tour (22 s)
6. Rappels

Aucun bandeau pendant les feux. Au podium, ils attendent 5 s. Une information de course vieille de 6 s est abandonnée. « Meilleur tour » compte les tours complets sans arrêt au stand, sans tête-à-queue et sans voiture de sécurité.

## Commentateur vocal

- Voix française gratuite de ton appareil. Aucun service, aucune clé, aucun fichier audio.
- 35 familles de phrases, plus de 200 phrases. Toutes les phrases d'une famille passent avant qu'une seule revienne.
- Une seule voix à la fois, jamais coupée par une autre phrase. Priorité au départ, à l'arrivée, au podium, puis aux cadeaux, abonnés et événements, puis à la course, puis aux rappels.
- Environ 7 à 8 phrases par minute en simulation. Un commentaire d'ambiance seulement après 16 s de silence.
- Moteur et musique descendent à 28 % pendant la voix, puis remontent.
- Il ne dit que des pseudos filtrés. Le filtre repasse juste avant de parler : au moindre doute, il dit « un pilote ». Les longues suites de chiffres d'un pseudo ne sont pas lues.
- Réglages → Son : couper ou remettre, volume dédié, bouton **Tester la voix**.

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

**Clé Euler Stream** : dans le jeu (Réglages → Connexion TikTok) ou dans Render (onglet **Environment**, variable `EULER_KEY`). **Jamais dans GitHub.** Ton pseudo, ta clé et tes réglages des versions 11 à 13 sont repris.

## Checklist de test hors live

Si ton live est relié, appuie d'abord sur **Déconnecter**. Ferme les Réglages pour voir l'effet de chaque test.

1. **Réglages** → **« Chat GP F1 — version 14 »**. Sinon, c'est encore l'ancienne version.
2. **Pilotes : les 7 couleurs** → ✅ 7 F1 de couleurs différentes.
3. **Grille pleine de robots** → ✅ « 1 spectateur + 19 robots ». **Plusieurs pilotes** → ✅ 6/6.
4. **Pseudo interdit** → 🛡️ et bande rouge « Un pilote au pseudo interdit a été recalé. »
5. **BOOST** → flamme bleue. **Spam de BOOST** → fumée, 🔥, bande rouge sous la ligne des cœurs. **BOX** → arrêt au stand.
6. **Cadeaux** 1 pièce, moyen, gros, série, sans valeur → +5, +10, +30, +10, +5 s, flammes de plus en plus grandes.
7. **Nouvel abonné** → bandeau bleu et annonce vocale. **Tapotages** → +25. **Pluie de cœurs** → flammes roses.
8. **Prise de tête**, **Tête-à-queue**, **Voiture de sécurité**, **Pluie / vent** (deux fois), **Dernier tour** → ✅, bandeau et effet en piste.
9. **Vote du circuit** → le gagnant. **Circuit suivant**, 8 fois → tous les tracés.
10. **Podium** → 3 marches, classement complet, puis retour à la grille. **Rappel**, **Départ manuel**, **Réinitialiser** → ✅.
11. **Tester le son**, puis **Tester la voix** → le moteur baisse pendant la phrase. Déplace **Volume commentateur**, reteste. Décoche **Commentateur vocal** → il se tait, même après avoir rechargé la page.
12. **Voix et pseudo interdit** → 🛡️ « jamais prononcé ».
13. **Consigne : tout vérifier** → ✅ avec le nombre de messages et de BOOST. **Consigne : voir phase par phase**, 5 fois → grille, feux, course, dernier tour, podium ; ferme les Réglages à chaque fois pour lire la bande jaune.
14. Coupe **Consigne rotative** → « Écris BOOST pour accélérer » reste fixe en course. Remets-la.
15. Laisse tourner deux manches sans rien toucher.

## À chaque live

1. Ouvre le jeu depuis ton adresse Render (une minute de réveil après une pause).
2. Touche l'écran une fois : l'iPhone l'exige pour le son et la voix.
3. Lance ton live en partage d'écran, puis reviens sur le jeu. Active « Ne pas déranger ».

## Sécurité

- Filtre des pseudos inchangé, côté serveur et côté page, avant tout affichage et toute parole.
- Le texte du chat ne quitte jamais le serveur : seuls les mots-clés du jeu sont transmis.
- Garde aussi tes mots-clés bloqués actifs dans TikTok. Le filtre contrôle le pseudo, pas la photo de profil.

## À valider en vrai

- La connexion TikTok et le format réel des cadeaux et abonnements (outil non officiel, TikTok peut le bloquer).
- Sur ton iPhone : la qualité de la voix, son volume (certaines versions d'iOS ignorent le réglage de volume de la voix), et si TikTok la capte bien dans le partage d'écran.
- La fluidité et la chaleur sur un long live, la lisibilité du classement et de la mini-carte à l'antenne.

## Retour arrière

Renvoie sur GitHub les 4 fichiers de la version 13, avec les mêmes noms.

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
