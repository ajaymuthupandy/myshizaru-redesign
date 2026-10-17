import Image from "next/image";
import { ButtonLink } from "./button-link";
import { Frangipani, Steam, SunBurst, Waves } from "./motifs";
import { links } from "@/lib/site";

export function Experiences() {
  return (
    <section aria-labelledby="practice-heading">
      <h2 id="practice-heading" className="sr-only">
        Discover your practice
      </h2>

      {/* 1 — Bikram: text first, the pose chart pinned like a poster. */}
      <article className="relative overflow-hidden pt-12 pb-16 md:pt-16 md:pb-20">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="font-brand text-4xl leading-[1.02] font-light tracking-tight md:text-6xl">
              Authentic Bikram <span className="font-semibold">Beginners Yoga</span>
            </h3>
            <blockquote className="mt-8 flex gap-4">
              <SunBurst small className="mt-1 size-9 shrink-0 text-sand-deep" />
              <div>
                <p className="font-brand text-lg leading-snug md:text-xl">
                  &ldquo;You are never too old, too sick to start from scratch again&rdquo;
                </p>
                <footer className="mt-2 text-sm text-ink/65">Bikram Choudhury</footer>
              </div>
            </blockquote>
            <p className="mt-6 max-w-md leading-relaxed text-ink/80">
              <strong className="font-bold text-ink">Bikram Yoga Beginner Series.</strong> All classes are
              beginner-friendly and suited for practitioners of all levels, ages, and fitness.
            </p>
            <ButtonLink href={links.bikram} tone="ink" className="mt-8">
              Tell me more
            </ButtonLink>
          </div>

          <div className="relative lg:col-span-7">
            <div className="relative rotate-[-1.5deg] bg-white p-3 shadow-[0_30px_60px_-30px_rgba(20,20,20,0.35)] md:p-5">
              <a
                href="/media/bikram-poses.webp"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open the full Bikram posture chart"
                className="block border border-ink/10 p-2 md:p-3"
              >
                <Image
                  src="/media/bikram-poses.webp"
                  alt="Chart of the Bikram Yoga Beginner Series postures"
                  width={713}
                  height={433}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="h-auto w-full"
                />
              </a>
              {/* A strip of tape holding the poster to the wall. */}
              <span aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 rotate-2 bg-sand/80" />
            </div>
          </div>
        </div>
      </article>

      {/* 2 — Inferno Hot Pilates: the heat. Full-bleed dark band, rising steam and a sun behind the copy. */}
      <article className="relative overflow-hidden bg-ink text-shell">
        <SunBurst className="pointer-events-none absolute -bottom-40 -left-40 size-[34rem] text-sand/10" />
        <div className="grid lg:grid-cols-2">
          <div className="relative order-2 px-4 py-14 md:px-8 md:py-16 lg:order-1 lg:flex lg:items-center lg:py-20 lg:pr-12 lg:pl-[max(3rem,calc((100vw-84rem)/2+3rem))]">
            <div className="max-w-xl">
              <h3 className="font-brand text-[3rem] leading-[0.92] font-light tracking-tight md:text-[5.2rem]">
                <span className="block font-semibold text-sand">Inferno</span> Hot Pilates
              </h3>
              <p className="mt-8 font-brand text-sm font-medium tracking-[0.3em] text-sand uppercase">
                The power of community at Shizaru
              </p>
              <p className="mt-3 leading-relaxed text-shell/80">
                IHP is more than just a workout—it&rsquo;s a movement. Our classes are set to energizing music, creating
                an atmosphere that motivates and inspires. The shared experience of pushing through challenges fosters a
                strong sense of camaraderie among participants.
              </p>
              <ButtonLink href={links.inferno} tone="sand" className="mt-8">
                Let&rsquo;s do this
              </ButtonLink>
            </div>
          </div>
          <div className="relative order-1 aspect-[4/3] lg:order-2 lg:aspect-auto lg:min-h-[640px]">
            <Image
              src="/media/inferno-hot-pilates.webp"
              alt="An Inferno Hot Pilates class, instructor leading with arms raised"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[50%_30%]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent lg:bg-gradient-to-r" />
            <Steam className="absolute bottom-6 left-6 h-28 text-sand md:h-40 lg:bottom-10 lg:left-10" />
          </div>
        </div>
      </article>

      {/* 3 — Retreats: the sunset held in a sun-shaped circle, set over the island's waves. */}
      <article className="relative overflow-hidden py-12 md:py-16">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <div className="relative isolate mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <div className="relative aspect-square overflow-hidden rounded-full ring-1 ring-sand ring-offset-[14px] ring-offset-shell">
              <Image
                src="/media/retreats-sunset.webp"
                alt="Sunset over the water and boats off Nusa Lembongan"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover object-[50%_60%]"
              />
            </div>
            <Waves rows={4} className="absolute -bottom-6 -left-4 -z-10 h-16 w-[70%] text-sand-deep" />
          </div>

          <div className="relative lg:col-span-6 lg:col-start-7">
            <Frangipani className="absolute -top-10 right-0 size-20 text-sand md:size-28" />
            <h3 className="font-brand text-4xl leading-[1.02] font-light tracking-tight md:text-6xl">
              Retreats and <span className="font-semibold">Wellness Events</span>
            </h3>
            <p className="mt-6 font-brand text-sm font-medium tracking-[0.3em] text-sand-deep uppercase">
              Need a break from the hustle?
            </p>
            <p className="mt-3 max-w-lg leading-relaxed text-ink/80">
              Shizaru retreats and wellness events on Nusa Lembongan are transformative. Dive into movement, sweat and
              community. It&rsquo;s all here for you. Solo or with friends all are welcome.
            </p>
            <ButtonLink href={links.retreats} tone="outline-ink" className="mt-8">
              Unlock details
            </ButtonLink>
          </div>
        </div>
      </article>
    </section>
  );
}
