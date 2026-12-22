import type { Metadata } from "next";

function getOrigin() {
  const configured = process.env.POGAZONE_SITE_URL || process.env.PLAYFLOOR_SITE_URL || "https://pogazone.vercel.app";
  try {
    const url = new URL(configured);
    if (["https:", "http:"].includes(url.protocol)) return url.origin;
  } catch {}
  return "https://pogazone.vercel.app";
}
export const origin = getOrigin();
export const phone = (() => {
  const number = process.env.POGAZONE_WHATSAPP?.trim() || process.env.PLAYFLOOR_WHATSAPP?.trim() || "918110057884";
  return /^[1-9][0-9]{6,14}$/.test(number) ? number : null;
})();
export const isPreview = process.env.VERCEL_ENV === "preview";
export const absoluteUrl = (path: string) => new URL(path, origin).href;
export const whatsappLink = (number: string, message: string) => `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

export function pageMetadata(title: string, description: string, path: string, image?: string): Metadata {
  return {
    title, description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: { title: `${title} | Pogazone`, description, url: absoluteUrl(path), siteName: "Pogazone", type: "website", images: [absoluteUrl(image || "/media/press-event.webp")], locale: "en_IN" },
    twitter: { card: "summary_large_image", title: `${title} | Pogazone`, description, images: [absoluteUrl(image || "/media/press-event.webp")] },
  };
}
