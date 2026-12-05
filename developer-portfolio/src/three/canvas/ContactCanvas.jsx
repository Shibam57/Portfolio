import SceneCanvas from "./SceneCanvas";
import Scene from "@/three/scenes/ContactScene";
export default function ContactCanvas(props) {
  return <SceneCanvas {...props} scene={Scene} />;
}
