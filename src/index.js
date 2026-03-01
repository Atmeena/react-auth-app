


import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./App.css"; // Import styling

const root = createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);