import { Slider } from "../../components/Slider/index.js";
import { Section } from "./Section.js";

const slides = [
  {
    imageSrc:
      "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    title: "زیبایی طبیعت",
    description: "تصویری زیبا از گل‌های آفتابگردان",
  },
  {
    imageSrc:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    title: "تصویری از جنس آرامش",
    description:
      "تصویری زیبا از گل‌های آفتابگردان در ناحیه دشت‌های سرسبز رشته کوه‌های زاگرس",
  },
  {
    imageSrc:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    title: "کوه‌های استوار",
    description: "قله‌های پوشیده از برف در زمستان",
  },
  {
    imageSrc:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    title: "جنگل‌های سبز",
    description: "طبیعت بکر جنگل‌های شمالی",
  },
];

export const SliderSection = () => {
  return Section({
    faTitle: "اسلایدر",
    enTitle: "Slider",
    children: Slider({ slides }),
  });
};
