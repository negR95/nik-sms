import { SignupForm } from "../../components/Form/index.js";
import { Section } from "./Section.js";

export const FormSection = () => {
  return Section({
    faTitle: "فرم ثبت‌نام",
    enTitle: "Signup Form",
    children: SignupForm(),
    style: { padding: 0 },
  });
};
