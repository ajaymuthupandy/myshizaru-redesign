import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/button-link";
import { SunBurst, Waves } from "@/components/motifs";
import { PageHero } from "@/components/page-hero";
import { RetreatsCallout } from "@/components/retreats-callout";
import { links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Bikram Beginners Yoga",
  description:
    "Bikram Yoga: Secure your spot in our Bikram, island-inspired sessions and events now at Shizaru in Nusa Lembongan!",
  alternates: { canonical: "/authentic-bikram-beginners-yoga" },
};

type Step = {
  title: string;
  body: string;
  image: string;
  alt: string;
  cta: { label: string; href: string; external?: boolean };
};

const steps: Step[] = [
  {
    title: "A Practice for Healing and Balance",
    body: "At Shizaru Nusa Lembongan we teach Bikram Yoga in its original, therapeutic form — a practice designed not only to strengthen the body, but to restore balance and wellbeing at every level. Set in our warm, tranquil island studio, each class provides a focused environment for healing, renewal, and inner clarity.",
    image: "/media/pages/bikram-healing.webp",
    alt: "A student leaning back into camel pose on her towel in the Shizaru studio",
    cta: { label: "Get in touch", href: links.contact },
  },
  {
    title: "A Clinically Structured System",
    body: "Bikram Yoga is not just another style of yoga — it’s a clinically structured therapeutic method developed to return the body to optimal function. The fixed sequence of 26 postures and 2 breathing exercises systematically improves circulation, joint mobility, muscle tone, and organ health.",
    image: "/media/pages/bikram-structured.webp",
    alt: "A student folding forward into hands-to-feet pose",
    cta: { label: "Join us today", href: links.schedule, external: true },
  },
  {
    title: "The Role of Heat in Healing",
    body: "Practised in a warm environment, the body’s core temperature rises slightly, enhancing blood flow and oxygen delivery. The heat allows deeper stretching, supports flexibility, and promotes detoxification through perspiration. This gentle internal warmth helps release tension, restore movement, and accelerate recovery from stiffness, injury, or chronic imbalance.",
    image: "/media/pages/bikram-heat.webp",
    alt: "A student in eagle pose, focused and glistening with sweat",
    cta: { label: "Reach out", href: links.contact },
  },
  {
    title: "Systematic, Whole-Body Benefits",
    body: "Each posture compresses, stretches, and stimulates internal organs and glands while strengthening the spine and improving posture. Regular practice can reduce back pain, support digestion, balance hormones, improve sleep, and enhance mental clarity.",
    image: "/media/pages/bikram-benefits.webp",
    alt: "A student in a seated spinal twist on her towel",
    cta: { label: "View our prices", href: links.prices },
  },
  {
    title: "A Consistent Therapeutic Sequence",
    body: "Unlike other yoga styles that vary from class to class, Bikram Yoga follows a proven, scientifically designed structure. This consistency promotes physical alignment, stability, and long-term resilience — both physically and mentally.",
    image: "/media/pages/bikram-consistent.webp",
    alt: "Two students lying in wind-removing pose on their towels",
    cta: { label: "Contact us", href: links.contact },
  },
];

export default function BikramPage() {
  return (
    <main id="main">
      <PageHero
        title={
          <>
            Authentic Bikram <span className="font-semibold text-sand">Beginners Yoga</span>
          </>
        }
        intro="Beginner-friendly and suited for practitioners of all levels, ages, and fitness."
        image="/media/pages/bikram-heat.webp"
        alt="A student holding eagle pose, focused and glistening with sweat in the heated studio"
        focus="50% 16%"
      >
        <ButtonLink href={links.schedule} external tone="sand">
          Class schedule
        </ButtonLink>
        <ButtonLink href={links.contact} tone="outline-shell">
          Ask us a question
        </ButtonLink>
      </PageHero>

      <section aria-labelledby="therapeutic-heading" className="relative py-12 md:py-16">
        <div className="wrap">
          <h2
            id="therapeutic-heading"
            className="max-w-4xl font-brand text-4xl leading-[1.02] font-light tracking-tight text-balance md:text-6xl"
          >
            The Therapeutic Power of <span className="font-semibold">Bikram Yoga</span>
          </h2>
          <Waves rows={1} className="mt-5 h-4 w-32 text-sand-deep" />

          {/* Five steps down a vertical line — photo and text swap sides each time. */}
          <ol className="relative mt-12 md:mt-16">
            <span aria-hidden="true" className="absolute top-0 bottom-0 left-5 w-px bg-ink/15 lg:left-1/2" />
            {steps.map((step, i) => {
              const flip = i % 2 === 1;
              return (
                <li key={step.title} className="relative grid gap-8 pb-14 pl-14 last:pb-0 md:pb-16 lg:grid-cols-2 lg:items-center lg:gap-20 lg:pl-0">
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 grid size-10 place-items-center rounded-full bg-ink font-brand text-sm font-semibold text-sand lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className={`${flip ? "lg:order-2" : ""}`}>
                    <div className="relative mx-auto aspect-[4/5] max-w-xs overflow-hidden rounded-t-full lg:max-w-sm">
                      <Image
                        src={step.image}
                        alt={step.alt}
                        fill
                        sizes="(min-width: 1024px) 24rem, 20rem"
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className={flip ? "lg:order-1 lg:text-right" : ""}>
                    <h3 className="font-brand text-3xl leading-tight font-semibold md:text-4xl">{step.title}</h3>
                    <p className={`mt-5 max-w-lg leading-relaxed text-ink/80 ${flip ? "lg:ml-auto" : ""}`}>
                      {step.body}
                    </p>
                    <ButtonLink href={step.cta.href} external={step.cta.external} tone="outline-ink" className="mt-7">
                      {step.cta.label}
                    </ButtonLink>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* The poster from the homepage, as a closing reference. */}
      <section className="relative overflow-hidden bg-ink py-12 text-shell md:py-14">
        <SunBurst className="pointer-events-none absolute -bottom-32 -left-32 size-96 text-sand/10" />
        <div className="wrap grid items-center gap-10 lg:grid-cols-12">
          <blockquote className="lg:col-span-5">
            <p className="font-brand text-3xl leading-snug font-light md:text-4xl">
              &ldquo;You are never too old, too sick to start from scratch again&rdquo;
            </p>
            <footer className="mt-4 font-brand text-xs tracking-[0.3em] text-sand uppercase">Bikram Choudhury</footer>
          </blockquote>
          <div className="bg-white p-3 lg:col-span-7 md:p-5">
            <a href="/media/bikram-poses.webp" target="_blank" rel="noopener noreferrer" className="block" aria-label="Open the full Bikram posture chart">
            <Image
              src="/media/bikram-poses.webp"
              alt="Chart of the Bikram Yoga Beginner Series postures"
              width={713}
              height={433}
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="h-auto w-full"
            />
            </a>
          </div>
        </div>
      </section>

      <RetreatsCallout secondary="reserve" />
    </main>
  );
}
