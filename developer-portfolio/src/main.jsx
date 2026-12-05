import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { SettingsProvider } from "./context/SettingsContext";
import "./assets/css/tailwind.css";
import "./assets/css/variables.css";
import "./assets/css/reset.css";
import "./assets/css/global.css";
import "./assets/css/layout.css";
import "./assets/css/components.css";
import "./assets/css/animations.css";
import "./assets/css/navbar.css";
import "./assets/css/hero.css";
import "./assets/css/canvas.css";
import "./assets/css/about.css";
import "./assets/css/skills.css";
import "./assets/css/projects.css";
import "./assets/css/experience.css";
import "./assets/css/certifications.css";
import "./assets/css/contact.css";
import "./assets/css/footer.css";
import "./assets/css/responsive.css";
import "./assets/css/neon.css";
import "./assets/css/theme.css";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SettingsProvider>
      <App />
    </SettingsProvider>
  </StrictMode>,
);
