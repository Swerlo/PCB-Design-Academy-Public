import React from "react";
import { createRoot } from "react-dom/client";
import HomePage from "../floot-source/pages/_index";
import "../floot-source/base.css";

const root = document.getElementById("root");
if (!root) throw new Error("Root element #root was not found.");

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.error("Service worker registration failed:", error);
    });
  });
}

createRoot(root).render(
  <React.StrictMode>
    <HomePage />
  </React.StrictMode>,
);
