import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "@moyarich/moyaforge-ui/components/PreviewCode/styles.css";
import "@moyarich/moyaforge-ui/components/DocOutline/styles.css";
import "./styles.css";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Playground root element #root was not found");
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
