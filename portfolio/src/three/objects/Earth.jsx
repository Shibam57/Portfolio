import { useSettings } from "@/context/SettingsContext";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
const R = 1.15;
const rad = Math.PI / 180;
const point = (lat, lon, r = R + 0.012) => [
  r * Math.cos(lat * rad) * Math.sin(lon * rad),
  r * Math.sin(lat * rad),
  r * Math.cos(lat * rad) * Math.cos(lon * rad),
];
const outlines = [
  [
    [70, -165],
    [73, -100],
    [59, -62],
    [47, -53],
    [27, -80],
    [18, -94],
    [30, -114],
    [49, -130],
  ],
  [
    [12, -80],
    [10, -60],
    [-6, -35],
    [-23, -42],
    [-55, -68],
    [-20, -75],
  ],
  [
    [36, -10],
    [60, 5],
    [71, 35],
    [75, 100],
    [62, 170],
    [43, 145],
    [20, 120],
    [8, 105],
    [23, 88],
    [8, 77],
    [25, 67],
    [30, 35],
    [42, 25],
  ],
  [
    [35, -17],
    [36, 32],
    [12, 50],
    [-12, 40],
    [-35, 19],
    [-20, 12],
    [4, 9],
    [15, -17],
  ],
  [
    [-12, 115],
    [-12, 142],
    [-27, 154],
    [-39, 145],
    [-34, 115],
  ],
];
export default function Earth({ quality }) {
  const light = useSettings().theme === "light";
  const ref = useRef(null);
  const lines = useMemo(() => {
    const a = [];
    for (let lat = -60; lat <= 60; lat += 30)
      a.push(Array.from({ length: 73 }, (_, i) => point(lat, -180 + i * 5)));
    for (let lon = -180; lon < 180; lon += 30)
      a.push(Array.from({ length: 37 }, (_, i) => point(-90 + i * 5, lon)));
    return a;
  }, []);
  const land = useMemo(
    () =>
      outlines.map((poly) =>
        poly.flatMap((p, i) => {
          const q = poly[(i + 1) % poly.length];
          return Array.from({ length: 13 }, (_, j) =>
            point(
              p[0] + ((q[0] - p[0]) * j) / 12,
              p[1] + ((q[1] - p[1]) * j) / 12,
              R + 0.025,
            ),
          );
        }),
      ),
    [],
  );
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += Math.min(dt, 0.05) * 0.13;
  });
  return (
    <group rotation={[0, 0, 0.12]}>
      <group ref={ref} rotation={[0, -88.36 * rad, 0]}>
        <mesh>
          <sphereGeometry
            args={[R, quality.sphereSegments, quality.sphereSegments]}
          />
          <meshBasicMaterial color={light ? "#4b73a9" : "#071326"} />
        </mesh>
        {lines.map((p, i) => (
          <Line
            key={i}
            points={p}
            color="#00e5ff"
            opacity={0.3}
            transparent
            lineWidth={0.65}
            depthWrite={false}
          />
        ))}
        {land.map((p, i) => (
          <Line key={i} points={p} color="#00e5ff" lineWidth={1.5} />
        ))}
        <mesh position={point(22.57, 88.36, R + 0.045)}>
          <sphereGeometry args={[0.055, 12, 12]} />
          <meshBasicMaterial color="#00ffff" toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}
