import { element } from "../../framework/element.js";

export const Main = (props = {}) => {
  const { children } = props;

  return element.main({
    className: "main",
    children: element.div({
      className: "main__wrapper",
      children,
    }),
  });
};
