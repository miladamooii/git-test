import { ajax } from "../../api/ajax.js";
import api from "../../api/endpoints.js";
import { showLoadingState } from "../../services/loadingState.js";
import { infiniteScroll } from "../../services/infiniteScroll.js";
import { ResultsSection } from "../../components/results/ResultsSection.js";

// Search results, e.g. "#/search?q=pokemon". `keyWord` is the raw value
// taken from the hash; it is decoded for display only.
export async function searchRoute(keyWord) {
  const d = document,
    $main = d.getElementById("main"),
    $fragment = d.createDocumentFragment(),
    $title = d.querySelector("title"),
    hideLoading = showLoadingState("results");

  $title.innerText = "Search - Movie App";

  await ajax({
    url: `${api.SEARCH}${keyWord}`,
    cbSuccess: (data) => {
      hideLoading();

      const $resultsSection = ResultsSection({
        title: `Search For: ${decodeURIComponent(keyWord)}`,
        keyWord: decodeURIComponent(keyWord),
        results: data.results,
        page: data.page,
        searchFormIsActive: true,
        totalResults: data.total_results,
      });

      $fragment.appendChild($resultsSection);
      $main.appendChild($fragment);

      api.total_pages = data.total_pages;
      api.infinite_url = `${api.SEARCH}${keyWord}`;
      infiniteScroll();
    },
  });

  hideLoading();
}
