import { Button } from "../../components/Button/index.js";
import { Icon } from "../../components/Icon/index.js";
import { element } from "../../framework/element.js";

export const MenuButton = () => {
  return Button({
    color: "light-green",
    variant: "pill",
    children: [
      Icon({ icon: "hamburger-menu" }),
      element.span({
        children: "منو تسک‌ها",
      }),
    ],
  });
};
