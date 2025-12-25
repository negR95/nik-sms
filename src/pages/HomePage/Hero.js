import { element } from "../../framework/element.js";

export const Hero = () => {
  return element.section({
    className: "hero__wrapper",
    children: [
      element.div({
        className: "hero__header",
        children: [
          element.h2({
            className: "hero-header__text",
            children: "بزار کٌدت",
          }),
          element.img({
            className: "hero-header__image",
            src: "./src/assets/images/code.png",
          }),
          element.h2({
            className: "hero-header__text",
            children: "حرف بزنه...",
          }),
        ],
      }),
      element.h3({
        className: "hero__subtitle",
        children: "صفحه ای ساده اما با جزئیات ریز!",
      }),
      element.img({
        className: "hero__arrow-down",
        src: "./src/assets/images/arrow-down.png",
      }),
    ],
  });
};
