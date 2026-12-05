import { useSettings } from "@/context/SettingsContext";
import { Float, Html } from "@react-three/drei";
import { getSkillIcon } from "@/components/skills/skillIcons";
import { Color } from "three";
export default function TechSphere({ item, position }) {
  const light = useSettings().theme === "light";
  const [Icon, color] = getSkillIcon(item.id);
  return (
    <group position={position}>
      <Float speed={1.4} floatIntensity={0.2} rotationIntensity={0.2}>
        <mesh>
          <icosahedronGeometry args={[0.28, 1]} />
          <meshStandardMaterial
            color={light ? "#6c79ac" : "#101528"}
            emissive={color}
            emissiveIntensity={0.14}
            metalness={0.5}
            roughness={0.28}
          />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.305, 1]} />
          <meshBasicMaterial
            wireframe
            color={new Color(color).multiplyScalar(1.6)}
            toneMapped={false}
            transparent
            opacity={0.5}
          />
        </mesh>
        <Html
          center
          sprite
          distanceFactor={3.8}
          zIndexRange={[2, 0]}
          style={{ pointerEvents: "none" }}
        >
          <span
            className="orbit-tech-label"
            style={{ "--skill-accent": color }}
          >
            <Icon size={26} />
            <small>{item.name}</small>
          </span>
        </Html>
      </Float>
    </group>
  );
}
