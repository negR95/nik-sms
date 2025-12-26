import { element } from "../../framework/element.js";

export const Input = (props = {}) => {
  const { label = "", ...rest } = props;

  return element.div({
    className: "text-field",
    children: [
      element.label({
        className: "text-field__label",
        children: label,
      }),
      element.input({
        className: "text-field__input",
        ...rest,
      }),
    ],
  });
};
