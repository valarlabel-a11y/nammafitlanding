import React from "react";
import ReactDOM from "react-dom/client";
import "@/index.css";
import App from "@/App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

// Dismiss the boot loader once React has mounted + first paint settled.
// We keep a small minimum dwell so the brand mark doesn't flash for users on fast networks.
const MIN_DWELL_MS = 700;
const bootStart = window.__nfBootStart || performance.now();
const hideBoot = () => {
  const el = document.getElementById("nf-boot");
  if (!el) return;
  el.classList.add("nf-hide");
  // Fully remove after the CSS transition so it cannot trap focus or paint cycles.
  setTimeout(() => el.parentNode && el.parentNode.removeChild(el), 600);
};
const scheduleHide = () => {
  const elapsed = performance.now() - bootStart;
  const wait = Math.max(0, MIN_DWELL_MS - elapsed);
  setTimeout(hideBoot, wait);
};
if (document.readyState === "complete") {
  requestAnimationFrame(scheduleHide);
} else {
  window.addEventListener("load", () => requestAnimationFrame(scheduleHide), { once: true });
}
