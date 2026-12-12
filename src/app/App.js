import { Loader } from "./components/ui/Loader.js";
import { Router } from "./router/Router.js";
import { Nav } from "./components/layout/Nav.js";
import { Main } from "./components/layout/Main.js";
import { Footer } from "./components/layout/Footer.js";
import { mountBackToTop } from "./components/layout/BackToTop.js";

export function App() {
  const $root = document.getElementById("root");

  $root.innerHTML = "";

  $root.appendChild(Loader());
  $root.appendChild(Nav());
  $root.appendChild(Main());
  $root.appendChild(Footer());
  Router();

  // Lives on document.body so it survives every #root rebuild.
  mountBackToTop();
}
