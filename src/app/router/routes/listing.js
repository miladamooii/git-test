import { ajax } from "../../api/ajax.js";
import api from "../../api/endpoints.js";
import { showLoadingState } from "../../services/loadingState.js";
import { infiniteScroll } from "../../services/infiniteScroll.js";
import { ResultsSection } from "../../components/results/ResultsSection.js";

// Infinite list of movies (trending / popular). Both views differ only in
// the endpoint and the titles they show, so they share one implementation.
function createListingRoute({ url, title }) {
  return async function listingRoute() {
    const d = document,
      $main = d.getElementById("main"),
      $fragment = d.createDocumentFragment(),
      $title = d.querySelector("title"),
      hideLoading = showLoadingState("results");

    $title.innerText = `${title} - Movie App`;

    await ajax({
      url,
      cbSuccess: (data) => {
        hideLoading();

        $fragment.appendChild(
          ResultsSection({
            title,
            results: data.results,
            totalResults: data.total_results,
            searchFormIsActive: false,
          })
        );
        $main.appendChild($fragment);

        api.total_pages = data.total_pages;
        api.infinite_url = url;
        infiniteScroll();
      },
    });

    hideLoading();
  };
}

export const trendingRoute = createListingRoute({
  url: api.TRENDING,
  title: "Trending Today",
});

export const popularRoute = createListingRoute({
  url: api.POPULAR,
  title: "Popular Movies",
});
