import { element } from "../../framework/element.js";
import { Form } from "./Form.js";
import { Hero } from "./Hero.js";
import { RangeSlider } from "./RangeSlider.js";
import { Slider } from "./Slider.js";
import { TabMenu } from "./TabMenu.js";

export const HomePage = () => {
  return element([Hero(), Slider(), TabMenu(), Form(), RangeSlider()]);
};
