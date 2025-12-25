import { CHILDREN_SYMBOL } from "./consts.js";

const createElement = (tag = "div") => {
  return (props = {}) => {
    const element = document.createElement(tag);
    const { children, style, ...attributes } = props;

    if (style) {
      if (typeof style === "object") {
        for (const [key, value] of Object.entries(style)) {
          if (key.startsWith("--")) {
            element.style.setProperty(key, value);
          } else {
            element.style[key] = value;
          }
        }
      } else if (typeof style === "string") {
        element.style.cssText = style;
      }
    }

    for (const [key, value] of Object.entries(attributes)) {
      if (key.startsWith("on") && typeof value === "function") {
        const eventName = key.toLowerCase().substring(2);
        element.addEventListener(eventName, value);
      } else if (key === "className") {
        element.setAttribute("class", value);
      } else if (value === true) {
        element.setAttribute(key, "");
      } else if (value !== false && value != null) {
        element[key] = value;
      }
    }

    if (children) {
      element[CHILDREN_SYMBOL] = children;
    }

    return element;
  };
};

export const element = new Proxy(createElement, {
  apply: (target, _, argArray) => {
    const arg = argArray[0];

    if (typeof arg === "string") {
      return target(arg);
    }

    return {
      [CHILDREN_SYMBOL]: Array.isArray(arg) ? arg : arg?.children || [],
    };
  },

  get: (target, prop) => {
    return target(prop);
  },
});
