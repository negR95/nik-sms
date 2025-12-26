import { element } from "../../framework/element.js";
import { Icon } from "../Icon/index.js";

const FormGroup = ({ label, placeholder, type = "text" }) => {
  return element.div({
    className: "sf-group",
    children: [
      element.label({ className: "sf-label", children: [label] }),
      element.input({
        type: type,
        className: "sf-input",
        placeholder: placeholder,
        dir: "rtl", // Ensure placeholder text aligns correctly
      }),
    ],
  });
};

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
      // Left Side: Green Visual Panel
      element.div({
        className: "sf-visual-panel",
        children: [
          element.h2({
            className: "sf-slogan",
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
                style: "position: relative; display: inline-block;",
                children: [
                  element.span({ children: ["together"] }),
                  element.span({
                    className: "sf-sparkles",
                    children: ["✨"], // Simple emoji as decorative spark
                  }),
                ],
              }),
            ],
          }),
          // The Smiley Bridge Icon
          element.div({
            className: "sf-bridge-icon",
            children: [
              Icon({ name: "smile", size: 28, color: "#0e3d0e" }), // Dark green icon
            ],
          }),
        ],
      }),

      // Right Side: Form Content
      element.div({
        className: "sf-content-panel",
        children: [
          element.form({
            onsubmit: (e) => e.preventDefault(),
            className: "sf-form",
            children: [
              FormGroup({
                label: "نام کاربری",
                placeholder: "مثلا : حمیدرضا",
              }),
              FormGroup({
                label: "شماره تماس",
                placeholder: "مثلا : ۰۹۱۲۱۱۴۴۵۵۸۸",
                type: "tel",
              }),
              FormGroup({
                label: "رمزعبور",
                placeholder: "رمز عبور مورد نظر خود را وارد کنید ...",
                type: "password",
              }),

              // Password Rules
              element.div({
                className: "sf-rules-list",
                children: [
                  PasswordRule("حداقل باید ۸ حرف باشد"),
                  PasswordRule("باید شامل عدد باشد"),
                  PasswordRule("شامل حروف خاص مثل : ؟ - # % باشد"),
                ],
              }),

              // Buttons
              element.div({
                className: "sf-actions",
                children: [
                  element.button({
                    className: "sf-btn-cancel",
                    type: "button",
                    children: ["انصراف"],
                  }),
                  element.button({
                    className: "sf-btn-submit",
                    type: "submit",
                    children: [
                      element.span({ children: ["ثبت نام"] }),
                      Icon({ name: "user-plus", size: 20, color: "white" }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
};
