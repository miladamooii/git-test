import { ajax } from "../../api/ajax.js";
import api from "../../api/endpoints.js";
import knownGenres from "../../api/genres.js";
import { showLoadingState } from "../../services/loadingState.js";
import { ResultsSection } from "../../components/results/ResultsSection.js";
import { PageNotFound } from "../../components/ui/PageNotFound.js";
import { infiniteScroll } from "../../services/infiniteScroll.js";

// Movies of a single genre, e.g. "#/genre/28/Action".
export async function genreRoute(genreId) {
  const d = document,
    $main = d.getElementById("main"),
    $fragment = d.createDocumentFragment(),
    $title = d.querySelector("title"),
    genre = knownGenres.find((candidate) => candidate.id == genreId);

  if (!genre) {
    $title.innerText = "Genre not found - Movie App";
    $main.appendChild(
      PageNotFound({
        title: "Genre not found",
        message: "This genre doesn't exist or is no longer available.",
        backHome: true,
      })
    );
    d.querySelector(".loader-container").style.display = "none";
    return;
  }

  const hideLoading = showLoadingState("results");
  $title.innerText = `${genre.name} - Movie App`;

  await ajax({
    url: `${api.POPULAR}${api.withGenres}${genreId}`,
    cbSuccess: (data) => {
      hideLoading();

      const $resultsSection = ResultsSection({
        title: `Movie Genre: ${decodeURIComponent(genre.name)}`,
        results: data.results,
        page: data.page,
        searchFormIsActive: false,
        totalResults: data.total_results,
      });

      $fragment.appendChild($resultsSection);
      $main.appendChild($fragment);

      api.total_pages = data.total_pages;
      api.infinite_url = `${api.POPULAR}${api.withGenres}${genreId}`;
      infiniteScroll();
    },
  });

  hideLoading();
}
