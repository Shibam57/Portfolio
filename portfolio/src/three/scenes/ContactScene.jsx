import EnergyHalo from "@/three/objects/EnergyHalo";
import Earth from "@/three/objects/Earth";
import OrbitRing from "@/three/objects/OrbitRing";
import CameraRig from "@/three/controls/CameraRig";
import StarField from "@/three/effects/StarField";
import Particles from "@/three/effects/Particles";
import { siteConfig } from "@/config/site.config";
export default function ContactScene({ quality, mouse, interactive }) {
  return (
    <>
      <CameraRig {...{ mouse, interactive }} />
      {siteConfig.features.enableParticles && (
        <>
          <StarField count={quality.stars} />
          <Particles count={quality.particles} />
        </>
      )}
      <Earth quality={quality} />
      <EnergyHalo
        radius={1.23}
        color="#00e5ff"
        segments={quality.sphereSegments}
      />
      <OrbitRing radius={1.65} rotation={[1.1, 0, -0.6]} color="#00e5ff" />
      <OrbitRing radius={1.8} rotation={[-1, 0.3, 0.7]} speed={-0.22} />
      <OrbitRing
        radius={1.44}
        color="#38bdf8"
        rotation={[0.7, 1.2, 0.25]}
        speed={0.5}
      />
    </>
  );
}
