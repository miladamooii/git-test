import api from "../api/endpoints.js";
import { resetInfiniteScroll } from "../services/infiniteScroll.js";
import { getWatchlist, syncWatchlistUI } from "../services/watchlist.js";
import { restoreScroll } from "../services/scrollRestoration.js";
import { SearchForm } from "../components/search/SearchForm.js";

import { homeRoute } from "./routes/home.js";
import { movieRoute } from "./routes/movie.js";
import { genreRoute } from "./routes/genre.js";
import { personRoute } from "./routes/person.js";
import { trendingRoute, popularRoute } from "./routes/listing.js";
import { watchlistRoute } from "./routes/watchlist.js";
import { searchRoute } from "./routes/search.js";
import { notFoundRoute } from "./routes/notFound.js";

const MOVIE_VIEW = /#\/movie\/[0-9]+\/[a-z0-9-]+/;
const PERSON_VIEW = /#\/person\/[0-9]+\/[a-z0-9-]+/;
const GENRE_VIEW = /#\/genre\/[0-9]+\/[A-Za-z0-9-]+/;
const TRENDING_VIEW = /#\/trending/;
const POPULAR_VIEW = /#\/popular/;
const WATCHLIST_VIEW = /#\/watchlist/;
const SEARCH_VIEW = /#\/search\?q\=[A-Za-z0-9-#!%]+/;

// First match wins. Routes receive the raw hash and pull out what they need.
const routes = [
  { match: (hash) => !hash || hash === "#/", view: () => homeRoute() },
  { match: (hash) => MOVIE_VIEW.test(hash), view: (hash) => movieRoute(idFrom(hash)) },
  { match: (hash) => GENRE_VIEW.test(hash), view: (hash) => genreRoute(idFrom(hash)) },
  { match: (hash) => PERSON_VIEW.test(hash), view: (hash) => personRoute(idFrom(hash)) },
  { match: (hash) => TRENDING_VIEW.test(hash), view: () => trendingRoute() },
  { match: (hash) => POPULAR_VIEW.test(hash), view: () => popularRoute() },
  { match: (hash) => WATCHLIST_VIEW.test(hash), view: () => watchlistRoute() },
  {
    match: (hash) => SEARCH_VIEW.test(hash),
    view: (hash) => searchRoute(hash.slice(hash.indexOf("?q=") + 3)),
  },
];

// "#/movie/527774/raya-and-the-last-dragon" -> "527774"
function idFrom(hash) {
  return hash.split("/")[2];
}

export async function Router() {
  const d = document,
    $main = d.getElementById("main"),
    $title = d.querySelector("title");

  api.page = 1;
  resetInfiniteScroll();

  $main.appendChild(SearchForm());
  $title.innerText = "Movie App";

  const { hash } = location,
    route = routes.find(({ match }) => match(hash));

  if (route) await route.view(hash);
  else await notFoundRoute();

  syncWatchlistUI();
  d.querySelector(".loader-container").style.display = "none";
  restoreScroll();
}
