import { element } from "../../framework/element.js";

export const Header = () => {
  return element.header({
    className: "header",
    children: element.div({
      className: "header__wrapper",
      children: [],
    }),
  });
};
