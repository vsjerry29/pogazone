const defaultOrigin = "https://pogazone.vercel.app";
function getOrigin() {
  try {
    const url = new URL(process.env.POGAZONE_SITE_URL || process.env.PLAYFLOOR_SITE_URL || defaultOrigin);
    if (url.protocol === "https:" || url.protocol === "http:") return url.origin;
  } catch { /* Use the published origin when configuration is invalid. */ }
  return defaultOrigin;
}
export const siteUrl = getOrigin();
export const absoluteUrl = (path: string) => new URL(path, siteUrl).href;
const number = process.env.POGAZONE_WHATSAPP?.trim() || process.env.PLAYFLOOR_WHATSAPP?.trim() || "918110057884";
export const whatsapp = /^[1-9][0-9]{6,14}$/.test(number) ? number : null;

export function whatsappLink(message: string) {
  return whatsapp ? "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(message) : null;
}
