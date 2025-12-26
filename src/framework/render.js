import { CHILDREN_SYMBOL } from "./consts.js";

export const render = (tree, container) => {
  if (tree == null || tree === false) return;

  if (typeof tree === "string" || typeof tree === "number") {
    const textNode = document.createTextNode(tree);
    container.appendChild(textNode);
    return;
  }

  if (Array.isArray(tree)) {
    for (const child of tree) {
      render(child, container);
    }

    return;
  }

  if (tree instanceof Node) {
    const virtualChildren = tree[CHILDREN_SYMBOL];

    if (virtualChildren != null) {
      delete tree[CHILDREN_SYMBOL];
      render(virtualChildren, tree);
    }

    container.appendChild(tree);
    return;
  }

  if (typeof tree === "object" && tree[CHILDREN_SYMBOL] != null) {
    render(tree[CHILDREN_SYMBOL], container);
    return;
  }

  throw new TypeError("Unsupported render tree type");
};
