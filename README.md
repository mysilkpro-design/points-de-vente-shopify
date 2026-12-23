# points-de-vente-shopify

Pages « Où trouver Mysilk » et « Professionnels » du site [mysilk.fr](https://mysilk.fr), et la story Instagram qui les annonce.

- `theme/` : fichiers ajoutés au thème Shopify
  - `sections/mysilk-points-de-vente.liquid` + `templates/page.points-de-vente.json` : la carte et la liste des adresses
  - `sections/mysilk-pro-points.liquid`, `sections/mysilk-pro-formulaire.liquid` + `templates/page.professionnels.json` : la page revendeurs
- `carte/` : tracé de la carte (`npm install`, puis `node generer-carte.mjs`)
- `story/` : les 3 images (1080 x 1920) et leur source (`node generer-story.mjs`, avec Playwright)

## À savoir

- La version en ligne est celle de Shopify. Ce dépôt est une copie : une modification ici ne change pas le site.
- La rue du point D est vide dans `page.points-de-vente.json`. La compléter avant de renvoyer ce fichier vers Shopify.
- La page « Professionnels » utilise aussi la section `mysilk-cercle-ouverture`, qui fait partie du thème et n'est pas copiée ici.
- Deux fichiers du thème ont aussi été modifiés, sans être copiés ici :
  - `sections/custumiserfooter.liquid` : réglage `menu_1_extra`, relié au menu `pied-de-page-pros` dans `footer-group.json`
  - `snippets/mysilk-diagnostic.liquid` : la fenêtre ne s'affiche pas sur ces deux pages
