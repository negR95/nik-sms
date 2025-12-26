import { element } from "../../framework/element.js";
import { Icon } from "../Icon/index.js";
import { toPersianDigits } from "./utils.js";

export const RangeSlider = ({
  min = 10,
  max = 100,
  step = 10,
  defaultValue = 20,
}) => {
  const ticks = [];

  for (let i = min; i <= max; i += step) {
    ticks.push(i);
  }

  const displayId = `val-${Math.random().toString(36).substr(2, 9)}`;
  const inputId = `input-${Math.random().toString(36).substr(2, 9)}`;

  const handleInput = (e) => {
    const val = e.target.value;
    const displayEl = document.getElementById(displayId);
    const inputEl = document.getElementById(inputId);

    if (displayEl) {
      displayEl.innerText = toPersianDigits(val);
    }

    if (inputEl) {
      const percentage = ((val - min) / (max - min)) * 100;
      inputEl.style.backgroundSize = `${percentage}% 100%`;
    }
  };

  const initialPercent = ((defaultValue - min) / (max - min)) * 100;

  return element.div({
    className: "range-slider-wrapper",
    children: [
      element.div({
        className: "rs-header",
        children: [
          element.div({
            className: "rs-value-box",
            children: [
              element.span({ className: "rs-text", children: ["عدد"] }),
              element.span({
                id: displayId,
                className: "rs-value-number",
                children: [toPersianDigits(defaultValue)],
              }),
              element.span({ className: "rs-text", children: ["انتخاب شده"] }),
              Icon({ icon: "question", style: { marginTop: "8px" } }),
            ],
          }),
        ],
      }),

      element.div({
        className: "rs-container",
        children: [
          element.div({
            className: "rs-ruler",
            children: ticks.map((tick) =>
              element.div({
                className: "rs-tick-item",
                children: [
                  element.span({ className: "rs-tick-line" }),
                  element.span({
                    className: "rs-tick-num",
                    children: [toPersianDigits(tick)],
                  }),
                ],
              })
            ),
          }),

          element.input({
            id: inputId,
            type: "range",
            className: "rs-input",
            min: min,
            max: max,
            step: step,
            value: defaultValue,
            oninput: handleInput,
            style: `background-position: right; background-size: ${initialPercent}% 100%;`,
          }),
        ],
      }),
    ],
  });
};
