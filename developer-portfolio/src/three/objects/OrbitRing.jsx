import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Color } from "three";
export default function OrbitRing({
  radius = 1.6,
  color = "#915eff",
  rotation = [0, 0, 0],
  speed = 0.35,
  satellites = 2,
  thickness = 0.009,
}) {
  const sat = useRef(null);
  const neon = useMemo(() => new Color(color).multiplyScalar(1.8), [color]);
  useFrame((_, dt) => {
    if (sat.current) sat.current.rotation.z += Math.min(dt, 0.05) * speed;
  });
  return (
    <group rotation={rotation}>
      <mesh>
        <torusGeometry args={[radius, thickness, 8, 96]} />
        <meshBasicMaterial
          color={neon}
          toneMapped={false}
          transparent
          opacity={0.82}
        />
      </mesh>
      {[2.6, 5.5, 10].map((width, i) => (
        <mesh key={width}>
          <torusGeometry args={[radius, thickness * width, 8, 96]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={[0.16, 0.07, 0.025][i]}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      ))}
      <mesh>
        <torusGeometry args={[radius + 0.035, 0.003, 6, 96]} />
        <meshBasicMaterial color={color} transparent opacity={0.32} />
      </mesh>
      <group ref={sat}>
        {Array.from({ length: satellites }, (_, i) => {
          const a = (i * 2 * Math.PI) / satellites;
          return (
            <group
              key={i}
              position={[radius * Math.cos(a), radius * Math.sin(a), 0]}
            >
              <mesh>
                <sphereGeometry args={[0.052, 12, 12]} />
                <meshBasicMaterial color={neon} toneMapped={false} />
              </mesh>
              <mesh>
                <sphereGeometry args={[0.09, 12, 12]} />
                <meshBasicMaterial
                  color={color}
                  transparent
                  opacity={0.19}
                  depthWrite={false}
                />
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
}
