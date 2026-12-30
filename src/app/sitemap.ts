import type { MetadataRoute } from "next";
import { BYLINE_URL } from "../data/portfolioData";
import { siteUrl } from "../lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", BYLINE_URL, "/privacy"].map(path => ({ url: siteUrl + path }));
}
