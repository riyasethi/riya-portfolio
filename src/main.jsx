import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";

const navigationEntry = performance.getEntriesByType("navigation")[0];

if (navigationEntry?.type === "reload" && window.location.hash) {
  window.history.replaceState(
    null,
    "",
    `${window.location.pathname}${window.location.search}`,
  );
}

if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

document.documentElement.style.scrollBehavior = "auto";
window.scrollTo(0, 0);
document.documentElement.style.removeProperty("scroll-behavior");

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
