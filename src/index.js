import React from "react";
import { hydrateRoot} from "react-dom/client";
import App from "./App";

const container = document.getElementById("root");

// Use hydrateRoot when HTML is pre-rendered from server:
hydrateRoot(container, <App />);

