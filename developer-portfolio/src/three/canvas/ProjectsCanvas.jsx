import SceneCanvas from "./SceneCanvas";
import Scene from "@/three/scenes/ProjectsScene";
export default function ProjectsCanvas(props) {
  return <SceneCanvas {...props} scene={Scene} />;
}
