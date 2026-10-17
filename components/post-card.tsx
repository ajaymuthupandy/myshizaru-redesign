import Image from "next/image";
import Link from "next/link";
import { Arrow } from "./button-link";
import { formatDate, readingTime, type Post } from "@/lib/posts";

// Cover image for a post; posts without one get the monkey on ink.
export function PostCover({ post, sizes, priority }: { post: Post; sizes: string; priority?: boolean }) {
  if (!post.image) {
    return (
      <div className="absolute inset-0 grid place-items-center bg-ink">
        <Image src="/brand/monkey.png" alt="" width={200} height={200} className="w-1/3 max-w-40" />
      </div>
    );
  }
  return (
    <Image
      src={post.image}
      alt={post.imageAlt}
      fill
      sizes={sizes}
      preload={priority}
      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
    />
  );
}

export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <article className={`group relative ${featured ? "grid lg:grid-cols-12" : "flex h-full flex-col"}`}>
      <div className={`relative overflow-hidden ${featured ? "aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]" : "aspect-[4/3]"}`}>
        <PostCover
          post={post}
          sizes={featured ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"}
        />
      </div>
      <div
        className={
          featured
            ? "flex flex-col justify-center border border-ink/15 bg-white/60 p-6 md:p-10 lg:col-span-5 lg:border-l-0"
            : "mt-5"
        }
      >
        <p className="font-brand text-[0.7rem] font-medium tracking-[0.25em] text-sand-deep uppercase">
          <time dateTime={post.date}>{formatDate(post.date)}</time> · {readingTime(post)} min read
        </p>
        <h3
          className={`mt-3 font-brand leading-tight font-semibold text-balance ${
            featured ? "text-3xl md:text-4xl" : "text-xl md:text-[1.4rem]"
          }`}
        >
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 hover:text-sand-deep">
            {post.title}
          </Link>
        </h3>
        {featured && <p className="mt-4 max-w-md leading-relaxed text-ink/75">{post.description}</p>}
        <span className="mt-5 inline-flex items-center gap-2 font-brand text-xs font-medium tracking-[0.2em] uppercase">
          Read more
          <Arrow className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
