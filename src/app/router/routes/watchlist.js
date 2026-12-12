import api from "../../api/endpoints.js";
import { getWatchlist } from "../../services/watchlist.js";
import { ResultsSection } from "../../components/results/ResultsSection.js";

// Locally stored watchlist; it never pages, so infinite scroll stays off.
export function watchlistRoute() {
  const d = document,
    $main = d.getElementById("main"),
    $fragment = d.createDocumentFragment(),
    $title = d.querySelector("title"),
    movies = getWatchlist();

  $title.innerText = "My Watchlist - Movie App";

  $fragment.appendChild(
    ResultsSection({
      title: "My Watchlist",
      results: movies,
      classList: ["watchlist-view"],
      totalResults: movies.length,
      emptyMessage: "Your watchlist is empty. Save movies with the bookmark button.",
    })
  );
  $main.appendChild($fragment);

  api.total_pages = -1;
}
