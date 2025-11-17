import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

// ❗ FIX 1: Corrected CSS path
// Make sure the file actually exists at: src/global.css
import "./styles/global.css";

// ❗ FIX 2: AppProvider must be a default export (your context file already uses default)
import AppProvider from "./context/AppContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppProvider>
      <App />
    </AppProvider>
  </React.StrictMode>
);
