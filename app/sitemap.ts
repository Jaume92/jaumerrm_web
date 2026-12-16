import type { MetadataRoute } from "next";

const base = "https://www.jaumerrm.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/projects", "/cv", "/dam", "/contact"].map((path) => ({
    url: base + path,
    lastModified: new Date(),
  }));
}
