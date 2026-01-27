import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./app/App.jsx";
import "./styles/index.css";
import favicon from "./assets/favicon.png";

const rootElement = document.getElementById("root");

// Add favicon
const link = document.createElement("link");
link.rel = "icon";
link.type = "image/png";
link.href = favicon;
document.head.appendChild(link);

if (rootElement) {
  createRoot(rootElement).render(
    <HelmetProvider>
      <App />
    </HelmetProvider>
  );
  console.log("App rendered");
} else {
  console.error("Root element not found!");
}
