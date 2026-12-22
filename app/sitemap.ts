import type { MetadataRoute } from "next";
import { allPaths } from "./offerings";
import { absoluteUrl } from "./site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return allPaths.map(path => ({ url: absoluteUrl(path) }));
}
