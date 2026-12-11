# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette
Kit 35, client Haute Tension, charte Ludique. La maquette Figma est liée dans le README. Les contenus et le périmètre des sept pages ont été repris depuis CONTENU.md.

## Le HTML
Créé les sept pages prévues avec en-têtes et pieds de page cohérents, navigation, fils d’Ariane, titres hiérarchisés, liens explicites, libellés de formulaire et textes alternatifs. Le HTML est livré sans styles pour le jalon du mercredi matin.

## Le CSS
Système de couleurs, polices de repli, échelle typographique et espacements centralisés dans `styles.css`. En-tête, navigation, pied de page et accueil mis en forme avec une mise en page responsive. La maquette Figma demande une connexion ; la palette et la composition sont donc une interprétation de la charte Ludique du kit.

## Le défi de ma charte
Les cartes de concerts s’inclinent légèrement puis se redressent au survol ou au focus clavier. Les étapes de l’accueil sont numérotées avec `counter()`. Les transitions sont désactivées en cas de préférence `prefers-reduced-motion`.

## L’accessibilité
Structure sémantique, lien d’évitement, navigation nommée, fil d’Ariane, `aria-current`, attributs `alt`, contrôles de formulaire associés à leurs libellés et mention explicite des lumières stroboscopiques. Vérifié au clavier : le lien d’évitement apparaît au focus. La mise en page a été testée à 390, 768 et 1 440 px sans débordement horizontal ; un contrôle avec lecteur d’écran reste à faire.

## Le poids des pages
Les onze photos ont été réexportées en JPEG, qualité 88, sans agrandissement. Vérification faite : le plus grand côté de chacune mesure au plus 1 920 px. Une vidéo Pexels de 12 secondes (7,5 Mo) est intégrée avec un sous-titre descriptif ; elle reste plus courte que les deux minutes demandées dans le contenu. La carte OpenStreetMap intégrée est indicative : l’adresse exacte n’a pas pu être géolocalisée, aucun repère précis n’est ajouté. Les crédits figurent dans `CREDITS.md` et les mentions légales.

## Le JavaScript
Un carrousel sans défilement automatique a été ajouté à l’accueil : les boutons précédent/suivant déplacent les cartes, l’état des boutons et le texte de position sont mis à jour, et le défilement tactile reste disponible. Le formulaire et les filtres restent statiques et sont signalés comme tels dans le README.

## L’IA
L'IA m'a aidé pour la partie de jeudi sur les points où je bloquais et je lui ai demandé de verifier mon travail et de corriger ce qu'il n'allait pas.