import Swiper, { Navigation, Pagination } from "swiper/core";

Swiper.use([Navigation, Pagination]);

const SWIPER_OPTIONS = {
  slidesPerView: 1,
  spaceBetween: 7,
  breakpoints: {
    320: { slidesPerView: 2, spaceBetween: 7 },
    480: { slidesPerView: 3, spaceBetween: 7 },
    640: { slidesPerView: 4, spaceBetween: 7 },
    1024: { slidesPerView: 5, spaceBetween: 7 },
  },
  pagination: { el: ".swiper-pagination", clickable: true },
  navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
};

// Every page renders the same ".swiper-container" markup, so the options
// live here instead of being repeated by each route.
export function createSwiper() {
  return new Swiper(".swiper-container", SWIPER_OPTIONS);
}

function getCardImage() {
  return document.querySelector(".card img");
}

function fitSliderArrows() {
  const $image = getCardImage();
  if (!$image) return;

  const cardImageHeight = $image.offsetHeight;

  document
    .querySelectorAll(".swiper-button")
    .forEach((button) => (button.style.height = `${cardImageHeight}px`));
}

function fitExploreAllCard() {
  const $image = getCardImage();
  if (!$image) return;

  const cardImageHeight = $image.offsetHeight,
    cardImageWidth = $image.offsetWidth;

  document.querySelectorAll(".swiper-slide.explore-all").forEach((slide) => {
    const $link = slide.querySelector("a");

    if ($link) {
      $link.style.height = `${cardImageHeight}px`;
      $link.style.width = `${cardImageWidth}px`;
    }
    slide.style.height = `${cardImageHeight}px`;
  });
}

// The card image defines the height of the arrows and of the "explore all"
// card, so the slider is measured again once each image has loaded.
function fitWhenImageIsLoaded(selector) {
  const $section = document.querySelector(`.${selector}`);

  // The slider's section left the page (route changed) - stop polling.
  if (!$section) return;

  const $image = $section.querySelector(".card img");

  if ($image && $image.complete && $image.naturalHeight !== 0) {
    fitSliderArrows();
    fitExploreAllCard();
  } else {
    setTimeout(() => fitWhenImageIsLoaded(selector), 500);
  }
}

let resizeTimer = null;

function fitOnResize() {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    fitSliderArrows();
    fitExploreAllCard();
  }, 100);
}

// Called once per route: measures the sliders of the current view and keeps
// them fitted while the window resizes (the listener is bound only once).
export function syncSliderLayout() {
  window.addEventListener("resize", fitOnResize);

  document
    .querySelectorAll(".slider-section")
    .forEach((section) => fitWhenImageIsLoaded(section.classList[1]));
}
