import { element } from "../../framework/element.js";
import { cx } from "../../framework/utils.js";
import { colors, radii } from "./consts.js";

export const Paper = (props = {}) => {
  const {
    children,
    color = "white",
    radius = "md",
    direction = "column",
    gap = "1rem",
    className,
    style,
    ...rest
  } = props;

  return element.section({
    className: cx("paper-component", colors[color], radii[radius], className),
    style: { "--paper-gap": gap, "--paper-direction": direction, ...style },
    children,
    ...rest,
  });
};
