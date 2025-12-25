import { element } from "../../framework/element.js";
import { MenuButton } from "./MenuButton.js";
import { MyName } from "./MyName.js";

export const Header = () => {
  return element.header({
    className: "header",
    children: element.div({
      className: "header__wrapper",
      children: [MyName(), MenuButton()],
    }),
  });
};
