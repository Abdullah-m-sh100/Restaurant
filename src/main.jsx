import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Self-hosted fonts (latin subsets only) — no third-party request, no render-blocking @import
import "@fontsource-variable/arimo/wght.css";
import "@fontsource/playball/latin-400.css";
import "@fontsource/pacifico/latin-400.css";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
