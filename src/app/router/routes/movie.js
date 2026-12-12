import { ajax } from "../../api/ajax.js";
import api from "../../api/endpoints.js";
import { showLoadingState } from "../../services/loadingState.js";
import { MovieHeader } from "../../components/movie/MovieHeader.js";
import { MovieDetailsSection } from "../../components/movie/MovieDetailsSection.js";
import { MoviePosterCard } from "../../components/cards/MoviePosterCard.js";
import { SliderSection } from "../../components/home/SliderSection.js";
import { createSwiper, syncSliderLayout } from "../../utils/swiper.js";

// Movie detail view: header, tabs (overview/videos/photos) and similar movies.
export async function movieRoute(movieId) {
  const d = document,
    $main = d.getElementById("main"),
    $fragment = d.createDocumentFragment(),
    $title = d.querySelector("title"),
    hideLoading = showLoadingState("details");

  await ajax({
    url: [
      `${api.MOVIE}/${movieId}${api.appendVideosImagesCast}`,
      `${api.MOVIE}/${movieId}/similar`,
    ],
    cbSuccess: async (data) => {
      hideLoading();

      const currentMovie = data[0],
        similarMovies = data[1].results;

      const $movieDetailsSection = MovieDetailsSection(currentMovie);

      $title.innerText = `${currentMovie.title} - Movie App`;
      $fragment.appendChild(await MovieHeader(currentMovie));
      $fragment.appendChild($movieDetailsSection);

      if (similarMovies.length > 0) {
        const $moreLikeThisSection = SliderSection({
          title: "More Like This",
          SlidesComponent: MoviePosterCard,
          slidesData: similarMovies,
          sliderClass: "more-like-this",
        });
        $fragment.appendChild($moreLikeThisSection);
      }

      $main.appendChild($fragment);

      createSwiper();
      syncSliderLayout();
    },
  });

  hideLoading();
}
