import { createRoot } from "react-dom/client";
import App from "./app/App.jsx";
import "./styles/index.css";

console.log("main.jsx loaded");
console.log("App component:", App);

const rootElement = document.getElementById("root");
console.log("Root element:", rootElement);

if (rootElement) {
  createRoot(rootElement).render(<App />);
  console.log("App rendered");
} else {
  console.error("Root element not found!");
}
