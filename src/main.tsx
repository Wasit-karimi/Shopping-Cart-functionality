import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "../public/tailwind.js";
import App from "./App.tsx";
import { ThemeContextProvider } from "./contexts/ThemeContextProvider.tsx";
import { CartContextProvider } from "./contexts/cartContext/CartContextProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeContextProvider>
      <CartContextProvider>
        <App />
      </CartContextProvider>
    </ThemeContextProvider>
  </StrictMode>
);
