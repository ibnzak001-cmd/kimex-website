import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/services",
    "/pricing",
    "/about",
    "/contact",
    "/book",
    "/privacy",
  ].map((path) => ({
    url: `${site.url}${path}`,
  }));
}
