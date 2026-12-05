import { Sparkles } from "@react-three/drei";
export default function Particles({ count = 30 }) {
  return (
    <Sparkles
      count={count}
      scale={5}
      size={2}
      speed={0.35}
      color="#b794ff"
      opacity={0.65}
    />
  );
}
