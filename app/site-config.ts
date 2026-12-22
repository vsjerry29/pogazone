const vercelOrigin = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = (process.env.POGAZONE_SITE_URL || process.env.PLAYFLOOR_SITE_URL || (vercelOrigin ? "https://" + vercelOrigin : "http://127.0.0.1:3150")).replace(/\/$/, "");
const number = process.env.POGAZONE_WHATSAPP?.trim() || process.env.PLAYFLOOR_WHATSAPP?.trim() || "918110057884";
export const whatsapp = /^[1-9][0-9]{6,14}$/.test(number) ? number : null;

export function whatsappLink(message: string) {
  return whatsapp ? "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(message) : null;
}
