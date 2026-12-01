import 'swiper/swiper-bundle.css';
import Swiper, { Navigation, Pagination } from 'swiper/core';
Swiper.use([Navigation, Pagination]);
import swiperCustomization from "./app/assets/styles/swiper_customization.css";

import starFill from "./app/assets/resources/star-fill.png";
import starFrame from "./app/assets/resources/star-frame.png";

import resetStyles from "./app/assets/styles/reset.css";
import mainStyles from "./app/assets/styles/main.css";

import { App } from "./app/App.js";
import { initWatchlist } from "./app/helpers/watchlist.js";
import { initScrollRestoration } from "./app/helpers/scroll_restoration.js";

initWatchlist();

// Registered before App's own hashchange listener so the outgoing route's
// scroll position is captured while its content is still in the DOM.
initScrollRestoration();

document.addEventListener("DOMContentLoaded", App);
window.addEventListener("hashchange", App);

function login() {
  return true;
}
