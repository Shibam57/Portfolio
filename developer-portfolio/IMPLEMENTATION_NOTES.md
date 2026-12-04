# Version 2 implementation and launch notes

- Updated the uploaded portfolio source rather than rebuilding from scratch.
- Removed Education route/section, components, data, stylesheet, navigation and score statistic. The public CV education section was also removed.
- New NPTEL certificate PDF and thumbnail are public copies with the exam/assignment score panel redacted. The original supplied file is not bundled. Review remaining identifiers and QR codes before deployment. Existing professional training credentials remain intact.
- Tailwind v4 Vite plugin and utility classes are integrated; custom external CSS is retained for gradients, animations, canvas sizing and the original styles. Preflight is intentionally not loaded.
- 35 skill icons with technology-specific colors, glow, 3D card tilt and matching orbit labels.
- Eight purpose-designed local WebP project covers; not actual application screenshots. Actual screenshots named `<id>.webp` override the covers. Live app and npm hosts were not reachable in the environment.
- Automatic four-scene WebGL experience: Hero, Skills, Projects and Contact. More orbit rings, satellites, atmospheric glow, bloom, moving nebula gradients and pointer spotlights. Scene-level start/stop buttons are gone. Offscreen unmounting, tab visibility, adaptive resolution, WebGL error fallback, and reduced-motion preferences remain.
- Node.js 24 recommended. Run `npm install` to generate the lockfile, then `npm test`, `npm run lint`, `npm run build`, `npm run preview`. Dependency installation and browser rendering require a local network-enabled environment.
- Configure the Formspree endpoint and production site URL before launch; review public documents and repository links.

## Checks completed for this ZIP
- Four Node contact validation tests passed.
- 97 JavaScript/JSX files parsed without syntax errors; static local imports resolved.
- Tailwind v4.1.10 compiler generated responsive grid, flex, sizing and spacing utilities from the new stylesheet.
- Eight WebP covers decoded and were visually reviewed; public CV and NPTEL redaction rendered and checked, including text extraction checks.
- No actual `npm install`, full Vite build, browser/WebGL test, real email submission or deployment was performed; npm and the live project hosts could not be resolved. No lockfile is fabricated.

## Version 3.0 changes
- Reused the V2 ZIP and preserved its actual content and privacy redactions.
- Persistent theme toggle, global animated pastel/dark background, transparent WebGL buffers, feathered particle edges, and transparent portrait cutout.
- Removed full-screen bloom compositing in favor of local glow geometry and existing shader halos. This avoids a common source of opaque render-target backgrounds.
- Profile photo foreground was extracted from the supplied photograph; no generated portrait was substituted.
- Check the actual appearance in both themes, including mobile and WebGL fallback, after installing dependencies.
- V3 verification: 99 JavaScript/JSX files parsed, 20 CSS files parsed, 205 local imports resolved, 4 contact validation tests passed. npm registry DNS failed, so a full dependency installation, Vite build and browser rendering test were not possible here.
