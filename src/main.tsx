// import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "./index.css";
import App from "./App.tsx";
import useAuthStore from "./stores/useAuthStore.ts";
import { authApi } from "./api/auth/authApi.ts";

const initializeAuth = async (): Promise<void> => {
  try {
    await authApi.refreshAccessToken();
  } catch {
    useAuthStore.getState().clearAuth();
  }
};

initializeAuth();

createRoot(document.getElementById("root")!).render(
  // <StrictMode>
  <BrowserRouter>
    <App />
  </BrowserRouter>,
  // </StrictMode>,
);
