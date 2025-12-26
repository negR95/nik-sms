import { Slider } from "../../components/Slider/index.js";
import { Section } from "./Section.js";

const slides = [
  {
    imageSrc: "https://img9.irna.ir/d/r2/2019/06/16/4/156401680.jpg",
    title: "زیبایی طبیعت",
    description: "تصویری زیبا از گل‌های آفتابگردان در مزارع خوی",
  },
  {
    imageSrc: "https://cdn.yjc.ir/files/fa/news/1402/1/11/17503403_676.jpg",
    title: "تصویری از جنس آرامش",
    description:
      "تصویری زیبا از طبیعت سرسبز در ناحیه دشت‌های رشته کوه‌های زاگرس (لـرستان)",
  },
  {
    imageSrc:
      "https://howraz.com/mag/wp-content/uploads/2025/08/the-height-of-mount-damavand.jpg",
    title: "کوه‌های استوار",
    description: "قله‌ باشکوه دماوند پوشیده از برف در زمستان",
  },
  {
    imageSrc:
      "https://img9.irna.ir/d/r2/2022/03/26/4/169556856.jpg?ts=1648290312477",
    title: "جنگل‌های سبز",
    description: "طبیعت بکر جنگل‌های شمالی و مازندران",
  },
];

export const SliderSection = () => {
  return Section({
    faTitle: "اسلایدر",
    enTitle: "Slider",
    children: Slider({ slides }),
  });
};
