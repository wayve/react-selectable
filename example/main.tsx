import { createRoot } from "react-dom/client";
import App from "./App.tsx";

const container = document.getElementById("app");
if (!container) {
  throw new Error("Could not find #app element");
}

const root = createRoot(container);
root.render(<App />);
