import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { navigation } from "@/lib/site";

const base = "https://myshizaru.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...navigation.map((item) => ({ url: `${base}${item.href === "/" ? "" : item.href}` })),
    ...posts.map((post) => ({ url: `${base}/blog/${post.slug}`, lastModified: post.date })),
  ];
}
