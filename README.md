# Chat GP sur iPhone

Une course de motos que le chat de ton live TikTok pilote.

## Mise en ligne (une seule fois, depuis Safari)

1. Sur github.com, crée un dépôt nommé `chat-gp`, puis **Add file > Upload files** et envoie `index.html`, `server.js`, `package.json` et `README.md`.
2. Sur render.com, connecte-toi avec GitHub, puis **New > Web Service** et choisis le dépôt `chat-gp`.
3. Vérifie ces réglages : Build Command `npm install`, Start Command `npm start`, Instance Type **Free**. Valide.
4. Render te donne une adresse du type `https://chat-gp-xxxx.onrender.com`. Ouvre-la dans Safari, puis **Partager > Sur l’écran d’accueil** pour jouer en plein écran.

## À chaque live

1. Ouvre le jeu. Après une pause, le serveur gratuit met environ une minute à se réveiller.
2. Dans **Réglages**, écris ton pseudo TikTok.
3. Dans TikTok : **+ > LIVE**, choisis le mode jeu mobile (partage d’écran) et lance le live.
4. Reviens sur le jeu et laisse-le à l’écran. Il se relie au chat en 30 secondes environ.

Active « Ne pas déranger » : tout ce qui s’affiche sur ton iPhone passe à l’antenne.

## Bon à savoir

Le chat est lu avec `tiktok-live-connector`, un outil non officiel : TikTok peut le bloquer ou le casser. Si le jeu affiche souvent « Trop d’essais », crée une clé sur eulerstream.com et ajoute-la dans Render, onglet **Environment**, sous le nom `EULER_KEY`. Ne mets jamais cette clé dans GitHub.
