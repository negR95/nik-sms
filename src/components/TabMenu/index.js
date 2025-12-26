import { element } from "../../framework/element.js";
import { Icon } from "../Icon/index.js";

const TabContent = ({
  title,
  description,
  imageSrc,
  onCtaClick,
  innerIcon,
}) => {
  return element.div({
    className: "tab-content-wrapper",
    children: [
      element.div({
        className: "tab-text-area",
        children: [
          element.div({
            className: "tab-title-row",
            children: [
              Icon({
                icon: innerIcon,
                style: {
                  border: "1px solid rgba(9, 63, 32, 0.04)",
                  borderRadius: "12px",
                  padding: "4px",
                  background: "#f2f2f0",
                  width: "36px",
                  height: "36px",
                },
              }),
              element.h3({
                className: "tab-content-title",
                children: [title],
              }),
            ],
          }),
          element.p({
            className: "tab-description",
            children: [description],
          }),
          element.div({
            className: "tab-cta-wrapper",
            children: [
              element.button({
                className: "btn-green-fill",
                onclick: onCtaClick,
                children: [
                  element.span({
                    children: ["اطلاعات بیشتر"],
                  }),
                  Icon({ icon: "arrow-left" }),
                ],
              }),
            ],
          }),
        ],
      }),

      element.div({
        className: "tab-media-area",
        children: [
          element.img({
            src: imageSrc,
            className: "tab-image",
            alt: title,
          }),
          element.div({
            className: "play-btn-overlay",
            children: [Icon({ icon: "play" })],
          }),
        ],
      }),
    ],
  });
};

/**
 * TabMenu Component
 * @param {object} props
 * @param {Array} props.tabs
 */
export const TabMenu = ({ tabs = [] }) => {
  let activeTabId = tabs[0]?.id;
  const contentContainerId = `tab-content-${Math.random()
    .toString(36)
    .substr(2, 9)}`;
  const headersContainerId = `tab-headers-${Math.random()
    .toString(36)
    .substr(2, 9)}`;

  const handleTabClick = (tabId) => {
    activeTabId = tabId;

    const headerContainer = document.getElementById(headersContainerId);
    if (headerContainer) {
      Array.from(headerContainer.children).forEach((child) => {
        if (child.dataset.id == tabId) {
          child.classList.add("active");
        } else {
          child.classList.remove("active");
        }
      });
    }

    const contentContainer = document.getElementById(contentContainerId);
    if (contentContainer) {
      contentContainer.innerHTML = "";
      const activeData = tabs.find((t) => t.id === tabId);

      const newContent = TabContent({
        title: activeData.title,
        description: activeData.description,
        imageSrc: activeData.imageSrc,
        onCtaClick: () => console.log("Clicked", activeData.title),
      });
      contentContainer.appendChild(newContent);
    }
  };

  return element.div({
    className: "tab-menu-container",
    children: [
      element.div({
        className: "tab-headers",
        id: headersContainerId,
        children: tabs.map((tab) =>
          element.button({
            className: `tab-header-item ${
              tab.id === activeTabId ? "active" : ""
            }`,
            "data-id": tab.id,
            onclick: () => handleTabClick(tab.id),
            children: [
              Icon({ icon: tab.icon }),
              element.span({ children: [tab.title] }),
            ],
          })
        ),
      }),

      element.div({
        className: "tab-content-container",
        id: contentContainerId,
        children: [
          TabContent({
            title: tabs[0].title,
            description: tabs[0].description,
            innerIcon: tabs[0].innerIcon,
            imageSrc: tabs[0].imageSrc,
            onCtaClick: () => console.log("Clicked", tabs[0].title),
          }),
        ],
      }),
    ],
  });
};
