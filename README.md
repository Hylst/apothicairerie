# L'Apothicairerie

Echoppe de potions sous la lune : 33 decouvertes, un grimoire bavard et un chat gardien.

## Ce qu'on y fait

- Toucher les 33 objets de la boutique (potions, bocaux, herbes, atelier) pour remplir le
  registre des decouvertes.
- Lire l'histoire de chaque objet dans le panneau du grimoire.
- Corner les pages du grand livre de recettes et cocher ses formules preferees.

L'introduction ne se rejoue plus a chaque visite. Les 33 decouvertes et les pages cornees sont
gardees dans le stockage local du navigateur. Le bouton `Recommencer` de la barre superieure
(icone ↺) efface la progression et les favoris apres confirmation.

La mise en page est verifiee a 320 et 390 px, l'introduction tient sans bouton coupe sur les
petits ecrans, et les animations sont reduites si le systeme le demande.

## Commandes

```bash
npm ci
npm run dev
npm run build
npx tsc --noEmit
```

Le build mono-fichier est ecrit dans `dist/index.html` et servi sur
https://games.hylst.fr/apothicairerie/.

## Credits

Concu par Geoffroy Streit (Hylst), avec l'assistance d'une intelligence artificielle.
Graphismes generes par IA. Les sons et la musique sont synthetises localement avec Web Audio,
sans fichier ni service externe.

## Licence

AGPL-3.0-or-later. Voir `LICENSE`.
