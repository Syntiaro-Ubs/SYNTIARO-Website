import { createRoot } from "react-dom/client";
import App from "./app/App.jsx";
import "./styles/index.css";
import favicon from "./assets/favicon.png";

const rootElement = document.getElementById("root");

if (rootElement) {
  const link = document.createElement("link");
  link.rel = "icon";
  link.type = "image/png";
  link.href = favicon;
  document.head.appendChild(link);

  createRoot(rootElement).render(<App />);
}
