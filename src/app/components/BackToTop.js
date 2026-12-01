import { jumpTo } from "../helpers/scroll_restoration.js";

const VISIBILITY_THRESHOLD = 500;

// Mounted once on document.body (outside #root) so it survives every
// route rebuild. Idempotent: safe to call on each App run.
export function mountBackToTop() {
     if(document.querySelector(".back-to-top")) return;

     const $styles = document.getElementById("dynamic-styles"),
          reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)"),
          $button = document.createElement("button");

     $button.type = "button";
     $button.className = "back-to-top";
     $button.setAttribute("aria-label", "Back to top");
     $button.title = "Back to top";
     $button.innerHTML = `
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
               <path d="M12 19V5"></path>
               <path d="M5 12l7-7 7 7"></path>
          </svg>
     `;

     if($styles) {
          $styles.insertAdjacentHTML("beforeend", `
               .back-to-top {
                    position: fixed;
                    right: 1rem;
                    bottom: 4rem;
                    z-index: 6;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 2.75rem;
                    height: 2.75rem;
                    padding: 0;
                    border: none;
                    border-radius: 50%;
                    background-color: #202124;
                    color: #fff;
                    cursor: pointer;
                    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
                    opacity: 0;
                    visibility: hidden;
                    transform: translateY(0.5rem);
                    transition: opacity 0.2s, transform 0.2s, visibility 0.2s;
               }

               .back-to-top--visible {
                    opacity: 1;
                    visibility: visible;
                    transform: translateY(0);
               }

               .back-to-top:hover {
                    background-color: #2d2e31;
               }

               .back-to-top:focus-visible {
                    outline: 2px solid #2196f3;
                    outline-offset: 2px;
               }

               @media (min-width: 1024px) {
                    .back-to-top {
                         bottom: 1.5rem;
                    }
               }

               @media (prefers-reduced-motion: reduce) {
                    .back-to-top {
                         transition: none;
                    }
               }
          `);
     }

     let frameRequested = false;

     function updateVisibility() {
          frameRequested = false;

          const offset = window.scrollY || document.documentElement.scrollTop || 0;

          $button.classList.toggle("back-to-top--visible", offset > VISIBILITY_THRESHOLD);
     }

     window.addEventListener("scroll", () => {
          if(frameRequested) return;
          frameRequested = true;
          requestAnimationFrame(updateVisibility);
     }, { passive: true });

     $button.addEventListener("click", () => {
          if(reducedMotion.matches) jumpTo(0);
          else window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
     });

     document.body.appendChild($button);
     updateVisibility();
}
