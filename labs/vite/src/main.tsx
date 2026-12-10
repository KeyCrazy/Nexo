import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./App";
// Tokens de NEXO en orden: primitivos → escalas → semánticos → base; luego el layout del lab.
import "../../../packages/estilos/primitivos.css";
import "../../../packages/estilos/escalas.css";
import "../../../packages/estilos/semanticos.css";
import "../../../packages/estilos/base.css";
import "./style.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
