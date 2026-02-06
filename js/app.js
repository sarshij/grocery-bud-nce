import { groceryItems } from "./data.js";
import { createItems } from "./items.js";

// State management for the grocery items
let items = groceryItems;

/**
 * Standard render function to update the DOM based on current state.
 * Clears the main app container and injects the updated items list.
 */
function render() {
  const app = document.getElementById("app");
  if (!app) return;
  
  app.innerHTML = "";

  const itemsElement = createItems(items);
  app.appendChild(itemsElement);
}

// Initial application render
render();

/**
 * Toggles the 'completed' status of a specific item and triggers a re-render.
 * @param {string} itemId - The unique identifier of the item to update.
 */
export function editCompleted(itemId) {
  items = items.map((item) => {
    if (item.id === itemId) {
      return { ...item, completed: !item.completed };
    }
    return item;
  });
  
  // Re-render UI with updated state
  render();
}

// Remove Item Function
export function removeItem(itemId) {
  items = items.filter((item) => item.id !== itemId);
  render();
  setTimeout(() => alert("Item Deleted Successfully!"), 0);
}