import { element } from "../../framework/element.js";

export const Footer = () => {
  return element.footer({
    className: "footer",
    children: element.img({
      src: "./src/assets/images/footer.svg",
      style: { marginTop: "24px" },
    }),
  });
};
