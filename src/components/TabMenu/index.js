import { element } from "../../framework/element.js";
import { Icon } from "../Icon/index.js";

/**
 * Renders the content for a specific tab
 */
const TabContent = ({ title, description, imageSrc, onCtaClick }) => {
  return element.div({
    className: "tab-content-wrapper",
    children: [
      // Right Side: Text & Button (RTL Layout)
      element.div({
        className: "tab-text-area",
        children: [
          element.div({
            className: "tab-title-row",
            children: [
              element.h3({
                className: "tab-content-title",
                children: [title],
              }),
              Icon({ name: "leaf", size: 24, color: "#1a5d1a" }), // Decorative icon matches title color
            ],
          }),
          element.p({
            className: "tab-description",
            children: [description],
          }),
          element.div({
            className: "tab-cta-wrapper",
            children: [
              // Custom Green Button
              element.button({
                className: "btn-green-fill",
                onclick: onCtaClick,
                children: [
                  element.span({ children: ["اطلاعات بیشتر"] }),
                  Icon({ name: "arrow-left", size: 20, color: "white" }),
                ],
              }),
            ],
          }),
        ],
      }),

      // Left Side: Image/Video Placeholder
      element.div({
        className: "tab-media-area",
        children: [
          element.img({
            src: imageSrc,
            className: "tab-image",
            alt: title,
          }),
          // Play button overlay
          element.div({
            className: "play-btn-overlay",
            children: [
              Icon({ name: "play", size: 32, color: "#1a5d1a" }), // Green play icon
            ],
          }),
        ],
      }),
    ],
  });
};

/**
 * TabMenu Component
 * @param {object} props
 * @param {Array} props.tabs - Array of { id, title, icon, description, imageSrc }
 */
export const TabMenu = ({ tabs = [] }) => {
  // Simple state management via closure variables
  let activeTabId = tabs[0]?.id;
  const contentContainerId = `tab-content-${Math.random()
    .toString(36)
    .substr(2, 9)}`;
  const headersContainerId = `tab-headers-${Math.random()
    .toString(36)
    .substr(2, 9)}`;

  // Function to handle tab switching
  const handleTabClick = (tabId) => {
    activeTabId = tabId;

    // 1. Update Header Styles (Visual Active State)
    const headerContainer = document.getElementById(headersContainerId);
    if (headerContainer) {
      Array.from(headerContainer.children).forEach((child) => {
        // Toggle active class based on data-id
        if (child.dataset.id == tabId) {
          child.classList.add("active");
        } else {
          child.classList.remove("active");
        }
      });
    }

    // 2. Re-render Content Area
    const contentContainer = document.getElementById(contentContainerId);
    if (contentContainer) {
      contentContainer.innerHTML = ""; // Clear current
      const activeData = tabs.find((t) => t.id === tabId);

      // We need to append the element manually since we are bypassing the main render loop here
      // Note: In a full VDOM system this would be automatic.
      // Here we assume the result of TabContent is a DOM node.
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
      // 1. Tab Headers (Navigation)
      element.div({
        className: "tab-headers",
        id: headersContainerId,
        children: tabs.map((tab) =>
          element.button({
            className: `tab-header-item ${
              tab.id === activeTabId ? "active" : ""
            }`,
            "data-id": tab.id, // Store ID for logic
            onclick: () => handleTabClick(tab.id),
            children: [
              element.span({ children: [tab.title] }),
              Icon({ name: tab.icon, size: 20 }),
            ],
          })
        ),
      }),

      // 2. Tab Content Area
      element.div({
        className: "tab-content-container",
        id: contentContainerId,
        children: [
          // Initial Render
          TabContent({
            title: tabs[0].title,
            description: tabs[0].description,
            imageSrc: tabs[0].imageSrc,
            onCtaClick: () => console.log("Clicked", tabs[0].title),
          }),
        ],
      }),
    ],
  });
};
