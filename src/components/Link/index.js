import { element } from "../../framework/element.js";
import { navigate } from "../../framework/router.js";

export const Link = (props = {}) => {
  const { children, to, onClick: _, ...rest } = props;

  return element.a({
    href: to,
    children: children,
    onClick: (e) => {
      e.preventDefault();
      navigate(to);
    },
    ...rest,
  });
};
