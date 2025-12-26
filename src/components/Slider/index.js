import { element } from "../../framework/element.js";
import { Indicator } from "./Indicator.js";
import { Slide } from "./Slide.js";

export const Slider = ({ slides = [] }) => {
  const sliderId = `slider-${Math.random().toString(36).substr(2, 9)}`;

  const slider = element.div({
    className: "slider-container",
    id: sliderId,
    children: slides.map((slide) => Slide(slide)),
  });

  return element.div({
    className: "slider-wrapper",
    children: [slider, Indicator({ slider, slides })],
  });
};
