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
const number = "919994912335";
export const whatsapp = /^[1-9][0-9]{6,14}$/.test(number) ? number : null;
export const whatsappDisplay = whatsapp?.startsWith("91") && whatsapp.length === 12
  ? "+91 " + whatsapp.slice(2, 7) + " " + whatsapp.slice(7)
  : whatsapp ? "+" + whatsapp : null;

export function whatsappLink(message: string) {
  return whatsapp ? "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(message) : null;
}

function socialUrl(value: string | undefined, domain: string) {
  try {
    const url = new URL(value || "");
    if (url.protocol === "https:" && (url.hostname === domain || url.hostname === "www." + domain) && url.pathname !== "/") return url.href;
  } catch { /* Only publish configured, valid social profiles. */ }
  return null;
}

export const socialProfiles = [
  { name: "Instagram", href: socialUrl(process.env.POGAZONE_INSTAGRAM_URL, "instagram.com") },
  { name: "Facebook", href: socialUrl(process.env.POGAZONE_FACEBOOK_URL, "facebook.com") },
  { name: "LinkedIn", href: socialUrl(process.env.POGAZONE_LINKEDIN_URL, "linkedin.com") },
].filter((profile): profile is { name: string; href: string } => !!profile.href);
