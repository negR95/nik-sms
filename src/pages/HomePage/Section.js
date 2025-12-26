import { Icon } from "../../components/Icon/index.js";
import { Paper } from "../../components/Paper/index.js";
import { element } from "../../framework/element.js";

export const Section = (props = {}) => {
  const { children, faTitle, enTitle, ...rest } = props;

  return Paper({
    color: "gray",
    radius: "lg",
    className: "section__wrapper",
    children: [
      Paper({
        className: "section-header",
        direction: "row",
        children: [
          element.div({
            className: "section-header__persian-part",
            children: [
              Icon({ icon: "light-green-dot" }),
              element.span({
                children: faTitle,
              }),
            ],
          }),
          element.span({
            children: enTitle,
          }),
        ],
      }),
      Paper({ children, style: { paddingInline: 0, ...rest.style }, ...rest }),
    ],
  });
};
