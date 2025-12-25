import { element } from "./element.js";
import { render } from "./render.js";

let routes = {};
let rootContainer = null;

const router = () => {
  const path = window.location.pathname;

  const PageComponent =
    routes[path] ??
    routes["*"] ??
    (() =>
      element.h1({
        style: "color: red",
        children: "404 - Page Not Found",
      }));

  if (rootContainer && PageComponent) {
    rootContainer.innerHTML = "";
    render(PageComponent(), rootContainer);
  }
};

export const initRouter = (definedRoutes, container) => {
  routes = definedRoutes;
  rootContainer = container;
  window.addEventListener("popstate", router);
  router();
};

export const navigate = (path) => {
  window.history.pushState({}, "", path);
  router();
};
