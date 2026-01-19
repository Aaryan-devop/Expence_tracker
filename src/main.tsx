import React from "react";
import ReactDOM from "react-dom/client";
import App from "./app/App"; // or ./App
import "./styles/index.css"; // 🔥 THIS LINE

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
