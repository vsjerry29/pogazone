import { absoluteUrl } from "./site-config";
import { groups, offerPath, type Group, type Offering } from "./offerings";

export const organization = {
  "@type": "Organization", "@id": absoluteUrl("/#organization"), name: "Pogazone", url: absoluteUrl("/"),
  areaServed: { "@type": "Country", name: "India" },
  address: { "@type": "PostalAddress", addressLocality: "Puducherry", addressCountry: "IN" },
};
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
export function breadcrumb(group: Group, item?: Offering) {
  return { "@type": "BreadcrumbList", itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
    { "@type": "ListItem", position: 2, name: groups[group].name, item: absoluteUrl(offerPath(group)) },
    ...(item ? [{ "@type": "ListItem", position: 3, name: item.name, item: absoluteUrl(offerPath(group, item.slug)) }] : [])
  ]};
}
export function offerSchema(group: Group, item: Offering) {
  const url = absoluteUrl(offerPath(group, item.slug));
  return {
    "@context": "https://schema.org", "@graph": [
      breadcrumb(group, item),
      group === "machines" ? {
        "@type": "Product", name: item.name, description: item.summary, url, category: "Game machines",
      } : {
        "@type": "Service", name: item.name, description: item.summary, url,
        serviceType: groups[group].name, provider: { "@id": organization["@id"] },
        areaServed: { "@type": "Country", name: "India" },
      },
    ],
  };
}
