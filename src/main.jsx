import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { requestFirebaseNotificationPermission } from "./firebase.js";
import { VAPID_KEY } from "./pages/LoginPage.jsx";

if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      await navigator.serviceWorker.register("/firebase-messaging-sw.js");
      console.log("Service Worker registered.");
    } catch (err) {
      console.error("Service Worker registration failed:", err);
    }
  });
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
const token = await requestFirebaseNotificationPermission(VAPID_KEY);
