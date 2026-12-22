import type { MetadataRoute } from "next";
import { routePaths } from "./programme";
import { siteUrl } from "./site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return routePaths.map(path => ({ url: siteUrl + path }));
}
