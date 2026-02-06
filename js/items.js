import { createSingleItem } from "./single-item.js";

/**
 * Creates a container element and populates it with multiple grocery items.
 * @param {Array} itemsArray - An array of grocery item objects.
 * @returns {HTMLElement} The container element holding all items.
 */
export function createItems(itemsArray) {
  const container = document.createElement("div");
  container.className = "items";

  // Iterate through each item and create its DOM representation
  itemsArray.forEach((item) => {
    const itemElement = createSingleItem(item);
    container.appendChild(itemElement);
  });

  return container;
}
