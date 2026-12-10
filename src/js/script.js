// *** CARROUSEL ***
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
