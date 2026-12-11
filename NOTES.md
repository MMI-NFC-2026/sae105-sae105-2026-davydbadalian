# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette
J’ai d’abord ajouté « Mentions légales » dans le menu, puis je l’ai enlevé du menu de la maquette et du site : ce lien reste seulement dans le pied de page. Le menu a maintenant 4 liens.
## Le HTML
J’ai vérifié toutes les pages avec les validateurs du W3C.
J’ai fait le fil d’Ariane et je l’ai ajouté sur toutes les pages, sauf l’accueil et la page 404. L’IA l’a remplacé sur toutes les pages.

Les listes Type, Mois et Objet étaient faites avec `details` et des boutons radio : le choix ne s’affichait pas dans le champ. Je les ai remplacées par des `select` avec un `label`, comme dans le cours. Le choix est maintenant visible, et sur téléphone la liste s’ouvre avec le menu du téléphone.
## Le CSS

L’IA m’a aidé à bien organiser le CSS et à ajouter des commentaires pour comprendre à quoi sert chaque partie.


 **Le menu popover :** pour le menu mobile, j’ai utilisé les attributs `popover` et `popovertarget`, sans JavaScript. Le bouton ☰ ouvre le menu, le bouton ✕ le ferme

Sources : le cours R111 (partie 03 « Formulaires et interactions natives » : « popover + popovertarget (menu mobile !) »), le TD 2 de R112 « Menu POPOVER pour mobile », et la page MDN 

Pour le pied de page, j’ai ajouté des classes BEM, l’icône du logo et deux div pour regrouper les lignes comme dans la maquette. L’IA a remplacé ce pied de page sur toutes les pages.

Dans le carrousel, la troisième carte était plus petite, parce que son titre tient sur une ligne. J’ai enlevé `align-items: start` et ajouté `display: flex` sur les `li` : toutes les cartes ont maintenant la même hauteur. J’ai fait la même chose dans Figma (hauteur « Fill » au lieu de « Hug »).
## Le défi de ma charte
Pour le défi « formes organiques », j’ai fait des images en arche (border-radius avec 4 valeurs : grand en haut, petit en bas) et des coins asymétriques sur les cartes, les filtres, les infos et la vidéo. Toutes les valeurs viennent des variables de la maquette. Les séparateurs ondulés  en SVG.

## L’accessibilité
Chaque page a `lang="fr"`, un `title` et des titres dans l’ordre (h1, h2, h3). Les navigations ont un `aria-label` et les boutons avec seulement une icône aussi.
Dans le formulaire, chaque champ a un `label` et l’aide est liée avec `aria-describedby`.
Pour les personnes qui ont activé « réduire les animations », les animations et le défilement doux sont coupés (prefers-reduced-motion), aussi pour les boutons du carrousel.
La vidéo a des sous-titres (track)
Les photos ont un alt qui décrit l’image ; les icônes décoratives ont alt=""
Les boutons et les champs font au moins 48 × 48 px.
J’ai ajouté un style :focus-visible pour tout le site : un contour de la couleur du texte, avec un petit espace. Sur le pied de page sombre, le contour est clair. Comme ça, on voit toujours où on est avec la touche Tab.
Dans le menu, la page courante n’est pas signalée que par la couleur : elle est aussi soulignée par un trait arrondi, comme le demande la note de la maquette. aria-current="page" l’annonce aux lecteurs d’écran.

Toute la carte est cliquable : le lien du titre couvre toute la carte, on peut toucher la photo ou les infos.

## Le poids des pages
Les photos sont en WebP et pèsent toutes moins de 200 Ko. Les logos et les icônes sont en SVG.
Poids de chaque page (HTML, CSS, JS, polices et images) :

| Page | Poids |
|---|---|
| Accueil | 234 Ko |
| Les rencontres | 263 Ko |
| Rencontre avec Hélène Varenne | 195 Ko |
| Club premiers romans | 187 Ko |
| La librairie | 149 Ko + la vidéo (1,7 Mo) |
| Contact | 109 Ko |
| Mentions légales | 84 Ko |
| Page 404 | 84 Ko |

La page la plus lourde est La librairie, à cause de la vidéo. J’ai choisi la version la plus légère sur Pexels (1,7 Mo).

## Le JavaScript

Pour les boutons du carrousel, j’ai repris le code de mon TP 3 de R112, mais j’ai enlevé behavior: "smooth" dans scrollBy. Avec cette option, le défilement était toujours animé, même pour les personnes qui ont activé « réduire les animations » sur leur téléphone. Maintenant, c’est le CSS qui gère l’animation : scroll-behavior: smooth, et auto dans @media (prefers-reduced-motion: reduce). 
L’IA m’a expliqué ce problème.


