import type { MetadataRoute } from "next";
import { languages } from "./copy";
import { languageUrls, urlFor } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return languages.map((l) => ({ url: urlFor(l.code), alternates: { languages: languageUrls } }));
}
