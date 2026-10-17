import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/button-link";
import { Frangipani, Waves } from "@/components/motifs";
import { PageHero } from "@/components/page-hero";
import { RetreatsCallout } from "@/components/retreats-callout";
import { links } from "@/lib/site";

export const metadata: Metadata = {
  title: "Retreats, Collaborations and Community",
  description:
    "Retreats, Collaborations and Community: Recharge in a serene island setting while enjoying vibrant wellness events and private sessions.",
  alternates: { canonical: "/retreats-and-events" },
};

const retreats = [
  {
    days: "5",
    unit: "days",
    title: "Bikram Yoga Revival Week",
    tagline: "Become a Better Teacher in Just Five Days!",
    cta: "5 Day Intensive",
    image: "/media/pages/retreat-revival-week.webp",
    alt: "Norma Strang Bikram Yoga Revival Week",
    fit: "object-contain bg-ink",
  },
  {
    days: "7",
    unit: "days",
    title: "Lembongan Reset",
    tagline: "7 Days to realign",
    cta: "7 Day Retreat",
    image: "/media/pages/retreat-lembongan-reset.webp",
    alt: "Lembongan Reset at Shizaru",
    fit: "object-cover",
  },
  {
    days: "30",
    unit: "days",
    title: "Heat, Heal, Repeat",
    tagline: "30 Day Transformation",
    cta: "I’m ready",
    image: "/media/pages/retreat-heat-heal-repeat.webp",
    alt: "Heat, Heal & Repeat at Shizaru",
    fit: "object-cover",
  },
];

// Opens WhatsApp with the retreat already named, so the enquiry starts in the right place.
function enquiry(title: string) {
  return `${links.whatsapp}?text=${encodeURIComponent(`Hi Shizaru, I'd like details on the ${title} retreat (dates, price and what's included).`)}`;
}

export default function RetreatsPage() {
  return (
    <main id="main">
      <PageHero
        title={
          <>
            Shizaru is the place to <span className="font-semibold text-sand">revitalize and receive.</span>
          </>
        }
        image="/media/retreats-sunset.webp"
        alt="Sunset over the water and boats off Nusa Lembongan"
        focus="50% 60%"
      >
        <ButtonLink href="#retreats" tone="sand">
          Join the journey
        </ButtonLink>
        <ButtonLink href={links.contact} tone="outline-shell">
          Enquire now
        </ButtonLink>
      </PageHero>

      {/* Arrival: a big line of welcome, the island photo framed by waves. */}
      <section className="relative overflow-hidden py-12 md:py-16">
        <div className="wrap grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-brand text-3xl leading-[1.1] font-light tracking-tight text-balance md:text-5xl">
              Once your feet touch the sand and your eyes meet the sea{" "}
              <span className="font-semibold">you will know you are home</span>
            </h2>
            <Waves rows={2} className="mt-8 h-6 w-40 text-sand-deep" />
            <p className="mt-8 max-w-xl leading-relaxed text-ink/80">
              Shizaru is located on Bali&rsquo;s hidden gem, Nusa Lembongan. Our events are a fusion of ancient practice
              and modern discipline, featuring authentic Bikram Yoga, Powerful Inferno Pilates and soul nourishing
              wellness gatherings.
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-ink/80">
              Whether you&rsquo;re seeking deep healing, community connection or to ignite your goals, Shizaru is the
              sanctuary where <strong className="font-bold text-ink">sweat meets spirit.</strong>
            </p>
            <ButtonLink href="#retreats" tone="ink" className="mt-8">
              Take me there
            </ButtonLink>
          </div>
          <div className="relative mx-auto w-full max-w-md lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[50%_50%_0_0/35%_35%_0_0]">
              <Image
                src="/media/blog/a-week-of-wellness-on-nusa-lembongan.webp"
                alt="Breakfast on a beachfront table looking out over the boats off Nusa Lembongan"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover object-[50%_45%]"
              />
            </div>
            <Frangipani className="absolute -bottom-6 -left-6 size-20 text-sand-deep md:size-24" />
          </div>
        </div>
      </section>

      {/* The retreats — tall cards, each led by its length in days. */}
      <section id="retreats" aria-labelledby="retreats-heading" className="scroll-mt-6 bg-ink py-12 text-shell md:py-16">
        <div className="wrap">
          <h2 id="retreats-heading" className="font-brand text-4xl font-light tracking-tight md:text-6xl">
            Retreats <span className="font-semibold text-sand">&amp; Events</span>
          </h2>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {retreats.map((retreat) => (
              <li key={retreat.title} className="group flex flex-col border border-shell/15 bg-shell/[0.03]">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={retreat.image}
                    alt={retreat.alt}
                    fill
                    sizes="(min-width: 768px) 30vw, 100vw"
                    className={`${retreat.fit} transition-transform duration-700 group-hover:scale-[1.03]`}
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-brand text-2xl font-semibold">{retreat.title}</h3>
                      <p className="mt-2 text-shell/75">{retreat.tagline}</p>
                    </div>
                    {/* Length badge sits beside the title so it never covers the artwork. */}
                    <span className="grid size-16 shrink-0 place-content-center rounded-full bg-sand text-center text-ink md:size-[4.5rem]">
                      <span className="font-brand text-2xl leading-none font-semibold md:text-[1.7rem]">{retreat.days}</span>
                      <span className="font-brand text-[0.6rem] tracking-[0.25em] uppercase">{retreat.unit}</span>
                    </span>
                  </div>
                  <div className="mt-auto pt-7">
                    <ButtonLink href={enquiry(retreat.title)} external tone="outline-shell">
                      {retreat.cta}
                    </ButtonLink>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RetreatsCallout />
    </main>
  );
}
