import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { FeedProvider } from "./context/FeedContext";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <FeedProvider>
        <App />
      </FeedProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
