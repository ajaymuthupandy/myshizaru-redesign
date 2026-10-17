import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/button-link";
import { Steam, SunBurst } from "@/components/motifs";
import { PageHero } from "@/components/page-hero";
import { RetreatsCallout } from "@/components/retreats-callout";
import { links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Inferno Hot Pilates",
  description:
    "Hot Yoga and Pilates Sessions: Experience the intense, detoxifying power of Bikram/26n2 Hot Yoga or the burn of Inferno Hot Pilates.",
  alternates: { canonical: "/inferno-hot-pilates" },
};

const benefits = [
  {
    title: "Total Body Conditioning",
    body: "Target every muscle group with bodyweight exercises that build strength and endurance.",
  },
  {
    title: "Core Strength & Flexibility",
    body: "Enhance your posture and mobility through focused core engagement and deep stretching.",
  },
  {
    title: "Low Impact, High Intensity",
    body: "Protect your joints while pushing your limits with a workout that’s intense yet gentle.",
  },
  {
    title: "Afterburn Effect",
    body: "Experience continued calorie burn for up to 36 hours post-workout, thanks to the high-intensity intervals.",
  },
  {
    title: "Detox & Circulation",
    body: "The heated environment promotes sweating, aiding in detoxification and improving blood flow.",
  },
];

export default function InfernoPage() {
  return (
    <main id="main">
      <PageHero
        title={
          <>
            <span className="font-semibold text-sand">Inferno</span> Hot Pilates
          </>
        }
        intro="IHP delivers fast, transformative results by combining heat, intensity, and precision."
        image="/media/pages/inferno-heat.webp"
        alt="A student wiping her face with a towel after an Inferno Hot Pilates class"
        focus="60% 35%"
      >
        <ButtonLink href={links.schedule} external tone="sand">
          Class schedule
        </ButtonLink>
        <ButtonLink href={links.contact} tone="outline-shell">
          Ask us a question
        </ButtonLink>
      </PageHero>

      {/* Five benefits as a heat-map grid: the last tile burns sand. */}
      <section aria-labelledby="why-heading" className="relative overflow-hidden bg-ink py-12 text-shell md:py-16">
        <Steam className="pointer-events-none absolute top-12 right-12 hidden h-48 text-sand/30 md:block" />
        <div className="wrap relative">
          <h2
            id="why-heading"
            className="max-w-3xl font-brand text-4xl leading-[1.02] font-light tracking-tight text-balance md:text-6xl"
          >
            Why Practice Hot Pilates <span className="font-semibold whitespace-nowrap text-sand">at Shizaru?</span>
          </h2>
          <p className="mt-5 font-brand text-sm font-medium tracking-[0.3em] text-sand uppercase">
            Here&rsquo;s what you can expect
          </p>

          <ul className="mt-12 grid gap-px overflow-hidden border border-shell/15 bg-shell/15 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, i) => {
              const hot = i === benefits.length - 1;
              return (
                <li
                  key={benefit.title}
                  className={`min-h-56 p-7 md:p-9 ${
                    hot ? "bg-sand text-ink" : "bg-ink"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`block font-brand text-5xl leading-none font-light ${hot ? "text-ink/40" : "text-sand/50"}`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="mt-8">
                    <h3 className="font-brand text-xl font-semibold md:text-2xl">{benefit.title}</h3>
                    <p className={`mt-3 leading-relaxed ${hot ? "text-ink/80" : "text-shell/75"}`}>{benefit.body}</p>
                  </div>
                </li>
              );
            })}
            <li className="flex min-h-56 flex-col items-start justify-between gap-8 bg-ink p-7 md:p-9">
              <SunBurst small className="size-12 text-sand" />
              <div>
                <p className="font-brand text-xl leading-snug font-light md:text-2xl">
                  Ready to feel <span className="font-semibold text-sand">the heat?</span>
                </p>
                <ButtonLink href={links.schedule} external tone="sand" className="mt-5">
                  Join us today
                </ButtonLink>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* The creator's challenge, set huge. */}
      <section aria-label="Quote" className="bg-sand py-12 text-ink md:py-16">
        <figure className="wrap">
          <blockquote>
            <p className="font-brand text-4xl leading-[1.05] font-light tracking-tight text-balance md:text-7xl">
              &ldquo;I know you want results, <span className="font-semibold">how bad do you want them?</span>&rdquo;
            </p>
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-4 font-brand text-xs tracking-[0.3em] uppercase md:text-sm">
            <span aria-hidden="true" className="h-px w-12 bg-ink" />
            Gabriela Walters, Inferno Hot Pilates creator
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="community-heading" className="py-12 md:py-16">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <div className="relative isolate lg:col-span-7">
            <div className="relative aspect-[3/2] overflow-hidden">
              <Image
                src="/media/pages/inferno-community.webp"
                alt="Inferno Hot Pilates, Shizaru, The Power of Community"
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
            <span aria-hidden="true" className="absolute -bottom-4 -left-4 -z-10 h-2/3 w-2/3 bg-sand md:-bottom-6 md:-left-6" />
          </div>
          <div className="lg:col-span-5">
            <h2
              id="community-heading"
              className="font-brand text-4xl leading-[1.02] font-light tracking-tight md:text-5xl"
            >
              The Power of <span className="font-semibold">Community</span>
            </h2>
            <p className="mt-6 leading-relaxed text-ink/80">
              At Shizaru, IHP is more than just a workout—it&rsquo;s a movement. Our classes are set to energizing
              music, creating an atmosphere that motivates and inspires. The shared experience of pushing through
              challenges fosters a strong sense of camaraderie among participants.
            </p>
            <p className="mt-4 leading-relaxed text-ink/80">
              Whether you&rsquo;re a seasoned athlete or new to fitness, you&rsquo;ll find a supportive and inclusive
              community ready to welcome you. Together, we celebrate each other&rsquo;s progress and victories, big or
              small.
            </p>
            <ButtonLink href={links.contact} tone="ink" className="mt-8">
              More info
            </ButtonLink>
          </div>
        </div>
      </section>

      <RetreatsCallout />
    </main>
  );
}
