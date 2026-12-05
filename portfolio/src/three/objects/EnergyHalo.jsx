import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, BackSide, Color } from "three";
const vertexShader = `varying vec3 vNormal; varying vec3 vView; void main(){vec4 p=modelViewMatrix*vec4(position,1.0); vNormal=normalize(normalMatrix*normal); vView=normalize(-p.xyz);gl_Position=projectionMatrix*p;}`;
const fragmentShader = `uniform vec3 glowColor;uniform float time;varying vec3 vNormal;varying vec3 vView;void main(){float rim=pow(1.0-abs(dot(normalize(vNormal),normalize(vView))),2.3);float pulse=.75+.25*sin(time*1.4);gl_FragColor=vec4(glowColor,rim*pulse*.65);}`;
export default function EnergyHalo({
  radius = 1.24,
  color = "#915eff",
  segments = 32,
}) {
  const mat = useRef(null);
  const uniforms = useMemo(
    () => ({
      time: { value: 0 },
      glowColor: { value: new Color(color).multiplyScalar(1.6) },
    }),
    [color],
  );
  useFrame(({ clock }) => {
    if (mat.current) mat.current.uniforms.time.value = clock.elapsedTime;
  });
  return (
    <mesh>
      <sphereGeometry args={[radius, segments, segments]} />
      <shaderMaterial
        ref={mat}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        side={BackSide}
        blending={AdditiveBlending}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}
