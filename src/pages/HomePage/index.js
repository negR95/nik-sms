import { element } from "../../framework/element.js";
import { FormSection } from "./FormSection.js";
import { Hero } from "./Hero.js";
import { RangeSliderSection } from "./RangeSliderSection.js";
import { SliderSection } from "./SliderSection.js";
import { TabMenuSection } from "./TabMenuSection.js";

export const HomePage = () => {
  return element([
    Hero(),
    SliderSection(),
    TabMenuSection(),
    FormSection(),
    RangeSliderSection(),
  ]);
};
