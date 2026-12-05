export const sceneConfig = {
  colors: {
    background: "#050816",
    primary: "#915eff",
    primaryLight: "#b794ff",
    secondary: "#00e5ff",
  },
  camera: { position: [0, 0, 5.6], fov: 43 },
  quality: {
    desktop: {
      dpr: [1, 1.5],
      stars: 800,
      particles: 100,
      sphereSegments: 40,
      bloom: true,
    },
    mobile: {
      dpr: 1,
      stars: 180,
      particles: 30,
      sphereSegments: 24,
      bloom: false,
    },
  },
};
