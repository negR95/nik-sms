import { element } from "../../framework/element.js";
import { Icon } from "../Icon/index.js";

export const Slide = ({ imageSrc, title, description }) => {
  return element.div({
    className: "slide-item",
    children: [
      element.img({
        src: imageSrc,
        className: "slide-bg",
        alt: title,
      }),
      element.div({
        className: "slide-content",
        children: [
          element.div({
            className: "slide-icon-wrapper",
            children: [Icon({ icon: "landscape" })],
          }),
          element.h3({
            className: "slide-title",
            children: [title],
          }),
          element.p({
            className: "slide-desc",
            children: [description],
          }),
        ],
      }),
    ],
  });
};
