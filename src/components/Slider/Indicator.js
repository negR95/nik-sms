import { element } from "../../framework/element.js";
import { Icon } from "../Icon/index.js";

const scrollStep = 320;

export const Indicator = (props = {}) => {
  const { slider, slides } = props;

  const dotElements = slides.map(() => element.span({ className: "dot" }));

  const handleScroll = () => {
    const realItemWidth = slider.scrollWidth / slides.length;
    const effectiveWidth = realItemWidth || scrollStep;

    const activeIndex = Math.abs(
      Math.floor(slider.scrollLeft / effectiveWidth)
    );

    dotElements.forEach((dot, index) => {
      dot.classList.toggle("active", index === activeIndex);
    });
  };

  handleScroll();
  slider.addEventListener("scroll", handleScroll);

  const scrollLeft = () => {
    slider.scrollBy({
      left: -scrollStep,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    slider.scrollBy({
      left: scrollStep,
      behavior: "smooth",
    });
  };

  return element.div({
    className: "slider-controls",
    children: [
      element.button({
        className: "nav-btn prev-btn",
        onclick: scrollRight,
        children: [
          Icon({
            icon: "chevron",
            style: { transform: "rotate(180deg)" },
          }),
        ],
      }),

      element.div({
        className: "slider-dots",
        children: dotElements,
      }),

      element.button({
        className: "nav-btn next-btn",
        onclick: scrollLeft,
        children: [Icon({ icon: "chevron" })],
      }),
    ],
  });
};
