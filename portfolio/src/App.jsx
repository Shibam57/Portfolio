import { MotionConfig } from "motion/react";
import { Settings2 } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import AmbientBackground from "@/components/layout/AmbientBackground";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import CustomCursor from "@/components/ui/CustomCursor";
import BackToTop from "@/components/ui/BackToTop";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Skills from "@/sections/Skills";
import Projects from "@/sections/Projects";
import Experience from "@/sections/Experience";
import Certifications from "@/sections/Certifications";
import Contact from "@/sections/Contact";
import { useSettings } from "@/context/SettingsContext";
import { siteConfig } from "@/config/site.config";
function DisplayPreferences() {
  const s = useSettings();
  return (
    <details className="preferences container">
      <summary>
        <Settings2 size={19} /> Display & Accessibility Preferences
      </summary>
      <div className="preferences-grid">
        <label>
          <input
            type="checkbox"
            checked={s.reducedMotion}
            disabled={
              s.systemReducedMotion || !siteConfig.features.enableAnimations
            }
            onChange={(e) => s.setManualReducedMotion(e.target.checked)}
          />{" "}
          Reduce motion
        </label>
        <label>
          Graphics quality{" "}
          <select
            value={s.graphicsMode}
            onChange={(e) => s.setGraphicsMode(e.target.value)}
          >
            <option value="auto">Automatic</option>
            <option value="economy">Economy</option>
          </select>
        </label>
        <label>
          <input
            type="checkbox"
            checked={s.cursorPreference}
            disabled={s.reducedMotion}
            onChange={(e) => s.setCursorPreference(e.target.checked)}
          />{" "}
          Neon cursor effect
        </label>
      </div>
    </details>
  );
}
export default function App() {
  const { reducedMotion } = useSettings();
  const f = siteConfig.features;
  return (
    <MotionConfig reducedMotion={reducedMotion ? "always" : "user"}>
      <AmbientBackground />
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      {f.enableScrollProgress && <ScrollProgress />}
      {f.enableCustomCursor && <CustomCursor />}
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>
      <DisplayPreferences />
      <Footer />
      {f.enableBackToTop && <BackToTop />}
    </MotionConfig>
  );
}
