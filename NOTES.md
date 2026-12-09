# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

## Le HTML
Qu’est-ce que « Effort » dans Squoosh ?
Le temps de compression : il ne change pas la qualité, seulement un peu le poids.	
## Le CSS

## Le défi de ma charte

## L’accessibilité

## Le poids des pages

## Le JavaScript

## L’IA
Qu’est-ce que « Effort » dans Squoosh ?	
Le temps de compression : il ne change pas la qualité, seulement un peu le poids.	


Ma question : quelles balises HTML utiliser pour les rencontres ?

Ce que j’ai retenu : chaque rencontre est un bloc article dans une liste ul. Dedans, il y a le titre, la date avec time et la description. Pour les étapes, j’utilise une liste numérotée ol, parce que les étapes suivent un ordre.
Ma question : Comment montrer le chemin vers une page du site ?

Ce que j’ai retenu : Le fil d’Ariane montre dans quelle partie du site je me trouve. Par exemple : « Accueil → Rencontres → Rencontre avec un auteur ». Les pages précédentes sont des liens, et la page actuellement ouverte est du texte. Pour cela, on utilise nav et une liste ol.


**Ma question :** comment mettre une vidéo avec des sous-titres ? Les balises `video`, `source` et `track` ne sont pas dans le cours.

**Ce que j’ai retenu :** `video` affiche le lecteur (avec `controls` pour les boutons lecture et volume). `source` indique le fichier vidéo et son format. `track` ajoute les sous-titres : un fichier `.vtt`, avec `kind="subtitles"`, la langue `srclang="fr"` et un nom `label`. Dans le cours, il y a seulement la règle CSS `img, video { max-width: 100%; height: auto; }`.