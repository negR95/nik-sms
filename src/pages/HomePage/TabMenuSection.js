import { TabMenu } from "../../components/TabMenu/index.js";
import { Section } from "./Section.js";

const tabs = [
  {
    id: 1,
    title: "منو شماره یک",
    icon: "flower",
    innerIcon: "flower-filled",
    description:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد.",
    imageSrc:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    title: "منو شماره دوم",
    icon: "sport",
    description:
      "توضیحات مربوط به منوی شماره دوم در این قسمت قرار می‌گیرد. این متن برای تست جایگذاری شده است.",
    imageSrc:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    title: "منو شماره سوم",
    icon: "flag",
    description:
      "محتوای بخش سوم شامل اطلاعات فنی و تخصصی در مورد سرویس‌های ارائه شده می‌باشد.",
    imageSrc:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    title: "منو شماره چهارم",
    icon: "leaf",
    description:
      "آخرین بخش از منوی تب‌ها که شامل اطلاعات تماس و راه‌های ارتباطی با ما است.",
    imageSrc:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
  },
];

export const TabMenuSection = () => {
  return Section({
    faTitle: "تب منو",
    enTitle: "Tab Menu",
    children: TabMenu({ tabs }),
  });
};
