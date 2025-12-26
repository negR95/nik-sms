import { element } from "../../framework/element.js";
import { Icon } from "../Icon/index.js";
import { Input } from "../Input/index.js";
import { Button } from "../Button/index.js";

const PasswordRule = (text) => {
  return element.div({
    className: "sf-rule-item",
    children: [
      element.span({ children: [text] }),
      element.span({ className: "sf-dash", children: ["-"] }),
    ],
  });
};

export const SignupForm = () => {
  return element.div({
    className: "signup-form-container",
    children: [
      element.div({
        className: "sf-content-panel",
        children: [
          element.form({
            onsubmit: (e) => e.preventDefault(),
            className: "sf-form",
            children: [
              Input({
                label: "نام کاربری",
                placeholder: "مثلا : حمیدرضا",
              }),
              Input({
                label: "شماره تماس",
                placeholder: "مثلا : ۰۹۱۲۱۱۴۴۵۵۸۸",
                type: "tel",
                dir: "rtl",
              }),
              Input({
                label: "رمزعبور",
                placeholder: "رمز عبور مورد نظر خود را وارد کنید ...",
                type: "password",
                required: true,
                minlength: 8,
                pattern: "(?=.*d)(?=.*[؟-#%])(?=.*[A-Za-z0-9؟-#%]).{8,}",
                title: "این قسمت ضروری است!",
              }),

              element.div({
                className: "sf-rules-list",
                children: [
                  PasswordRule("حداقل باید ۸ حرف باشد"),
                  PasswordRule("باید شامل عدد باشد"),
                  PasswordRule("شامل حروف خاص مثل : ؟ - # % باشد"),
                ],
              }),

              element.div({
                className: "sf-actions",
                children: [
                  Button({
                    type: "submit",
                    style: { height: "44px", flex: 1 },
                    children: [Icon({ icon: "users" }), "ثبت نام"],
                  }),
                  Button({
                    variant: "outlined",
                    color: "neutral",
                    style: { height: "44px", paddingInline: "32px" },
                    type: "button",
                    children: "انصراف",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),

      element.div({
        className: "sf-visual-panel",
        children: [
          element.h2({
            className: "sf-slogan",
            dir: "ltr",
            children: [
              element.div({ children: ["Let’s Make"] }),
              element.div({
                children: [
                  element.span({ children: ["a "] }),
                  element.span({
                    className: "sf-highlight",
                    children: ["Better"],
                  }),
                ],
              }),
              element.div({ children: ["World"] }),
              element.div({
                children: [element.span({ children: ["together"] })],
              }),
            ],
          }),

          element.div({
            className: "sf-bridge-icon",
            children: [Icon({ icon: "smile" })],
          }),
        ],
      }),
    ],
  });
};
