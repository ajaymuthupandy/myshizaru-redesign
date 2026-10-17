import { ButtonLink } from "./button-link";
import { Frangipani, Waves } from "./motifs";
import { links } from "@/lib/site";

// "Body, Mind, Spirit and Soul." — the retreat invitation shared by the practice pages.
export function RetreatsCallout({ secondary = "schedule" }: { secondary?: "schedule" | "reserve" }) {
  return (
    <section aria-labelledby="callout-heading" className="relative overflow-hidden bg-sand pt-12 pb-24 text-ink md:pt-16 md:pb-28">
      <Waves rows={5} className="pointer-events-none absolute inset-x-0 bottom-0 h-20 w-full text-ink/10" />
      <Frangipani className="pointer-events-none absolute -top-10 -right-10 size-48 text-ink/10 md:size-72" />
      <div className="wrap relative grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p
            id="callout-heading"
            className="font-brand text-sm font-medium tracking-[0.35em] uppercase"
          >
            Body, Mind, Spirit and Soul.
          </p>
          <h2 className="mt-5 font-brand text-3xl leading-[1.1] font-light tracking-tight text-balance md:text-5xl">
            Led by world class instructors and infused with a vibrant energy of island life our retreats are a{" "}
            <span className="font-semibold">call for you to rise.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80">
            Join us and experience the shift your soul&rsquo;s been asking for.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-4 lg:ml-auto lg:w-full lg:max-w-[17rem] lg:flex-col">
          <ButtonLink href={links.prices} tone="ink" className="lg:justify-between">
            View our prices
          </ButtonLink>
          <ButtonLink href={links.schedule} external tone="outline-ink" className="lg:justify-between">
            {secondary === "reserve" ? "Reserve my spot" : "Class schedule"}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
