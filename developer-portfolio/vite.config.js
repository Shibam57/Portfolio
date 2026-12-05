import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import { writeFile, rm } from "node:fs/promises";
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const raw = env.VITE_SITE_URL?.trim();
  let site = "";
  if (raw) {
    const u = new URL(raw);
    if (
      u.protocol !== "https:" ||
      u.pathname !== "/" ||
      u.search ||
      u.hash ||
      u.hostname === "example.com" ||
      u.username ||
      u.password
    )
      throw new Error("VITE_SITE_URL must be the actual HTTPS homepage");
    site = u.origin + "/";
  }
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: "portfolio-seo",
        apply: "build",
        transformIndexHtml() {
          return site
            ? [
                {
                  tag: "link",
                  attrs: { rel: "canonical", href: site },
                  injectTo: "head",
                },
                { tag: "meta", attrs: { property: "og:url", content: site } },
                {
                  tag: "meta",
                  attrs: {
                    property: "og:image",
                    content: site + "og-image.webp",
                  },
                },
                {
                  tag: "meta",
                  attrs: {
                    name: "twitter:image",
                    content: site + "og-image.webp",
                  },
                },
              ]
            : [];
        },
        async closeBundle() {
          const dir = resolve("dist");
          await writeFile(
            resolve(dir, "robots.txt"),
            "User-agent: *\nAllow: /\n" +
              (site ? "Sitemap: " + site + "sitemap.xml\n" : ""),
          );
          if (site)
            await writeFile(
              resolve(dir, "sitemap.xml"),
              '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
                site +
                "</loc></url></urlset>",
            );
          else await rm(resolve(dir, "sitemap.xml"), { force: true });
        },
      },
    ],
    resolve: {
      alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
    },
    server: { port: 5173 },
    preview: { port: 4173 },
    build: { outDir: "dist", sourcemap: false, assetsInlineLimit: 0 },
  };
});
