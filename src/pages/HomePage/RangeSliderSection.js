import { RangeSlider } from "../../components/RangeSlider/index.js";
import { Section } from "./Section.js";

export const RangeSliderSection = () => {
  return Section({
    faTitle: "رنج‌اسلایدر",
    enTitle: "Range Slider",
    children: [RangeSlider({ min: 10, max: 100, step: 10, defaultValue: 20 })],
  });
};
