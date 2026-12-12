import "swiper/swiper-bundle.css";
import "./app/styles/swiper-customization.css";
import "./app/styles/reset.css";
import "./app/styles/main.css";

import { App } from "./app/App.js";
import { initWatchlist } from "./app/services/watchlist.js";
import { initScrollRestoration } from "./app/services/scrollRestoration.js";

initWatchlist();

// Registered before App's own hashchange listener so the outgoing route's
// scroll position is captured while its content is still in the DOM.
initScrollRestoration();

document.addEventListener("DOMContentLoaded", App);
window.addEventListener("hashchange", App);
