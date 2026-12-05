import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import CameraRig from "@/three/controls/CameraRig";
import OrbitRing from "@/three/objects/OrbitRing";
import StarField from "@/three/effects/StarField";
function ProjectCore() {
  const core = useRef(null);
  useFrame((_, dt) => {
    if (core.current) {
      core.current.rotation.y += Math.min(dt, 0.05) * 0.28;
      core.current.rotation.x += Math.min(dt, 0.05) * 0.14;
    }
  });
  return (
    <group ref={core}>
      <mesh>
        <boxGeometry args={[1.05, 1.05, 1.05]} />
        <meshStandardMaterial
          color="#1f1650"
          metalness={0.65}
          roughness={0.27}
          emissive="#915eff"
          emissiveIntensity={0.22}
        />
      </mesh>
      {[1.16, 1.44, 1.71].map((s, i) => (
        <mesh key={s} rotation={[i * 0.25, i * 0.4, i * 0.15]}>
          <boxGeometry args={[s, s, s]} />
          <meshBasicMaterial
            wireframe
            color={i % 2 ? "#00e5ff" : "#b794ff"}
            transparent
            opacity={0.8 - i * 0.17}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}
export default function ProjectsScene({ quality, mouse, interactive }) {
  return (
    <>
      <ambientLight intensity={1.5} />
      <pointLight position={[2, 3, 4]} color="#b794ff" intensity={6} />
      <CameraRig {...{ mouse, interactive }} />
      <StarField count={Math.min(quality.stars, 160)} />
      <Float floatIntensity={0.25} speed={1.2}>
        <ProjectCore />
      </Float>
      <OrbitRing radius={1.48} rotation={[1.15, 0.2, 0.5]} color="#00e5ff" />
      <OrbitRing
        radius={1.65}
        rotation={[-0.7, 0.8, -0.6]}
        color="#915eff"
        speed={-0.35}
      />
    </>
  );
}
