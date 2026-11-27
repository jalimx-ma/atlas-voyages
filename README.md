# Atlas Voyages (démo)

Site Next.js multipage, français, données fictives.

## Indexation

Par défaut le site est en `noindex` (démo). Pour l'ouvrir aux moteurs :
Vercel > Settings > Environment Variables > `INDEXABLE=true`, puis redéployer.
Définir aussi `SITE_URL` si le domaine change (canonicals, sitemap, JSON-LD).

## Robots IA

`robots.txt` autorise tout. Pour refuser l'entraînement des modèles tout en restant cité
dans les réponses IA, ajouter des groupes `Disallow: /` pour GPTBot, ClaudeBot,
Google-Extended et CCBot, sans toucher à OAI-SearchBot, Claude-SearchBot, PerplexityBot.
