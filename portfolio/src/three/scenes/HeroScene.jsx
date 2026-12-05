import EnergyHalo from "@/three/objects/EnergyHalo";
import { Float } from "@react-three/drei";
import HolographicSphere from "@/three/objects/HolographicSphere";
import OrbitRing from "@/three/objects/OrbitRing";
import FloatingGeometry from "@/three/objects/FloatingGeometry";
import CameraRig from "@/three/controls/CameraRig";
import StarField from "@/three/effects/StarField";
import Particles from "@/three/effects/Particles";
import { siteConfig } from "@/config/site.config";
export default function HeroScene({ quality, mouse, interactive }) {
  return (
    <>
      <ambientLight intensity={1.3} />
      <pointLight position={[3, 4, 3]} color="#915eff" intensity={7} />
      <pointLight position={[-3, -1, 2]} color="#00e5ff" intensity={4} />
      <CameraRig {...{ mouse, interactive }} />
      {siteConfig.features.enableParticles && (
        <>
          <StarField count={quality.stars} />
          <Particles count={quality.particles} />
        </>
      )}
      <Float speed={1.2} floatIntensity={0.35} rotationIntensity={0.15}>
        <HolographicSphere quality={quality} />
        <EnergyHalo
          radius={1.28}
          color="#915eff"
          segments={quality.sphereSegments}
        />
        <OrbitRing radius={1.57} color="#00e5ff" rotation={[1.08, 0.2, -0.5]} />
        <OrbitRing radius={1.75} rotation={[-0.9, 0.3, 0.6]} speed={-0.25} />
        <OrbitRing
          radius={1.43}
          color="#f472b6"
          rotation={[0.4, 1.3, 0.8]}
          speed={0.46}
        />
      </Float>
      <FloatingGeometry />
    </>
  );
}
