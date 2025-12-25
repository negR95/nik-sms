import { initRouter } from "./framework/router.js";
import { routes } from "./pages/routes.js";

const root = document.getElementById("root");
initRouter(routes, root);
