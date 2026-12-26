# Chat GP F1 — version 11

Une course de Formule 1 pilotée par le chat de ton live TikTok. Chaque spectateur écrit une **couleur** pour avoir sa F1, **BOOST** pour accélérer, **BOX** pour les pneus. Le jeu tourne tout seul en boucle : grille → feux → course → podium → grille suivante.

## Règles du jeu

| Action du spectateur | Effet visible |
|---|---|
| Écrit **BLEU, ROUGE, NOIR, VERT, JAUNE, ORANGE** ou **VIOLET** | Sa F1 apparaît sur la grille avec son pseudo, bandeau « rejoint en ROUGE ». En pleine course, il entre en piste à l'arrière. Pendant le podium, sa couleur est gardée pour la course suivante. |
| Écrit **BOOST** ou **TURBO** en course | Flamme bleue, traînées, ligne bleue au classement. Pendant les feux rouges : départ canon automatique. |
| Écrit **BOX** | Passage par les stands, cercle vert, barre de pneus qui se remplit. |
| Écrit **1, 2 ou 3** pendant la grille | Vote pour le prochain circuit (on peut changer d'avis). |
| **Tapote** l'écran | Compteur de cœurs et jauge. Jauge pleine : Pluie de cœurs, turbo pour tous les pilotes du chat. |
| Envoie un **cadeau** | Flamme dorée, bandeau, compte à rebours 🎁 à côté du pseudo et au classement. |
| **S'abonne** | Bandeau en grand et boost de 5 s, une fois par live. |

- Un pilote reste inscrit d'une course à l'autre avec sa couleur, tant qu'il a joué, tapoté ou offert un cadeau dans les 7 dernières minutes.
- BOOST écrit par quelqu'un qui n'a pas encore de F1 : il rejoint la course avec une couleur au hasard, puis il peut en changer pour la suivante.
- Changer de couleur en pleine course compte pour la course suivante.

## Tous les chiffres

Ils sont regroupés en haut du code de `index.html`, dans le bloc `BAL`.

| Réglage | Valeur |
|---|---|
| **BOOST du chat** | +15 % en virage, jusqu'à +28 % en ligne droite, pendant 2,4 s |
| **Énergie** | coûte 34 sur 100, remonte de 7 par seconde, 6 s entre deux BOOST |
| **Surchauffe** | 4 BOOST envoyés trop tôt = 3 s à 80 % de la vitesse |
| **Pneus** | alerte sous 25 %, jusqu'à −20 % de vitesse, risque de tête-à-queue sous 10 % |
| **BOX** | arrêt de 2,2 s, pneus à 100 % |
| **Boost cadeau** | +24 % en virage, jusqu'à +38 % en ligne droite |
| **Paliers cadeaux** | 1 à 49 pièces = 5 s · 50 à 499 = 10 s · 500 et plus = 30 s · valeur inconnue = 5 s · 60 s cumulées maximum |
| **Séries** | valeur totale comptée une fois, à la fin ou après 8 s de silence |
| **Pluie de cœurs** | turbo 3 s, énergie pleine, pneus +20 % ; objectif 200, puis 300, 400… (maximum 5 fois le départ) |
| **Nouvel abonné** | 5 s |
| **Niveau tiré au sort** | spectateurs 96,8 à 100,2 % · robots 93,2 à 98,7 % |
| **Durées** | grille 30 s · feux 5,6 s · course de 4 tours : environ 2 min 15 à 3 min 15 selon le circuit · podium 14 s |
| **Rappels** | toutes les 90 s (60 ou 120 au choix) |
| **Événements** | pluie 13 s, vent 9 s, voiture de sécurité 10 s ; un seul par course |

Le boost cadeau ne s'écoule ni pendant un arrêt au stand ni pendant un tête-à-queue. Les secondes non utilisées à l'arrivée sont gardées pour le départ suivant.

### Équilibrage mesuré en simulation

Course de 20 F1, 64 manches, places de départ au hasard, 8 profils de pilotes dans la même course :

| Profil | Place moyenne | Victoires |
|---|---|---|
| Booste dès que l'énergie le permet, et va au stand | 2,3 | 52 % |
| Booste de temps en temps, et va au stand | 4,0 | 22 % |
| Spamme BOOST chaque seconde | 4,1 | 20 % |
| Booste bien mais ne va jamais au stand | 6,6 | 0 % |
| Gros cadeau (30 s) mais n'écrit jamais BOOST | 6,5 | 3 % |
| N'écrit que sa couleur et BOX | 11,2 | 0 % |
| N'écrit que sa couleur | 14,8 | 0 % |

- **Couleurs** : la couleur n'entre dans aucun calcul de vitesse. Vérifié sur 240 courses à niveau égal : place moyenne entre 10,1 et 10,9 pour les 7 couleurs, l'écart normal du hasard autour de 10,5.
- **Robots** : seul contre 19 robots, un spectateur qui booste bien gagne environ 8 fois sur 10 ; un spectateur qui ne fait rien finit en moyenne 14e.

## Les 8 circuits

Monaco, Spa-Francorchamps, Monza, Silverstone, Suzuka, Interlagos, Zandvoort, Las Vegas. Les tracés viennent de vraies coordonnées GPS et sont courus dans le vrai sens. La piste du jeu est beaucoup plus large que la vraie pour que les F1 restent lisibles : certains virages serrés sont donc arrondis, et l'épingle de Monaco est agrandie. À Suzuka, le « 8 » passe bien sur un pont. La mini-carte garde le nord en haut.

Sur « Chacun son tour », le jeu propose au vote les 3 circuits vus il y a le plus longtemps. Jamais deux fois le même de suite.

## Mise en ligne

### 1. GitHub

1. Ouvre ton dépôt **chat-gp** sur github.com.
2. **Add file > Upload files**, envoie les 4 fichiers : `index.html`, `server.js`, `package.json`, `README.md`. Exactement ces noms, sans « (1) ».
3. **Commit changes**. Les anciens fichiers sont remplacés.

### 2. Render

Render redéploie tout seul. Rien à changer : Build `npm install`, Start `npm start`. Attends quelques minutes, puis recharge la page.

**Si l'ancienne version s'affiche encore** : supprime le raccourci de l'écran d'accueil, ouvre l'adresse Render dans Safari, recharge, puis recrée le raccourci (**Partager > Sur l'écran d'accueil**).

### 3. Clé Euler Stream

- **Dans le jeu** : Réglages → Connexion TikTok → Clé API Euler Stream, puis **Connecter**. Elle reste sur ton iPhone et n'est envoyée qu'à ton serveur Render.
- **Ou dans Render** : onglet **Environment**, variable `EULER_KEY`.

**Jamais la clé dans GitHub.** Ton pseudo et ta clé déjà enregistrés avec la version 10 sont repris. Les tours, la grille et les volumes repartent sur les réglages F1.

## Checklist de test hors live

Si ton live est relié, appuie d'abord sur **Déconnecter** : les tests sont bloqués pendant un vrai live.

1. **Réglages** → tu lis **« Chat GP F1 — version 11 »**. Sinon, c'est encore l'ancienne version.
2. Écris ton pseudo, ta clé, puis **Connecter** → « Connexion en cours », puis « Live pas encore détecté ». C'est normal hors live. Appuie ensuite sur **Déconnecter**.
3. **Pilotes : les 7 couleurs** → ✅, et 7 F1 de couleurs différentes sur la grille.
4. **Pseudo interdit** → 🛡️, et bande rouge « Un pilote au pseudo interdit a été recalé. » Aucun nom affiché.
5. **Plusieurs pilotes** → ✅ 6/6.
6. **BOOST** → ✅, flamme bleue. **Spam de BOOST** → ✅, 🔥 au classement. **BOX** → ✅, la F1 s'arrête au stand et ses pneus remontent.
7. **Cadeau 1 pièce / moyen / gros / série / sans valeur** → ✅ avec +5, +10, +30, +10 et +5 s.
8. **Nouvel abonné** → ✅, bandeau bleu, sans voix.
9. **Tapotages** → +25 à la jauge. **Pluie de cœurs** → gros titre et turbo pour tous.
10. **Événement surprise**, trois fois → pluie, vent, voiture de sécurité.
11. **Vote du circuit** → ✅ avec le gagnant. **Circuit suivant**, 8 fois → tous les tracés.
12. **Podium** → les 3 marches, les F1, le classement complet, puis retour automatique à la grille.
13. **Rappel** → un message de rappel. **Départ manuel** → les feux avec 4 pilotes. **Réinitialiser la manche** → nouvelle grille.
14. **Tester le son** → moteur, musique, bruitages, aucune voix. Règle les trois volumes.
15. Laisse tourner deux manches sans rien toucher.

## À chaque live

1. Ouvre le jeu depuis ton adresse Render (une minute de réveil après une pause).
2. Touche l'écran une fois : l'iPhone l'exige pour activer le son.
3. Lance ton live TikTok en partage d'écran, puis reviens sur le jeu.
4. Active « Ne pas déranger ».

## Sécurité

- Le filtre des pseudos est identique à celui de la version 10, côté serveur et côté page. Il passe avant tout affichage : commentaire, cadeau, abonnement, vote, tapotage.
- Nouveau : le texte du chat ne quitte plus le serveur. Seuls les mots-clés du jeu sont transmis à la page.
- Aucun filtre par liste n'est complet : garde aussi tes mots-clés bloqués actifs dans TikTok. Le filtre contrôle le pseudo, pas la photo de profil.

## À valider en vrai live

- La connexion réelle à TikTok. `tiktok-live-connector` est un outil non officiel, TikTok peut le bloquer.
- Le format réel des cadeaux et des abonnements. Si la valeur n'arrive pas, le cadeau donne 5 s.
- La fluidité, la chaleur et le son sur ton iPhone pendant un long live.

## Retour arrière

Renvoie sur GitHub les 4 fichiers de la version 10, avec les mêmes noms.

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

## Avant d'annoncer les cadeaux en live (important)

Teste d'abord avec une rose (1 pièce, boost 5 s), puis un cadeau de 50 pièces ou plus (boost 10 s attendu). Si le deuxième donne aussi 5 s, TikTok/Euler ne transmet pas la valeur du cadeau : dans ce cas, n'annonce pas les paliers 10 s / 30 s aux spectateurs tant que ce n'est pas réglé.
