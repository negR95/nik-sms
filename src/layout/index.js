import { Header } from "./Header/index.js";
import { Main } from "./Main/index.js";
import { Footer } from "./Footer/index.js";
import { element } from "../framework/element.js";

export const Layout = (props = {}) => {
  const { children } = props;
  return element([Header(), Main({ children }), Footer()]);
};
