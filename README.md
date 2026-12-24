# Chat GP sur iPhone — version sécurisée 2

Une course de motos que le chat de ton live TikTok pilote : **MOTO** pour rejoindre la grille, **TURBO** pour accélérer, **BOX** pour les pneus.

## Ce qui a changé dans cette version

- **8 circuits au lieu de 3** : Circuit des Pins, Circuit du Lac, Circuit des Dunes, **Circuit Néon** (ville de nuit, immeubles éclairés), **Circuit du Volcan** (roches et coulées de lave), **Circuit de la Neige** (sapins enneigés), **Circuit du Port** (eau et conteneurs) et **Circuit de la Jungle** (végétation dense). Chaque circuit a son tracé, ses couleurs, son décor et ses panneaux de virages. Le nom du circuit s'affiche en haut de l'écran, en grille comme en course.
- **Rotation** : avec le réglage Circuit sur **« Chacun son tour »**, les 8 circuits défilent manche après manche, jamais deux fois le même de suite. Tu peux aussi choisir un circuit précis dans Réglages → Course → Circuit.
- **Réglages → Tests → Circuit suivant** : nouveau bouton pour prévisualiser chaque circuit hors live, sans attendre la fin d'une manche. Le résultat affiche le nom du circuit et son numéro, par exemple « ✅ Circuit suivant : Circuit Néon (4/8) ». Ferme les Réglages pour le voir.

- **Sécurité des pseudos** : le même système que Marco, côté serveur ET côté page. Un pseudo qui contient une insulte, de la haine, de l'extrémisme ou un autre sujet interdit — même collé, séparé par des points, en chiffres-lettres ou en orthographe phonétique — ne rejoint pas la grille et n'est jamais affiché. Le jeu montre seulement : « Un pilote au pseudo interdit a été recalé. » Les messages du chat restent non affichés et non lus à voix haute : seuls MOTO, TURBO et BOX comptent.
- **Réglages → Connexion TikTok** : champ pseudo TikTok, champ clé API Euler Stream (masqué), boutons **Connecter** / **Déconnecter** / **Effacer la clé enregistrée**, et l'état de connexion en gros : non connecté, connexion en cours, connecté au live, live pas encore détecté, ou erreur expliquée simplement.
- **Réglages → Tests (hors live)** : boutons Pilote normal, Pseudo interdit, TURBO, BOX, Cadeau, Likes, Plusieurs pilotes, Réinitialiser la manche, Circuit suivant. Ils passent par le même chemin que le vrai chat, filtre compris.
- Repère **« Chat GP — version sécurisée 2 »** en haut des Réglages, pour vérifier ce qui tourne après la mise en ligne.

## Mise en ligne, étape par étape

### 1. GitHub (remplacer les 4 fichiers)

1. Ouvre ton dépôt **chat-gp** sur github.com.
2. **Add file > Upload files**, envoie les 4 fichiers de ce zip : `index.html`, `server.js`, `package.json`, `README.md`. Ils doivent garder exactement ces noms, sans « (1) » à la fin.
3. Valide avec **Commit changes**. GitHub remplace les anciens fichiers du même nom.

### 2. Render (le serveur qui fait tourner le jeu)

GitHub seul ne suffit pas : ce jeu a un `server.js`, il lui faut Render.

- **Si tu n'as pas encore créé le service** : sur render.com, connecte-toi avec GitHub, puis **New > Web Service**, choisis le dépôt **chat-gp**. Vérifie : Build Command `npm install`, Start Command `npm start`, Instance Type **Free**. Valide et attends la fin du déploiement.
- **Si le service existe déjà** : Render redéploie tout seul après ton Commit sur GitHub. Attends quelques minutes, puis recharge la page du jeu. Si tu vois encore l'ancienne version, supprime le raccourci de l'écran d'accueil et recrée-le depuis Safari (**Partager > Sur l'écran d'accueil**).
- Render te donne une adresse du type `https://chat-gp-xxxx.onrender.com` : c'est elle que tu ouvres dans Safari. Après une pause, le serveur gratuit met environ une minute à se réveiller, c'est normal.

