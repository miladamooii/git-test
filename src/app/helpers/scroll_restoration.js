import api from "./TMDb-api.js";
import { requestRestore } from "./infinite_scroll.js";

const positions = new Map();
let activeHash = location.hash;

function currentOffset() {
     return window.scrollY || document.documentElement.scrollTop || 0;
}

function canReach(offset) {
     const { scrollHeight, clientHeight } = document.documentElement;

     return scrollHeight - clientHeight >= offset;
}

export function jumpTo(offset) {
     try {
          window.scrollTo({ top: offset, left: 0, behavior: "instant" });
     } catch (error) {
          window.scrollTo(0, offset);
     }
}

// Saves the position of the route being left. This listener is registered
// before App's own hashchange listener, so the old content and scroll
// position are still intact when it runs.
export function initScrollRestoration() {
     window.addEventListener("hashchange", () => {
          positions.set(activeHash, {
               offset: currentOffset(),
               page: api.page
          });
          activeHash = location.hash;
     });
}

export function restoreScroll() {
     const saved = positions.get(location.hash),
          offset = saved ? saved.offset : 0;

     jumpTo(offset);

     // Deep infinite-scroll lists only render their first page on return, so
     // ask the infinite scroll helper to keep loading until the saved spot fits.
     if(saved && offset > 0 && document.querySelector(".results__items") && !canReach(offset))
          requestRestore(offset, saved.page, jumpTo);
}
