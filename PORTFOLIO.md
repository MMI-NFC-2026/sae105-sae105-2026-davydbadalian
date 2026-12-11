# Point portfolio — SAÉ 105

## Me positionner sur les quatre apprentissages critiques

| Apprentissage critique | Mon niveau | Ma preuve |
|---|---|---|
| AC14.01 · Exploiter de manière autonome un environnement de développement efficace et productif | 2/5 · fait avec aide | 50 commits sur GitHub, du premier `f7ee10e` au tag `v1` (`9dd8c15`). Aide de l’IA notée dans `NOTES.md` : l. 14 (organiser le CSS et ses commentaires), l. 84 (vérifier mes pages avec la maquette et CONTENU.md). |
| AC14.02 · Produire des pages Web statiques et fluides utilisant un balisage sémantique efficace | 2/5 · fait avec aide | Aide de l’IA notée dans `NOTES.md` : l. 67 (balises des rencontres), l. 70 (fil d’Ariane), l. 75 (vidéo et sous-titres), l. 96 (numéros des étapes), l. 103 (vagues sur iPhone). Et dans `src/css/styles.css` : l. 316 (vagues), l. 482 (cartes cliquables), l. 572 (numéros des étapes), l. 1114 (focus). |
| AC14.03 · Générer des pages Web ou vues à partir de données structurées incluant des interactions simples | 2/5 · fait avec aide | Aide de l’IA notée dans `NOTES.md` l. 59 (JavaScript) et dans `src/js/script.js` l. 27 (visionneuse : l’IA m’a proposé de réunir mes TP 5, TD 3 et TP 3 de R112). |
| AC14.04 · Mettre en ligne une application Web en utilisant une solution d’hébergement standard | 3/5 · fait seul | Site en ligne sur https://sae105.badalian.fr. J’ai publié le site sur Netlify, j’ai ajouté moi-même l’enregistrement CNAME et l’enregistrement TXT de vérification dans la zone DNS d’Infomaniak, puis j’ai ajouté mon domaine dans Netlify avec le certificat HTTPS. |

## Ma trace : la visionneuse de photos

**Situer.** Le vendredi 11 décembre, le client a demandé dans le ticket #3 de pouvoir voir les photos des rencontres en grand. Je l’ai fait sur les fiches rencontre-helene-varenne.html et `club-premiers-romans.html (commit a2f9192).

**Argumenter.** J’ai choisi une fenêtre dialog parce qu’elle est dans le TP 5 de R112 et qu’elle se ferme avec Échap. Pour passer d’une photo à l’autre, j’ai repris les boutons du carrousel du TP 3, et les ancres du TD 3 ouvrent directement la photo touchée. L’IA m’a proposé de réunir ces trois exercices, mais elle ne comprenait pas toujours exactement ma demande, donc j’ai vérifié chaque partie avec le cours. Autrement, je dessinerais d’abord la visionneuse dans Figma avant de la coder, pour ne pas avoir à reprendre la maquette après.

**Composante essentielle.** Ergonomie : la visionneuse rend les photos plus faciles à voir sur un petit écran mobile.
