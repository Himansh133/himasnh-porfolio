import type { Metadata } from "next";
import { site } from "./site";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = new URL(path, site.url).href;
  const fullTitle = path === "/" ? title : `${title} | ${site.name}`;
  const preview = path === "/" ? {} : { images: ["/opengraph-image"] };
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      ...preview,
      locale: "en_US",
      siteName: site.name,
      url,
      title: fullTitle,
      description,
    },
    twitter: { card: "summary_large_image", ...preview, title: fullTitle, description },
  };
}
