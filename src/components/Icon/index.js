import { element } from "../../framework/element.js";
import { iconsList } from "./icons-list.js";

export const Icon = (props = {}) => {
  const { icon } = props;

  return element.img({
    src: iconsList[icon],
  });
};
