import { useSyncExternalStore } from "react";

export type Route =
  | { page: "home" }
  | { page: "lesson"; id: string }
  | { page: "cert"; id: string }
  | { page: "selftest" };

function parse(): Route {
  const h = location.hash.replace(/^#\/?/, "");
  const [page, id] = h.split("/");
  if (page === "lesson" && id) return { page: "lesson", id };
  if (page === "cert" && id) return { page: "cert", id };
  if (page === "selftest") return { page: "selftest" };
  return { page: "home" };
}

let current = parse();
let currentHash = location.hash;
window.addEventListener("hashchange", () => {
  current = parse();
  currentHash = location.hash;
  window.scrollTo(0, 0);
});

export function useRoute(): Route {
  useSyncExternalStore(
    (l) => {
      window.addEventListener("hashchange", l);
      return () => window.removeEventListener("hashchange", l);
    },
    () => currentHash,
  );
  return current;
}

export function go(path: string) {
  location.hash = "#/" + path;
}
