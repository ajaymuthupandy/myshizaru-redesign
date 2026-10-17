import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { FourMonkeys } from "@/components/four-monkeys";
import { Frangipani, Steam } from "@/components/motifs";
import { PageHero } from "@/components/page-hero";
import { StudioVideo } from "@/components/studio-video";
import { links, practices } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Shizaru in Nusa Lembongan",
  description:
    "About Shizaru Hot Yoga & Pilates: Shizaru is your sanctuary in Nusa Lembongan - a space to feel safe, supported, and seen.",
  alternates: { canonical: "/about" },
};

// "positive thinking transforms sound into music, movement into dance, …" — set as before → after rows.
const transformations = [
  ["sound", "music"],
  ["movement", "dance"],
  ["smiles", "laughter"],
  ["mind", "meditation"],
  ["life", "celebration"],
] as const;

export default function AboutPage() {
  return (
    <main id="main">
      <PageHero
        title={
          <>
            Did you know there was a <span className="font-semibold text-sand">4th Monkey?</span>
          </>
        }
        image="/media/jungutbatu-agung.webp"
        alt="Jungutbatu beach on Nusa Lembongan with Mount Agung across the strait"
        focus="50% 40%"
      />

      {/* What happens at the studio, with the practices pinned alongside. */}
      <section className="py-12 md:py-16">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-brand text-2xl leading-snug font-light md:text-[2.1rem]">
              With morning and afternoon yoga and Pilates classes scheduled throughout the week, Shizaru also hosts{" "}
              <span className="font-semibold">
                retreats, teacher training, island wellness events, and other holistic experiences
              </span>{" "}
              designed to nurture mind, body, and soul.
            </p>
            <p className="mt-8 max-w-xl leading-relaxed text-ink/80">
              Shizaru was founded by a group of yogis who partnered with{" "}
              <strong className="font-bold text-ink">3Monkeys Island Fit</strong> to create a space where they could
              both live and work on Nusa Lembongan. 3 Monkeys has been an island institution for over 20 years, and in
              2025, Shizaru was added as the fourth monkey.
            </p>
          </div>
          <aside className="relative lg:col-span-4 lg:col-start-9">
            <div className="border border-ink/15 bg-white/60 p-7 md:p-8">
              <p className="font-brand text-xs font-medium tracking-[0.3em] text-sand-deep uppercase">
                The original and only HOT Studio on Nusa Lembongan
              </p>
              <ul className="mt-5 divide-y divide-ink/10">
                {practices.map((practice) => (
                  <li key={practice} className="flex items-center gap-3 py-2.5 text-[0.95rem]">
                    <span aria-hidden="true" className="size-1.5 shrink-0 rotate-45 bg-sand-deep" />
                    {practice}
                  </li>
                ))}
              </ul>
            </div>
            <Frangipani className="absolute -top-8 -right-4 size-16 text-sand-deep" />
          </aside>
        </div>
      </section>

      <FourMonkeys />

      {/* The mantra. */}
      <section aria-labelledby="mantra-heading" className="py-12 md:py-16">
        <div className="wrap">
          <h2
            id="mantra-heading"
            className="max-w-3xl font-brand text-3xl leading-[1.1] font-light tracking-tight text-balance md:text-5xl"
          >
            The Shizaru team lives and breathes the mantra that{" "}
            <span className="font-semibold">positive thinking transforms</span>
          </h2>
          <ol className="mt-12 border-t border-ink">
            {transformations.map(([from, to]) => (
              <li
                key={from}
                className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 border-b border-ink/15 py-5 md:py-7"
              >
                <span className="font-brand text-2xl font-light text-ink/55 md:text-5xl">{from}</span>
                <span className="flex items-center gap-2 font-brand text-[0.65rem] tracking-[0.3em] text-sand-deep uppercase md:text-xs">
                  into
                  <svg viewBox="0 0 40 12" className="w-8 md:w-14" fill="none" stroke="currentColor" aria-hidden="true">
                    <path d="M0 6h38M33 1l5 5-5 5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="text-right font-brand text-2xl font-semibold md:text-5xl">{to}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The studio itself. */}
      <section className="relative overflow-hidden border-t border-ink/10 py-12 md:py-16">
        <Steam className="pointer-events-none absolute top-10 right-6 hidden h-56 text-sand-deep/50 lg:block xl:right-16" />
        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <div className="mx-auto w-full max-w-xs lg:col-span-4 lg:max-w-none">
            <div className="overflow-hidden rounded-t-full border border-sand-deep/40 p-2">
              <div className="overflow-hidden rounded-t-full">
                <StudioVideo className="aspect-[3/4] w-full object-cover object-[50%_12%]" />
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <p className="max-w-2xl font-brand text-2xl leading-snug font-light md:text-4xl lg:max-w-xl">
              Our hot studio provides you a space that you can focus on your breath, and we&rsquo;re here to take care
              of the rest.
            </p>
            <p className="mt-8 font-brand text-4xl font-semibold text-sand-deep md:text-6xl">See you on your mat.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href={links.contact} tone="ink">
                Contact us
              </ButtonLink>
              <ButtonLink href={links.schedule} external tone="outline-ink">
                Class schedule
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
