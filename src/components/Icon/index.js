import { element } from "../../framework/element.js";
import { iconsList } from "./icons-list.js";

export const Icon = (props = {}) => {
  const { icon, ...rest } = props;

  return element.img({
    src: iconsList[icon],
    ...rest,
  });
};
