import type { Metadata } from "next";
import type { ComponentType } from "react";
import { ButtonLink } from "@/components/button-link";
import { Frangipani, Steam, SunBurst, Waves } from "@/components/motifs";
import { PageHero } from "@/components/page-hero";
import { PostCard } from "@/components/post-card";
import { posts } from "@/lib/posts";
import { links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog Shizaru in Nusa Lembongan",
  description:
    "Blog Shizaru: Learn about the power of hot yoga and hot Pilates in boosting strength, flexibility and wellness.",
  alternates: { canonical: "/blog" },
};

const reasons: { text: string; Icon: ComponentType<{ className?: string }> }[] = [
  {
    text: "Learn about the power of hot yoga and hot Pilates in boosting strength, flexibility and wellness.",
    Icon: SunIcon,
  },
  {
    text: "Get insider tips about our upcoming retreats, events and how to make the most of your experience.",
    Icon: Frangipani,
  },
  {
    text: "Discover how movement, intention and environment come together for more than just a workout, for a renewed mindset.",
    Icon: SteamIcon,
  },
  {
    text: "Find answers fast: “What is hot yoga?”, “How is Inferno Hot Pilates different?”, “What should I expect at a retreat in Bali?”, we’ve got you covered.",
    Icon: WavesIcon,
  },
];

// Icon-sized versions of the motifs: fixed stroke, no drifting.
function SunIcon({ className }: { className?: string }) {
  return <SunBurst small className={className} />;
}

function SteamIcon({ className }: { className?: string }) {
  return <Steam still className={className} />;
}

function WavesIcon({ className }: { className?: string }) {
  return <Waves rows={3} className={className} />;
}

export default function BlogPage() {
  const [featured, ...rest] = posts;
  return (
    <main id="main">
      <PageHero
        title={
          <>
            Find Your Heat. <span className="font-semibold text-sand">Discover Your Balance.</span>
          </>
        }
        intro="Welcome to Shizaru, your island sanctuary for hot yoga, Inferno hot Pilates and soul-nourishing wellness experiences on beautiful Nusa Lembongan."
        image="/media/blog/sweat-sea-stillness-restorative-days-on-nusa-lembongan.webp"
        alt="Sunset over the beach and boats on Nusa Lembongan"
        focus="50% 55%"
      />

      <section aria-labelledby="why-blog-heading" className="py-12 md:py-16">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="leading-relaxed text-ink/80">
              Nestled where the ocean meets the sand, we fuse ancient movement with modern energy so you sweat, restore
              and rise. Whether you&rsquo;re stepping into your first class or preparing for one of our immersive
              retreats, you&rsquo;ve come to the right place.
            </p>
            <p className="mt-6 font-brand text-2xl leading-snug font-light md:text-3xl">
              At Shizaru we believe every body has a story and under the heat,{" "}
              <span className="font-semibold">you&rsquo;ll rewrite yours.</span>
            </p>
            <p className="mt-4 leading-relaxed text-ink/80">
              Join us, connect to your strength and let the island rhythm guide your transformation.
            </p>
            <ButtonLink href={links.contact} tone="ink" className="mt-8">
              Contact us
            </ButtonLink>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2
              id="why-blog-heading"
              className="font-brand text-xs font-medium tracking-[0.3em] text-sand-deep uppercase"
            >
              Why explore this blog?
            </h2>
            <ul className="mt-6 grid gap-px overflow-hidden border border-ink/15 bg-ink/15 sm:grid-cols-2">
              {reasons.map(({ text, Icon }) => (
                <li key={text} className="bg-shell p-6">
                  <Icon className="h-10 w-10 text-sand-deep" />
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/85">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="posts-heading" className="border-t border-ink/10 py-12 md:py-16">
        <div className="wrap">
          <h2 id="posts-heading" className="font-brand text-3xl font-light tracking-tight md:text-5xl">
            All <span className="font-semibold">Posts</span>
          </h2>

          <div className="mt-8">
            <PostCard post={featured} featured />
          </div>

          <div className="mt-12 grid gap-x-8 gap-y-10 border-t border-ink/10 pt-10 sm:grid-cols-2 lg:grid-cols-12">
            {rest.map((post) => (
              <div key={post.slug} className="lg:col-span-4">
                <PostCard post={post} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
