import React from "react";
import { createRoot } from "react-dom/client";
import HomePage from "./Pages/HomePage.jsx";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <HomePage />
  </React.StrictMode>,
);
