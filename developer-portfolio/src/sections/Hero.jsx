import { lazy } from "react";
import HeroContent from "@/components/hero/HeroContent";
import ScrollIndicator from "@/components/hero/ScrollIndicator";
import SceneHost from "@/three/canvas/SceneHost";
const HeroCanvas = lazy(() => import("@/three/canvas/HeroCanvas"));
export default function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="container hero-grid">
        <HeroContent />
        <div className="hero-art">
          <SceneHost component={HeroCanvas} kind="hero" />
          <div className="visual-caption">
            <span>01 / DEVELOPER UNIVERSE</span>
            <span>INTERACTIVE SYSTEM</span>
          </div>
        </div>
      </div>
      <ScrollIndicator />
    </section>
  );
}
