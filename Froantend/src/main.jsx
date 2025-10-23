import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter } from "react-router";
import Routers from "./Components/Routers";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routers />
  </BrowserRouter>
);
