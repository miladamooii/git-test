import { ajax } from "../../api/ajax.js";
import api from "../../api/endpoints.js";
import { showLoadingState } from "../../services/loadingState.js";
import { MovieHeader } from "../../components/movie/MovieHeader.js";
import { MoviePosterCard } from "../../components/cards/MoviePosterCard.js";
import { SliderSection } from "../../components/home/SliderSection.js";
import { createSwiper, syncSliderLayout } from "../../utils/swiper.js";

// Home view: hero header + trending, popular and category sliders.
export async function homeRoute() {
  const d = document,
    $main = d.getElementById("main"),
    $fragment = d.createDocumentFragment(),
    hideLoading = showLoadingState("home");

  await ajax({
    url: [api.TRENDING, api.POPULAR, api.GENRES, `${api.POPULAR}&with_genres=28`],
    cbSuccess: async (data) => {
      hideLoading();

      const trendingMovies = data[0].results,
        popularMovies = data[1].results,
        popularActionMovies = data[3].results,
        genres = data[2].genres;

      const $trendingSection = SliderSection({
          title: "Trending today",
          SlidesComponent: MoviePosterCard,
          slidesData: trendingMovies,
          linkExploreAll: "#/trending",
          sliderClass: "trending",
        }),
        $popularSection = SliderSection({
          title: "Popular Movies",
          SlidesComponent: MoviePosterCard,
          slidesData: popularMovies,
          linkExploreAll: "#/popular",
          sliderClass: "movies",
          genreFilter: {
            genres,
            includeAll: true,
            initialGenreId: null,
            initialResults: popularMovies,
            updateTitle: true,
          },
        }),
        $popularCategorySection = SliderSection({
          title: "Browse by category:",
          SlidesComponent: MoviePosterCard,
          slidesData: popularActionMovies,
          sliderClass: "browse-category",
          linkExploreAll: "#/genre/28/Action",
          genreFilter: {
            genres,
            includeAll: false,
            initialGenreId: 28,
            initialResults: popularActionMovies,
          },
        });

      $fragment.appendChild(await MovieHeader(popularMovies[0]));
      $fragment.appendChild($trendingSection);
      $fragment.appendChild($popularSection);
      $fragment.appendChild($popularCategorySection);

      $main.appendChild($fragment);

      createSwiper();
      syncSliderLayout();
    },
  });

  hideLoading();
}
