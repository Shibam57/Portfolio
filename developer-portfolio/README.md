# Shibam Samanta — Developer Portfolio

A futuristic, responsive React portfolio with four lazy-loaded 3D experiences, eight projects, professional experience, certificates and a contact section.

## Quick start

Use Node.js 24 LTS. Extract the ZIP, open `developer-portfolio` in VS Code, and run:

```bash
npm install
npm run dev
```

Open the URL printed by Vite (normally http://localhost:5173). The first `npm install` generates `package-lock.json`. Commit this lockfile; subsequent clean installs use `npm ci`. Dependencies are intentionally not bundled in the ZIP.

## Configuration

Copy `.env.example` to `.env.local` (PowerShell: `Copy-Item .env.example .env.local`; macOS/Linux/Git Bash: `cp .env.example .env.local`).

```dotenv
VITE_SITE_URL=
VITE_CONTACT_FORM_ENDPOINT=
```

Leave the site URL empty until a production domain is assigned. Enter a real Formspree endpoint to enable online email delivery. Until configured, the contact form provides an email-draft alternative. VITE-prefixed variables are public; never use them for passwords or private keys.

## Stack

React 19, Vite, Three.js, React Three Fiber 9, Drei 10, React Three Postprocessing 3, Motion, Lucide React, Tailwind CSS v4, custom external CSS, React Icons, Formspree, GitHub and Vercel.

## Sections

Home / About / Skills / Projects / Experience / Certifications / Contact. Data is stored in `src/data`; styles in `src/assets/css`; 3D modules in `src/three`; shared UI in `src/components`. Preferences support reduced motion, economy graphics and a decorative pointer. 3D scenes unmount outside their near-viewport area and fall back to static visuals when unavailable.

## Included assets and things to review

- Public CV at `public/documents/resume.pdf` has its education section and scores removed.
- Uploaded profile photo cropped to remove black bars, with a CSS neon frame (not an AI-stylized portrait).
- IBM and Ardent photographs, with IBM rotated upright; Apna College and ASD original PDFs plus generated thumbnails.
- Original custom favicon and social preview banner.
- NPTEL Cloud Computing (July–October 2025, 12 weeks) includes a PDF and WebP preview. Both are clearly labeled public copies with the score panel removed.
- Eight original project cover illustrations are included. These are not screenshots of live applications. To replace one, add an actual screenshot as `<project-id>.webp` to `src/assets/images/projects`; it automatically takes priority over `<project-id>-cover.webp` and is labeled Screenshot.
- Four supplied live app URLs are included. Individual repository URLs were not retrievable and are left null; fill them in `projects.js`. GitHub profile link is included. Verify project titles and upstream attribution for the forked YouTube learning project before publishing.
- The ZIP includes personal documents and publicly selected contact details. Review the CV, certificate IDs, QR codes and private information before publishing; replace with approved public copies if necessary. The CV education details and the NPTEL score panel have been removed from public copies; other certificate identifiers and personal details still require review.

## Testing

```bash
npm test
npm run lint
npm run build
npm run preview
```

Test desktop and mobile, keyboard navigation, modal Escape/focus restoration, all links and downloads, reduced motion, economy graphics, WebGL fallback and actual Formspree delivery. Run Lighthouse on the production preview. Targets are Performance 90+, Accessibility/SEO 95+, not measured results.

## Deploy

1. Create an empty GitHub repository named `developer-portfolio` (initially private if reviewing personal assets).
2. After installing dependencies and reviewing the files, commit `package-lock.json` and the source files. Never commit `.env.local`.
3. Import the repository in Vercel. Choose Vite, Node 24.x, `npm ci`, `npm run build`, output `dist`. The supplied `vercel.json` configures these settings.
4. After the initial deployment, set `VITE_SITE_URL` to the assigned stable HTTPS domain and `VITE_CONTACT_FORM_ENDPOINT` to the actual endpoint in Vercel Production environment variables. Redeploy.
5. Verify `/robots.txt`, `/sitemap.xml`, canonical URL, Open Graph image, `/documents/resume.pdf`, contact form and live project links. The sitemap source has a placeholder replaced or removed by the build plugin.
6. Add the production URL as a URL-prefix property in Google Search Console. Add the supplied verification meta tag in `index.html`, redeploy and verify, submit `sitemap.xml`, and request indexing. Indexing is not guaranteed.
7. Update this README, CV, LinkedIn and GitHub profile with the real domain.

## Source verification status

Version 2 updates the supplied portfolio ZIP directly. The seven main sections exclude Education; About statistics show projects, skills and certificates. Skill icons use their technology brands or concept-specific symbols. Four animated WebGL scenes run automatically when visible, with no scene start/stop buttons. Reduced-motion and fallback support remain. The dependency registry was not accessible during assembly, so no lockfile or compiled bundle is included and a real npm/Vite/browser build must be verified on your machine. See `IMPLEMENTATION_NOTES.md` for checks and launch blockers.

## Contact

- GitHub: https://github.com/Shibam57
- LinkedIn: https://www.linkedin.com/in/shibam-samanta-765698292/

Personal photographs, certificates and resume material are not licensed for general reuse. Third-party libraries and project assets remain subject to their own licenses.

## Version 3.0 — Seamless universe and light theme

- The Sun/Moon button in the navbar switches between the original dark universe and a pastel light theme (powder blue `#8DB9F0`, lavender white `#E9E8F8`, sunset peach `#F5B69E`). The setting is saved locally.
- All four WebGL scenes render on an alpha-transparent canvas over a continuous ambient background. Full-screen bloom passes were replaced with local shader halos, luminous orbit geometry and CSS atmosphere to avoid opaque rectangular backgrounds.
- The profile image is a transparent WebP cutout of the original photograph, not a generated replacement. The lower edge blends softly into the page.
- Existing project cover illustrations, skill icons, score-free CV, certificate records, and no-Education layout are retained. There are no individual 3D start/stop buttons. System reduced-motion and WebGL fallbacks still apply.
- No extra npm dependencies are needed beyond the V2 package manifest. Install with `npm install` before the first run, then use `npm run dev`.
