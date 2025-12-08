// On cible les éléments à modifier
const toggle = document.querySelector(".menu-btn");
const nav = document.querySelector(".menu");
const logo = document.querySelector(".header__logo");
const page = document.body;

// Vérifier si les éléments existent avant d'ajouter l'événement
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const isOpen = toggle.ariaExpanded === "true";
    const isClosed = !isOpen;

    // Mise à jour des attributs ARIA pour accessibilité
    toggle.ariaExpanded = isClosed;
    nav.hidden = isOpen;
    logo.classList.toggle("header__logo--extend", isClosed);
    page.classList.toggle("u-noscroll", isClosed);
  });
}

/**
 * Carousel minimal — BEM + JS moderne
 * - Pas d'IDs : uniquement des classes BEM
 * - const/let, fonctions fléchées, helpers purs, ResizeObserver
 */

// Raccourci utilitaire
// const $ = (sel, root = document) => root.querySelector(sel);

// // Bloc: carousel
// const carousel = $(".carousel");
// const track = $(".carousel__track", carousel);
// const slides = Array.from(track.children);
// const prevBtn = $(".carousel__button--prev", carousel);
// const nextBtn = $(".carousel__button--next", carousel);

// // Largeur d'une slide
// let slideW = slides[0].getBoundingClientRect().width;

// // Observe les changements de layout/viewport pour tenir à jour la largeur
// const ro = new ResizeObserver(() => {
//   slideW = slides[0].getBoundingClientRect().width;
//   scrollToIndex(currentIndex()); // recale proprement
// });
// ro.observe(track);

// // Helpers
// const maxIndex = slides.length - 1;
// const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
// const currentIndex = () => Math.round(track.scrollLeft / slideW);
// const scrollToIndex = (i) =>
//   track.scrollTo({ left: clamp(i, 0, maxIndex) * slideW, behavior: "smooth" });

// const updateUI = () => {
//   const i = currentIndex();
//   prevBtn.disabled = i <= 0;
//   nextBtn.disabled = i >= maxIndex;
// };

// // Événements
// prevBtn.addEventListener("click", () => scrollToIndex(currentIndex() - 1));
// nextBtn.addEventListener("click", () => scrollToIndex(currentIndex() + 1));

// // Navigation clavier : le track devient focalisable
// track.tabIndex = 0;
// track.addEventListener("keydown", (e) => {
//   if (e.key === "ArrowLeft") {
//     e.preventDefault();
//     prevBtn.click();
//   }
//   if (e.key === "ArrowRight") {
//     e.preventDefault();
//     nextBtn.click();
//   }
// });

// // Pendant le scroll (touch/drag), l'UI suit
// track.addEventListener("scroll", () => requestAnimationFrame(updateUI), {
//   passive: true,
// });
// window.addEventListener("resize", updateUI);

// // Init
// updateUI();

// ==========================
// Carousel — version débutant
// ==========================
// Objectif : garder les mêmes fonctionnalités mais
// avec un JS le plus simple possible.

// 1) Récupération des éléments dans la page
const carousel = document.querySelector(".carousel");
const track = carousel.querySelector(".carousel__track");
const slides = Array.from(track.children); // liste des slides
const btnPrev = carousel.querySelector(".carousel__button--prev");
const btnNext = carousel.querySelector(".carousel__button--next");

// 2) Fonctions utiles (simples et lisibles)

// largeur de la slide visible (utile si la fenêtre est redimensionnée)
function getSlideWidth() {
  // on prend la première slide comme référence
  return slides[0].getBoundingClientRect().width;
}

// retourne l'index de la slide actuellement la plus proche
function getCurrentIndex() {
  const w = getSlideWidth();
  return Math.round(track.scrollLeft / w);
}

// fait défiler jusqu'à la slide d'index donné
function scrollToIndex(index) {
  const w = getSlideWidth();
  // borne l'index pour éviter de dépasser
  if (index < 0) index = 0;
  if (index > slides.length - 1) index = slides.length - 1;
  track.scrollTo({ left: index * w, behavior: "smooth" });
}

// active/désactive les boutons au bon moment
function updateButtons() {
  const i = getCurrentIndex();
  btnPrev.disabled = i === 0;
  btnNext.disabled = i === slides.length - 1;
}

// 3) Événements (click, clavier, scroll, resize)

// Boutons précédent/suivant
btnPrev.addEventListener("click", function () {
  const i = getCurrentIndex();
  scrollToIndex(i - 1);
});

btnNext.addEventListener("click", function () {
  const i = getCurrentIndex();
  scrollToIndex(i + 1);
});

// Navigation au clavier (quand le track a le focus)
track.tabIndex = 0; // rend le conteneur focalisable au clavier
track.addEventListener("keydown", function (e) {
  if (e.key === "ArrowLeft") {
    e.preventDefault();
    btnPrev.click();
  }
  if (e.key === "ArrowRight") {
    e.preventDefault();
    btnNext.click();
  }
});

// Quand on fait défiler (au doigt/souris), on met à jour l'état des boutons
track.addEventListener("scroll", updateButtons);

// Si la fenêtre change de taille, on recalcule l'état
window.addEventListener("resize", updateButtons);

// 4) Initialisation
updateButtons();
