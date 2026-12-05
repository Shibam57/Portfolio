import {
  useEffect,
  useRef,
  useState,
  useMemo,
  useSyncExternalStore,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useSettings } from "@/context/SettingsContext";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { useMousePosition } from "@/hooks/useMousePosition";
import { sceneConfig } from "@/config/scene.config";
import { getAdaptiveQuality } from "@/utils/performance";
import StaticFallback from "@/three/fallback/StaticFallback";
import CanvasLoader from "@/three/fallback/CanvasLoader";
const subscribe = (fn) => {
  document.addEventListener("visibilitychange", fn);
  return () => document.removeEventListener("visibilitychange", fn);
};
const visible = () => !document.hidden;
function AdaptiveResolution({ active }) {
  const sample = useRef({ elapsed: 0, frames: 0, slow: 0 });
  const setDpr = useThree((s) => s.setDpr);
  const dpr = useThree((s) => s.viewport.dpr);
  useFrame((_, dt) => {
    if (!active || dpr <= 1) return;
    const s = sample.current;
    s.elapsed += Math.min(dt, 0.25);
    s.frames++;
    if (s.elapsed >= 3) {
      s.slow = s.frames / s.elapsed < 40 ? s.slow + 1 : 0;
      s.elapsed = 0;
      s.frames = 0;
      if (s.slow >= 2) {
        setDpr(Math.max(1, dpr - 0.25));
        s.slow = 0;
      }
    }
  });
  return null;
}
export default function SceneCanvas({ scene: Scene, kind, items }) {
  const { graphicsMode } = useSettings();
  const mobile = useMediaQuery("(max-width: 768px)");
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");
  const { isChecking, isSupported } = useWebGLSupport();
  const active = useSyncExternalStore(subscribe, visible, () => true);
  const mouse = useMousePosition(active && fine && !mobile);
  const host = useRef(null);
  const [lost, setLost] = useState(false);
  const quality = useMemo(
    () =>
      getAdaptiveQuality(
        mobile
          ? sceneConfig.quality.mobile
          : kind === "hero"
            ? sceneConfig.quality.desktop
            : {
                ...sceneConfig.quality.desktop,
                dpr: [1, 1.25],
                stars: 250,
                particles: 40,
                sphereSegments: 32,
              },
        graphicsMode,
      ),
    [mobile, kind, graphicsMode],
  );
  useEffect(() => {
    const el = host.current;
    const handler = (e) => {
      e.preventDefault();
      setLost(true);
    };
    el?.addEventListener("webglcontextlost", handler, true);
    return () => el?.removeEventListener("webglcontextlost", handler, true);
  }, []);
  return (
    <div className="scene-canvas" ref={host}>
      {isChecking ? (
        <CanvasLoader />
      ) : !isSupported || lost ? (
        <StaticFallback kind={kind} />
      ) : (
        <Canvas
          key={mobile ? "mobile" : "desktop"}
          camera={sceneConfig.camera}
          dpr={quality.dpr}
          onCreated={({ gl, scene }) => {
            gl.setClearColor(0x000000, 0);
            scene.background = null;
          }}
          gl={{
            alpha: true,
            premultipliedAlpha: true,
            antialias: quality.bloom && !mobile,
            powerPreference: "default",
          }}
          frameloop={active ? "always" : "never"}
          fallback={<StaticFallback kind={kind} />}
        >
          <AdaptiveResolution active={active} />
          <Scene
            quality={quality}
            mouse={mouse}
            items={items}
            interactive={active && fine && !mobile}
          />
        </Canvas>
      )}
    </div>
  );
}
