import { ajax } from "../../api/ajax.js";
import api from "../../api/endpoints.js";
import { showLoadingState } from "../../services/loadingState.js";
import { PersonDescriptionSection } from "../../components/person/PersonDescriptionSection.js";
import { PersonDetailsSection } from "../../components/person/PersonDetailsSection.js";

// Person detail view: biography plus their filmography and photos.
export async function personRoute(personId) {
  const d = document,
    $main = d.getElementById("main"),
    $fragment = d.createDocumentFragment(),
    $title = d.querySelector("title"),
    hideLoading = showLoadingState("details");

  await ajax({
    url: [
      `${api.PERSON}/${personId}`,
      `${api.PERSON}/${personId}/movie_credits?sort_by=popularity.desc`,
      `${api.PERSON}/${personId}/images`,
    ],
    cbSuccess: (data) => {
      hideLoading();

      const biography = data[0],
        movieCredits = data[1],
        images = data[2];

      $title.innerText = `${biography.name} - Movie App`;

      const $personDescriptionSection = PersonDescriptionSection(biography),
        $personDetailsSection = PersonDetailsSection({ movieCredits, images });

      $fragment.appendChild($personDescriptionSection);
      $fragment.appendChild($personDetailsSection);
      $main.appendChild($fragment);

      api.total_pages = -1;
    },
  });

  hideLoading();
}
