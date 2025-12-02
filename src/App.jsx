import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import InputProgressPage from "./pages/InputProgressPage";
import HomePage from "./pages/HomePage";

import { useEffect } from "react";
import { onMessageListener } from "./firebase";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  useEffect(() => {
    onMessageListener((payload) => {
      console.log("Foreground message:", payload);

      const title = payload.notification?.title || "Notifikasi";
      const body = payload.notification?.body || "";

      // 🎉 Notifikasi modern
      toast.info(`${title}: ${body}`, {
        position: "top-right",
        autoClose: 4000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      });
    });
  }, []);

  return (
    <>
      <ToastContainer /> {/* UI container untuk toast */}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/input-progress" element={<InputProgressPage />} />
          <Route path="/home" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
