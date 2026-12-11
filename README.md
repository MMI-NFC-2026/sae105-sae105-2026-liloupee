# SAÉ 105 — Produire un site web

<!-- kit:debut -->
**Kit n° 35** · client « Haute Tension » · charte « Ludique »

- **Ton défi** : micro-interactions — cartes inclinées qui se redressent, étapes numérotées par compteurs (rotate, transition, counter()).
- **Ta maquette** : https://www.figma.com/design/K6Sa2sFkjuj8LkahgXGrYQ
- **Dans ce dépôt** : `CONTENU.md` (les textes des sept pages), `medias/` (les photos), `CREDITS.md` (les crédits à reprendre dans les mentions légales).
<!-- kit:fin -->

## Moi

- **Nom** : Lilou POVEDA
- **Groupe** : Gr A2
- **URL du site** : https://hautetension.netlify.app
- **URL Figma** : https://www.figma.com/design/K6Sa2sFkjuj8LkahgXGrYQ

## Pages

- [Accueil](index.html)
- [La programmation](concerts.html)
- [Les Abeilles Électriques](les-abeilles-electriques.html)
- [Nila](nila.html)
- [La salle](la-salle.html)
- [Contact](contact.html)
- [Mentions légales](mentions-legales.html)
- [Page 404](404.html)

Les pages sont en HTML sémantique. Les images du dossier `medias/` sont fournies en JPEG et limitées à 1 920 px sur leur plus grand côté.
Le système visuel, l’en-tête, la navigation, le pied de page et les pages intérieures sont définis dans `styles.css`. La page d’accueil reprend la palette crème, pêche, violet et jaune de la maquette; sa mise en page s’adapte aux écrans mobiles. Les cartes de concerts s’inclinent légèrement et se redressent au survol ou au focus, et les étapes sont numérotées avec un compteur CSS.
La page « La salle » présente quatre logos dessinés pour les partenaires fictifs et une vidéo Pexels sous-titrée. La page Contact affiche une carte indicative d’OpenStreetMap ; l’adresse exacte n’y est pas repérée. Les crédits et licences sont détaillés dans `CREDITS.md`.

## Lancer le site en local

Ouvrir `index.html` dans un navigateur. Le carrousel de l’accueil fonctionne avec `carousel.js` et peut aussi défiler au toucher ou au clavier. Le formulaire de contact et les filtres restent des interfaces HTML statiques ; ils nécessitent un traitement côté serveur pour fonctionner réellement.

L’adresse publique du site et les coordonnées de l’hébergeur seront ajoutées après la mise en ligne.

Les quatre champs sont obligatoires. Complète l’adresse de ton site dès ta première mise en ligne.
