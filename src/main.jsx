import React from "react";
import ReactDOM from "react-dom/client";

// Libraries
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// Our styles (order matters: variables first, responsive last)
import "./assets/css/variables.css";
import "./assets/css/global.css";
import "./assets/css/layout.css";
import "./assets/css/sidebar.css";
import "./assets/css/navbar.css";
import "./assets/css/auth.css";
import "./assets/css/dashboard.css";
import "./assets/css/tasks.css";
import "./assets/css/sweetalert.css";
import "./assets/css/responsive.css";

import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
