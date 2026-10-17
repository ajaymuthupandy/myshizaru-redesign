// Blog posts carried over word for word from the original myshizaru.com blog.
import data from "./posts.json";

export type PostBlock = { type: "h2" | "h3" | "h4" | "p" | "li"; text: string };

export type Post = {
  slug: string;
  title: string;
  seoTitle: string;
  date: string;
  description: string;
  image: string | null;
  imageAlt: string;
  blocks: PostBlock[];
};

export const posts = data as Post[];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

// Minutes to read at ~220 words per minute.
export function readingTime(post: Post) {
  const words = post.blocks.reduce((sum, block) => sum + block.text.split(/\s+/).length, 0);
  return Math.max(1, Math.round(words / 220));
}
