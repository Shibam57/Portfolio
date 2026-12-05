import { Float } from "@react-three/drei";
const objects = [
  { p: [1.65, 1.18, 0], r: 0.17, c: "#00e5ff" },
  { p: [-1.55, -1.04, 0.1], r: 0.21, c: "#915eff" },
  { p: [-1.48, 1.05, -0.3], r: 0.12, c: "#f472b6" },
  { p: [1.35, -1.2, 0.2], r: 0.13, c: "#38bdf8" },
];
export default function FloatingGeometry() {
  return (
    <>
      {objects.map(({ p, r, c }, i) => (
        <Float
          key={i}
          speed={1.1 + i * 0.3}
          rotationIntensity={0.9}
          floatIntensity={0.5}
        >
          <mesh position={p}>
            <icosahedronGeometry args={[r, i % 2]} />
            <meshBasicMaterial color={c} wireframe toneMapped={false} />
          </mesh>
        </Float>
      ))}
    </>
  );
}
