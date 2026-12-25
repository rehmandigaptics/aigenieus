import type { MetadataRoute } from "next";
import { allPaths, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return allPaths.map((path) => ({ url: new URL(path, SITE_URL).href }));
}
