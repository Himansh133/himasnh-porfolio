import type { MetadataRoute } from "next";
import { projects, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/projects",
    ...projects.map(({ slug }) => `/projects/${slug}`),
    "/experience",
    "/opensource",
    "/activity",
    "/stack",
    "/resume",
  ];
  return paths.map((path) => ({ url: site.url + path }));
}
