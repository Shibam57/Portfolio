const assets = import.meta.glob(
  "/src/assets/**/*.{webp,png,jpg,jpeg,svg,pdf}",
  { eager: true, query: "?url", import: "default" },
);
export function getAssetUrl(path) {
  return assets["/src/assets/" + path.replace(/^\/+/, "")] || null;
}
