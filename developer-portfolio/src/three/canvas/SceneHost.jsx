import { Suspense, useRef } from "react";
import { useInView } from "motion/react";
import { useSettings } from "@/context/SettingsContext";
import { siteConfig } from "@/config/site.config";
import CanvasErrorBoundary from "@/three/fallback/CanvasErrorBoundary";
import StaticFallback from "@/three/fallback/StaticFallback";
import CanvasLoader from "@/three/fallback/CanvasLoader";
export default function SceneHost({ component: Scene, kind, ...props }) {
  const ref = useRef(null);
  const { reducedMotion } = useSettings();
  const near = useInView(ref, { margin: "120px" });
  const can = siteConfig.features.enable3D && !reducedMotion;
  return (
    <div className={"scene-host scene-" + kind} ref={ref}>
      <div className="scene-area" aria-hidden="true">
        {can && near ? (
          <CanvasErrorBoundary fallback={<StaticFallback kind={kind} />}>
            <Suspense fallback={<CanvasLoader />}>
              <Scene {...props} kind={kind} />
            </Suspense>
          </CanvasErrorBoundary>
        ) : (
          <StaticFallback kind={kind} />
        )}
      </div>
    </div>
  );
}
