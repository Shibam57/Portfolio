import { useFrame } from "@react-three/fiber";
import { MathUtils } from "three";
export default function CameraRig({ mouse, interactive }) {
  useFrame(({ camera }, dt) => {
    camera.position.x = MathUtils.damp(
      camera.position.x,
      interactive ? mouse.current.x * 0.32 : 0,
      3,
      Math.min(dt, 0.1),
    );
    camera.position.y = MathUtils.damp(
      camera.position.y,
      interactive ? mouse.current.y * 0.22 : 0,
      3,
      Math.min(dt, 0.1),
    );
    camera.lookAt(0, 0, 0);
  });
  return null;
}
