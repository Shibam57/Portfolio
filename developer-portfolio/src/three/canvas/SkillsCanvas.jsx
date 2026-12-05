import SceneCanvas from "./SceneCanvas";
import Scene from "@/three/scenes/SkillsScene";
export default function SkillsCanvas(props) {
  return <SceneCanvas {...props} scene={Scene} />;
}