### 3. La clé Euler Stream (si tu en utilises une)

Deux endroits possibles, au choix :

- **Dans le jeu** : Réglages → Connexion TikTok → champ **Clé API Euler Stream**, puis **Connecter**. La clé reste sur ton iPhone et n'est envoyée qu'à ton serveur Render.
- **Dans Render** : onglet **Environment**, variable nommée `EULER_KEY`. Le jeu l'utilise si le champ des Réglages est vide.

**Jamais la clé dans GitHub.** Pour créer ou retrouver ta clé : eulerstream.com.

## Checklist de test hors live

À faire avant tout live, dans l'ordre. Résultat attendu à chaque étape :

1. Ouvre ton adresse Render dans Safari → le jeu s'affiche, grille « Prochaine course ».
2. Bouton **Réglages** → en haut, tu lis **« Chat GP — version sécurisée 2 »**. Sinon, c'est encore l'ancienne version : attends le redéploiement Render et recharge.
3. Écris ton pseudo TikTok (sans le @), colle ta clé Euler si tu en as une, appuie sur **Connecter** → l'état passe à « Connexion en cours », puis « Live pas encore détecté » tant que tu n'es pas en live. C'est normal hors live.
4. Descends jusqu'à **Tests (hors live)** et appuie sur **Pilote normal (MOTO)** → « ✅ Pilote normal : il a rejoint la grille. »
5. Appuie sur **Pseudo interdit (test)** → « 🛡️ Pseudo interdit : recalé, pseudo non affiché. » et, en fermant les Réglages, la bande rouge « Un pilote au pseudo interdit a été recalé. » Aucun pseudo interdit visible nulle part.
6. Appuie sur **Plusieurs pilotes** → « ✅ Plusieurs pilotes : 6/6 sur la grille. »
7. **Passer à l'étape suivante** en haut des Réglages pour démarrer la course, puis rouvre les Réglages et teste **TURBO**, **BOX**, **Cadeau**, **Likes** → chaque bouton répond avec un ✅.
8. **Réinitialiser la manche** → nouvelle grille, compte à rebours reparti.
9. **Circuit suivant** plusieurs fois → le résultat affiche chaque circuit à son tour (Pins, Lac, Dunes, Néon, Volcan, Neige, Port, Jungle, puis ça recommence). Ferme les Réglages pour voir le circuit choisi, son nom est en haut de l'écran. Avec Circuit sur « Chacun son tour », la rotation continue toute seule à chaque manche.
10. **Déconnecter** → l'état affiche « Déconnecté. » **Effacer la clé enregistrée** → le champ clé se vide.

## À chaque live

1. Ouvre le jeu depuis ton adresse Render (laisse-lui une minute pour se réveiller après une pause).
2. Réglages : vérifie le pseudo, appuie sur **Connecter** si besoin.
3. Dans TikTok : **+ > LIVE**, mode jeu mobile (partage d'écran), lance le live.
4. Reviens sur le jeu : l'état doit passer à « Connecté au live ». Active « Ne pas déranger » : tout ce qui s'affiche sur ton iPhone passe à l'antenne.

## Limites honnêtes

- Aucun filtre par liste n'est exhaustif : garde aussi tes **mots-clés bloqués dans TikTok** actifs. Le filtre a été testé hors live (139 variantes de pseudos interdits bloquées sur 139, 102 pseudos normaux libres sur 102), mais la connexion réelle au chat et le comportement en vrai live restent à valider.
- La photo de profil d'un spectateur peut s'afficher à côté de son pseudo : le filtre contrôle le pseudo, pas l'image.
- Le chat est lu avec `tiktok-live-connector`, un outil non officiel : TikTok peut le bloquer ou le casser. Si le jeu affiche souvent « Trop d'essais », vérifie ta clé sur eulerstream.com.
- **Pas de live avant le 25 décembre 2026 à 21 h 25** (fin de la suspension LIVE).

## Retour arrière

Si quelque chose ne va pas, renvoie sur GitHub les 4 fichiers de l'ancien zip `chat-gp-iphone` avec les mêmes noms, puis attends le redéploiement Render.
