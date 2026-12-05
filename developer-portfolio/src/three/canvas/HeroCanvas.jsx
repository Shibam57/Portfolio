import SceneCanvas from "./SceneCanvas";
import Scene from "@/three/scenes/HeroScene";
export default function HeroCanvas(props) {
  return <SceneCanvas {...props} scene={Scene} />;
}
