import { element } from "../../framework/element.js";
import { Hero } from "./Hero.js";

export const HomePage = () => {
  return element([Hero()]);
};
