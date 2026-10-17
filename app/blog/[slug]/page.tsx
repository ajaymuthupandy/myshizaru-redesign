import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Arrow, ButtonLink } from "@/components/button-link";
import { SunBurst } from "@/components/motifs";
import { PostCard, PostCover } from "@/components/post-card";
import { RichText } from "@/components/rich-text";
import { formatDate, getPost, posts, readingTime, type PostBlock } from "@/lib/posts";
import { links } from "@/lib/site";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: { absolute: post.seoTitle },
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.seoTitle, description: post.description, images: post.image ? [post.image] : undefined },
  };
}

function Heading({ as: Tag, ...rest }: { as: "h2" | "h3" | "h4" } & React.ComponentProps<"h2">) {
  return <Tag {...rest} />;
}

type Block = PostBlock & { tag?: "h2" | "h3" | "h4" };

// Consecutive list items from the source become one <ul>. Headings keep their look but
// never skip a level in the markup (an h4 straight after an h2 is tagged h3).
function groupBlocks(blocks: PostBlock[]) {
  const groups: (Block | Block[])[] = [];
  let level = 1;
  for (const source of blocks) {
    let block: Block = source;
    if (source.type === "h2" || source.type === "h3" || source.type === "h4") {
      const tag = `h${Math.min(Number(source.type[1]), level + 1)}` as Block["tag"];
      block = { ...source, tag };
      level = Number(tag![1]);
    }
    const last = groups.at(-1);
    if (block.type === "li") {
      if (Array.isArray(last)) last.push(block);
      else groups.push([block]);
    } else groups.push(block);
  }
  return groups;
}

// Every post is prerendered from generateStaticParams; the Suspense boundary only
// matters for an unknown slug, which resolves at request time and 404s.
export default function PostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <Suspense fallback={<main id="main" className="min-h-svh bg-ink" />}>
      <Post params={params} />
    </Suspense>
  );
}

async function Post({ params }: Pick<PageProps<"/blog/[slug]">, "params">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const index = posts.indexOf(post);
  const newer = posts[index - 1];
  const older = posts[index + 1];
  const more = [older, newer, ...posts].filter((p, i, all) => p && p !== post && all.indexOf(p) === i).slice(0, 3);

  return (
    <main id="main">
      <header className="bg-ink pt-32 pb-28 text-shell md:pt-40 md:pb-40">
        <div className="wrap max-w-4xl">
          <Link
            href={links.blog}
            className="inline-flex min-h-11 items-center gap-2 font-brand text-xs font-medium tracking-[0.25em] text-sand uppercase hover:text-shell"
          >
            <Arrow className="size-4 rotate-180" />
            Blog Shizaru
          </Link>
          <h1 className="mt-3 font-brand text-[2.3rem] leading-[1.05] font-light tracking-tight text-balance md:text-6xl">
            {post.title}
          </h1>
          <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-brand text-xs tracking-[0.25em] text-shell/70 uppercase">
            <SunBurst small className="size-6 text-sand" />
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            {readingTime(post)} min read
          </p>
        </div>
      </header>

      <div className="wrap max-w-5xl">
        <div className="group relative -mt-20 aspect-[16/9] overflow-hidden md:-mt-28">
          <PostCover post={post} sizes="(min-width: 1024px) 64rem, 100vw" priority />
        </div>
      </div>

      <article className="wrap max-w-[46rem] py-12 md:py-14">
        {groupBlocks(post.blocks).map((block, i) => {
          if (Array.isArray(block)) {
            return (
              <ul key={i} className="my-6 space-y-3">
                {block.map((item, j) => (
                  <li key={j} className="flex gap-3 text-[1.05rem] leading-relaxed text-ink/85">
                    <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rotate-45 bg-sand-deep" />
                    <span>
                      <RichText text={item.text} />
                    </span>
                  </li>
                ))}
              </ul>
            );
          }
          switch (block.type) {
            case "h2":
              return (
                <Heading key={i} as={block.tag ?? "h2"} className="mt-14 mb-5 font-brand text-2xl leading-tight font-semibold text-balance md:text-3xl">
                  <RichText text={block.text} />
                </Heading>
              );
            case "h3":
              return (
                <Heading key={i} as={block.tag ?? "h3"} className="mt-10 mb-3 font-brand text-xl leading-snug font-semibold text-sand-deep">
                  <RichText text={block.text} />
                </Heading>
              );
            case "h4":
              return (
                <Heading key={i} as={block.tag ?? "h4"} className="mt-8 mb-2 font-brand text-lg font-semibold">
                  <RichText text={block.text} />
                </Heading>
              );
            default:
              return (
                <p key={i} className="my-5 text-[1.05rem] leading-[1.8] text-ink/85">
                  <RichText text={block.text} />
                </p>
              );
          }
        })}

        <div className="mt-14 flex flex-wrap gap-3 border-t border-ink/15 pt-10">
          <ButtonLink href={links.schedule} external tone="ink">
            Class schedule
          </ButtonLink>
          <ButtonLink href={links.contact} tone="outline-ink">
            Get in touch
          </ButtonLink>
        </div>
      </article>

      <section aria-labelledby="more-heading" className="border-t border-ink/10 bg-sand/25 py-12 md:py-14">
        <div className="wrap">
          <h2 id="more-heading" className="font-brand text-3xl font-light tracking-tight md:text-4xl">
            Keep <span className="font-semibold">reading</span>
          </h2>
          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {more.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
