import React from "react";
import * as ReactDOM from "react-dom/client";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "./index.css";
import "flowbite";
import "aos/dist/aos.css";
import "animate.css";
import "primereact/resources/themes/lara-light-cyan/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import { ThemeProvider } from "./Darktheme/DarkTheme";
import { Layout } from "./layout";
import { Landingpage } from "./PortfolioPages";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/landingpage" element={<Landingpage />} />
          <Route path="/" element={<Layout />} />
        </Routes>
      </Router>
    </ThemeProvider>
  </React.StrictMode>,
);
