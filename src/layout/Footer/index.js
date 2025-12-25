import { element } from "../../framework/element.js";

export const Footer = () => {
  return element.footer({
    className: "footer",
    children: element.div({
      className: "footer__wrapper",
      children: [],
    }),
  });
};
