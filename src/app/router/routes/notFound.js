import { PageNotFound } from "../../components/ui/PageNotFound.js";

// Anything that does not match a known route.
export function notFoundRoute() {
  const d = document,
    $main = d.getElementById("main"),
    $title = d.querySelector("title");

  $title.innerText = "This page could not be found - Movie App";

  $main.appendChild(
    PageNotFound({
      title: "This page could not be found",
      message:
        "Looks like you've followed a broken link or entered a URL that doesn't exist on this site.",
      backHome: true,
    })
  );
}
