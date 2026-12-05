import { useSettings } from "@/context/SettingsContext";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Color } from "three";
export default function HolographicSphere({ quality }) {
  const light = useSettings().theme === "light";
  const ref = useRef(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += Math.min(dt, 0.05) * 0.22;
  });
  return (
    <group ref={ref}>
      <mesh>
        <sphereGeometry
          args={[1.13, quality.sphereSegments, quality.sphereSegments]}
        />
        <meshStandardMaterial
          color={light ? "#687ab9" : "#101528"}
          roughness={0.38}
          metalness={0.6}
          emissive="#291550"
          emissiveIntensity={0.5}
        />
      </mesh>
      <mesh rotation={[0.2, 0, 0.1]}>
        <icosahedronGeometry args={[1.17, 3]} />
        <meshBasicMaterial
          color={new Color("#915eff").multiplyScalar(1.4)}
          wireframe
          transparent
          opacity={0.36}
          toneMapped={false}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.2, 24, 16]} />
        <meshBasicMaterial
          color="#00e5ff"
          wireframe
          transparent
          opacity={0.1}
        />
      </mesh>
    </group>
  );
}
