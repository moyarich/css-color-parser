import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { RuntimeProvider } from "@moyarich/moyaforge-ui/components/RuntimeProvider";
import { parserRuntime } from "./runtime/parserRuntime";
import "./lib/monaco";
import "@moyarich/moyaforge-monaco/styles.css";
import "@moyarich/moyaforge-ui/components/PreviewCodeEditor/styles.css";
import "@moyarich/moyaforge-ui/components/PreviewCode/styles.css";
import "@moyarich/moyaforge-ui/components/DocOutline/styles.css";
import "@moyarich/moyaforge-ui/components/EditPageLink/styles.css";
import "./styles.css";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Playground root element #root was not found");
}

createRoot(root).render(
  <StrictMode>
    <RuntimeProvider runtimes={[parserRuntime]}>
      <App />
    </RuntimeProvider>
  </StrictMode>,
);