## L’IA
Qu’est-ce que « Effort » dans Squoosh ?	
Le temps de compression : il ne change pas la qualité, seulement un peu le poids.	


Ma question : quelles balises HTML utiliser pour les rencontres ?

Ce que j’ai retenu : chaque rencontre est un bloc article dans une liste ul. Dedans, il y a le titre, la date avec time et la description. Pour les étapes, j’utilise une liste numérotée ol, parce que les étapes suivent un ordre.
Ma question : Comment montrer le chemin vers une page du site ?

Ce que j’ai retenu : Le fil d’Ariane montre dans quelle partie du site je me trouve. Par exemple : « Accueil → Rencontres → Rencontre avec un auteur ». Les pages précédentes sont des liens, et la page actuellement ouverte est du texte. Pour cela, on utilise nav et une liste ol.


**Ma question :** comment mettre une vidéo avec des sous-titres ? Les balises `video`, `source` et `track` ne sont pas dans le cours.

**Ce que j’ai retenu :** `video` affiche le lecteur (avec `controls` pour les boutons lecture et volume). `source` indique le fichier vidéo et son format. `track` ajoute les sous-titres : un fichier `.vtt`, avec `kind="subtitles"`, la langue `srclang="fr"` et un nom `label`. Dans le cours, il y a seulement la règle CSS `img, video { max-width: 100%; height: auto; }`.




**Ma question :** est-ce que mon site correspond bien à ma maquette et au contenu demandé ?

**Ce que j’ai retenu :** j’ai envoyé toutes mes pages HTML à l’IA pour les vérifier et les comparer avec ma maquette Figma et le fichier CONTENU.md. Elle a trouvé des erreurs, que j’ai corrigées avec son aide :
- dans la maquette Figma, le lien « Mentions légales » manquait dans le menu : je l’ai ajouté, puis je l’ai enlevé, car ce lien a sa place dans le pied de page ;
- dans le HTML, le lien « Accueil » manquait dans le menu : je l’ai ajouté sur chaque page ;
- une balise `section` n’était pas fermée et une ligne était en trop dans la page Hélène Varenne : je les ai corrigées.

Maintenant, la maquette et le site ont le même menu de 4 liens et les mêmes textes. « Mentions légales » est seulement dans le pied de page.

**Ce que j’ai vérifié moi-même :** le menu dans Figma, le menu des 8 pages HTML, les textes de CONTENU.md et validator.w3.org.


J’ai utilisé l’IA pour remplir l’en-tête et le pied de page. J’ai vérifié toutes les informations qu’elle m’a données avec le cours afin de respecter les consignes.

**Ma question :** comment enlever le point après les numéros des étapes « 1. ?

**Ce que j’ai retenu :** le point est ajouté par le navigateur. Je garde la liste ol, car les étapes ont un ordre. En CSS, j’utilise ::marker avec content: counter(list-item) pour afficher le numéro sans point. ::marker n’est pas dans le cours.

**Ce que j’ai vérifié :** sur le téléphone, les étapes affichent « 1 », « 2 », « 3 » sans point.


**Les vagues sur iPhone :** un trait clair apparaissait sous les vagues. Le composant Figma avait un fond sous la vague, et sur un écran plus large les blocs ne tombent pas sur des pixels entiers. J’ai séparé le fond de la vague dans Figma, j’ai exporté le SVG à nouveau et j’ai ajouté une marge négative de 1 px. L’IA m’a expliqué la cause. Le trait a disparu.



Je n’ai pas trouvé sur Pexels de vidéo de rencontre d’auteur avec du son. Les sous-titres sont donc générés par l’IA : ces paroles sont inventées. La personne dans la vidéo ne les a pas dites.


**Ma question :** où va le formulaire de contact quand on l’envoie, et comment le faire marcher sur Netlify ?

**Ce que j’ai retenu :** un site statique ne reçoit rien. Le cours propose un hébergement qui traite le formulaire. L’IA (Claude Opus 5.5) m’a proposé d’ajouter data-netlify="true" sur la balise form de contact.html. Cet attribut n’est pas dans le cours, il vient de la documentation de Netlify.

**Ce que j’ai vérifié :** j’ai lu la documentation de Netlify (docs.netlify.com/manage/forms/setup) et j’ai activé la détection des formulaires. Sur le site en ligne, Netlify a bien reconnu le formulaire « contact ». Les messages arrivent dans l’onglet Forms de Netlify.