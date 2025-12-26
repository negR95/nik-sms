import { element } from "../../framework/element.js";
import { navigate } from "../../framework/router.js";

export const Link = (props = {}) => {
  const { children, to, ...rest } = props;

  return element.a({
    href: to,
    children: children,
    onclick: (e) => {
      e.preventDefault();
      navigate(to);
    },
    ...rest,
  });
};
