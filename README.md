# Grocery Bud 🛒

![Grocery Bud Preview](./grocery_preview.png)

Grocery Bud is a sleek, efficient, and user-friendly web application designed to help you manage your grocery lists with ease. Built with a focus on clean code and modularity, it provides a seamless CRUD (Create, Read, Update, Delete) experience directly in your browser.

## 🌟 Key Features

- **Add Items**: Quickly add new grocery items to your list.
- **Edit Items**: Modify existing list entries with a single click.
- **Toggle Status**: Mark items as completed or pending using interactive checkboxes.
- **Delete & Clear**: Remove individual items or clear the entire list at once.
- **Custom Notifications**: Real-time feedback via a custom alert system (no browser alerts).
- **Empty State**: Friendly message when the list is empty.
- **Persistent Storage**: Utilizes the browser's `localStorage` to ensure your data stays safe.
- **Responsive Design**: Optimized for both desktop and mobile viewing with modern UI touches.

## 🛠️ Technology Stack

- **Frontend**:
  - Semantic **HTML5** for structure.
  - **CSS3** with a modular approach for styling.
  - Vanilla **JavaScript (ES6+)** using a module-based architecture.
- **Icons**: **Font Awesome** for a polished look.
- **Data Persistence**: **Web Storage API (localStorage)**.

## 📂 Project Structure

```text
grocery-bud/
├── css/                 # Component-based stylesheets
│   ├── form.css         # Styles for the input section
│   ├── global.css       # Global variables and resets
│   ├── items.css        # Container styles for the list
│   └── single-item.css  # Styles for individual list items
├── js/                  # Modular JavaScript files
│   ├── app.js           # Main application logic and state management
│   ├── data.js          # (Intended for data utility functions)
│   ├── form.js          # Logic for creating and handling the form
│   ├── items.js         # Logic for rendering the items list
│   └── single-item.js   # Logic for individual list item components
└── index.html           # Main entry point
```

## 🚀 How to Run Locally

1. **Clone the repository**:

   ```bash
   git clone https://gitlab.com/sarshijkarn/grocery-bud-nce.git

   ```

2. **Navigate to the project directory**:
   ```bash
   cd grocery-bud
   ```
3. **Open `index.html`**:
   Simply open the `index.html` file in any modern web browser.
   _Alternatively, use a local server like "Live Server" in VS Code for a better development experience._

## 📖 How It Works

1. **Initialization**: The app fetches existing data from `localStorage` on load.
2. **State Management**: A central `items` array handles the state, which is updated and synced with `localStorage` on every change.
3. **Modular Rendering**: The UI is dynamically generated using JavaScript modules, ensuring that the DOM is always in sync with the application state.
4. **Interactions**: Event listeners are attached to dynamically created elements to handle edits, deletions, and status toggles.

---

### Built with ❤️ by [SARSHIJ KARN](https://sarshijkarn.com.np/)
