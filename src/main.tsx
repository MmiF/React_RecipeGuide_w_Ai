import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import App from "./App.js";
// import "./index.css";

const root = createRoot(document.getElementById("root") as HTMLDivElement);

root.render(
  <StrictMode>
    <App />
  </StrictMode>,
);
