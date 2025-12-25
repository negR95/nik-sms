import { Layout } from "../layout/index.js";
import { HomePage } from "./HomePage/index.js";

export const routes = {
  "/": () => Layout({ children: HomePage() }),
};
