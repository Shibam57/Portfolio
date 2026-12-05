import EnergyHalo from "@/three/objects/EnergyHalo";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import OrbitRing from "@/three/objects/OrbitRing";
import TechSphere from "@/three/objects/TechSphere";
import CameraRig from "@/three/controls/CameraRig";
import StarField from "@/three/effects/StarField";
export default function SkillsScene({
  quality,
  items = [],
  mouse,
  interactive,
}) {
  const ref = useRef(null);
  const list = items.slice(0, quality.bloom ? 7 : 4);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += Math.min(dt, 0.05) * 0.08;
  });
  return (
    <>
      <ambientLight intensity={1.5} />
      <CameraRig {...{ mouse, interactive }} />
      <StarField count={quality.stars} />
      <mesh>
        <icosahedronGeometry args={[0.57, 2]} />
        <meshBasicMaterial wireframe color="#b794ff" toneMapped={false} />
      </mesh>
      <EnergyHalo radius={0.71} color="#915eff" segments={24} />
      <OrbitRing
        radius={1.1}
        rotation={[1.0, 0.4, 0.3]}
        color="#f472b6"
        speed={-0.42}
      />
      <OrbitRing radius={1.45} rotation={[0.3, 0, 0]} color="#00e5ff" />
      <group ref={ref}>
        {list.map((item, i) => {
          const a = (i * 2 * Math.PI) / list.length;
          return (
            <TechSphere
              key={item.id}
              item={item}
              position={[1.45 * Math.cos(a), 1.45 * Math.sin(a), 0]}
            />
          );
        })}
      </group>
    </>
  );
}
