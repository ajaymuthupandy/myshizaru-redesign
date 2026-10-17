import Image from "next/image";
import type { ReactNode } from "react";

type Props = {
  title: ReactNode;
  intro?: ReactNode;
  image: string;
  alt: string;
  /** CSS object-position for the photo, e.g. "50% 30%". */
  focus?: string;
  /** Shorter band for pages whose main task (e.g. a form) should start near the fold. */
  compact?: boolean;
  children?: ReactNode;
};

// Opening band for inner pages: a photo under a dark scrim, headline set low like the homepage hero.
export function PageHero({ title, intro, image, alt, focus = "50% 50%", compact = false, children }: Props) {
  return (
    <section
      className={`relative isolate flex items-end overflow-hidden bg-ink text-shell ${
        compact ? "min-h-[420px] lg:min-h-[48svh]" : "min-h-[480px] md:min-h-[560px] lg:min-h-[64svh]"
      }`}
    >
      <Image
        src={image}
        alt={alt}
        fill
        preload
        sizes="100vw"
        className="hero-settle -z-20 object-cover"
        style={{ objectPosition: focus }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(20,20,20,0.92)_0%,rgba(20,20,20,0.55)_38%,rgba(20,20,20,0.15)_70%),linear-gradient(to_right,rgba(20,20,20,0.45),rgba(20,20,20,0)_60%)]"
      />
      <div className="wrap w-full pt-28 pb-12 md:pb-16">
        <div className="rise max-w-4xl">
          <h1 className="font-brand text-[2.6rem] leading-[1] font-light tracking-tight text-balance md:text-[4.6rem] lg:text-[5.4rem]">
            {title}
          </h1>
          {intro && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-shell/85">{intro}</div>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}
