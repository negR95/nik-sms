import { element } from "../../framework/element.js";
import { cx } from "../../framework/utils.js";
import { colors, variants } from "./consts.js";

// variant => pill - outlined - contained
// color => deep - light - neutral
export const Button = (props = {}) => {
  const {
    className,
    variant = "contained",
    color = "deep-green",
    ...rest
  } = props;

  return element.button({
    className: cx(
      "button-component",
      variants[variant],
      colors[color],
      className
    ),
    ...rest,
  });
};
