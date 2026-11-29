/**
 * Resolves static asset URLs against Vite's configured BASE_URL
 * so images/icons load on root domains and subpath hosts like GitHub Pages.
 */
export const assetUrl = (path) => {
  if (!path || typeof path !== "string") return path;
  if (/^(https?:|data:|blob:)/i.test(path)) {
    return path;
  }
  const base = import.meta.env.BASE_URL || "/";
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  const normalizedPath = path.startsWith("/") ? path.slice(1) : path;
  return `${normalizedBase}${normalizedPath}`;
};
