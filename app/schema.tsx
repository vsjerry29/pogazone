import { absoluteUrl } from "./site-config";

export const organization = {
  "@type": "Organization", "@id": absoluteUrl("/#organization"), name: "Pogazone", url: absoluteUrl("/"),
  areaServed: { "@type": "Country", name: "India" },
  address: { "@type": "PostalAddress", addressLocality: "Puducherry", addressCountry: "IN" },
};

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }} />;
}

export function programmeSchema(path: string, name: string, description: string, parent: string, parentName: string, type: "Product" | "Service" | "WebPage", experience?: { category: string; photo?: { src: string }; events?: readonly string[]; instructions?: string }) {
  const url = absoluteUrl(path);
  const trail = [{ name: "Home", path: "/" }, ...(parent === "/" ? [] : [{ name: parentName, path: parent }]), { name, path }];
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BreadcrumbList", itemListElement: trail.map((entry, index) => ({ "@type": "ListItem", position: index + 1, name: entry.name, item: absoluteUrl(entry.path) })) },
      { "@type": type, name, description, url, ...(type === "Service" ? { provider: { "@id": organization["@id"] }, areaServed: organization.areaServed } : {}),
        ...(experience ? { serviceType: experience.category, ...(experience.photo ? { image: absoluteUrl(experience.photo.src) } : {}), ...(experience.events ? { keywords: experience.events.join(", ") } : {}), ...(experience.instructions ? { disambiguatingDescription: experience.instructions } : {}) } : {}) },
    ],
  };
}
