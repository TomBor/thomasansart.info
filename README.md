# thomasansart.info

Portfolio de Thomas Ansart : cartographie et datavisualisation. Site statique construit avec [SvelteKit](https://svelte.dev/docs/kit) et déployé par Vercel à chaque mise à jour de la branche `main`.

## Développer

Il faut Node ≥ 22.17 et [pnpm](https://pnpm.io/fr/).

```bash
pnpm install
pnpm dev      # serveur de développement
pnpm build    # site statique dans build/
pnpm preview  # aperçu du site construit
pnpm check    # vérification des types
pnpm lint     # mise en forme et règles ESLint
pnpm format   # mise en forme automatique
```

## Ajouter un projet

1. Déposer ses images (jpg, png ou avif) dans `src/img/projects`. Les formats et tailles pour le web sont générés à la compilation.
2. Écrire sa présentation en Markdown dans `src/md/<id>.md`.
3. Le déclarer dans `src/lib/server/projects.js` : titre, dates, catégories, vignette et galerie.

La page `/<id>`, le plan du site et les filtres de l'accueil se mettent à jour tout seuls.

## Image de partage

`static/social.jpg` (1200 × 630 px) est une capture de la page d'accueil, à refaire quand les premiers projets changent.
