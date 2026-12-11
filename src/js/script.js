// *** CARROUSEL ***
// Page : /index.html (section « Les prochaines rencontres »)
const carrousel = document.querySelector(".carrousel");
const boutonPrecedent = document.querySelector(".carrousel__bouton--precedent");
const boutonSuivant = document.querySelector(".carrousel__bouton--suivant");

// Largeur de défilement d'un élément
if (carrousel) {
  const premierElement = document.querySelector(".carrousel > li");

  // Scroll au clic sur le bouton précédent
  boutonPrecedent.addEventListener("click", () => {
    const scrollAmount = premierElement.clientWidth;
    carrousel.scrollBy({ left: -scrollAmount });
  });

  // Scroll au clic sur le bouton suivant
  boutonSuivant.addEventListener("click", () => {
    const scrollAmount = premierElement.clientWidth;
    carrousel.scrollBy({ left: scrollAmount });
  });
}

// *** VISIONNEUSE (photo en grand) ***
// Pages : /rencontre-helene-varenne.html et /club-premiers-romans.html
// Code repris de mes TP de R112 : dialog du TP 5, ancres du TD 3, boutons du carrousel du TP 3.
// L’IA (Claude Opus 5.5) m’a proposé de réunir ces trois exercices.
// Prompt : « comment faire la visionneuse du ticket #3 avec ce qu’on a vu en cours ? »
const visionneuse = document.querySelector(".visionneuse");

if (visionneuse) {
  const photos = document.querySelector(".visionneuse__photos");
  const premierePhoto = document.querySelector(".visionneuse__photos > li");
  const liensPhoto = document.querySelectorAll(".fiche__lien, .galerie__lien");
  const boutonPhotoPrecedente = document.querySelector(".visionneuse__bouton--precedent");
  const boutonPhotoSuivante = document.querySelector(".visionneuse__bouton--suivant");
  const boutonFermer = document.querySelector(".visionneuse__fermer");

  // Ouvrir la visionneuse au clic sur une photo (l'ancre #photo-… montre la bonne photo)
  liensPhoto.forEach((lien) => {
    lien.addEventListener("click", () => {
      visionneuse.showModal();
    });
  });

  // Photo précédente (comme le carrousel)
  boutonPhotoPrecedente.addEventListener("click", () => {
    const scrollAmount = premierePhoto.clientWidth;
    photos.scrollBy({ left: -scrollAmount });
  });

  // Photo suivante
  boutonPhotoSuivante.addEventListener("click", () => {
    const scrollAmount = premierePhoto.clientWidth;
    photos.scrollBy({ left: scrollAmount });
  });

  // Fermer la visionneuse : on revient à la fiche, au même endroit
  boutonFermer.addEventListener("click", () => {
    visionneuse.close();
  });
}
