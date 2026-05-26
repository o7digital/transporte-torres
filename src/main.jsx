import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import TransportesTorresAldarMockup from "./TransportesTorresAldarMockup";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <TransportesTorresAldarMockup />
  </React.StrictMode>,
);
