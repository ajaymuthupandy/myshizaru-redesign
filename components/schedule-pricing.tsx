import { Arrow } from "./button-link";
import { SunBurst, Waves } from "./motifs";
import { StudioVideo } from "./studio-video";
import { links, passes, pricingRules } from "@/lib/site";

export function ScheduleAndPricing() {
  return (
    <>
      {/* The schedule as one big, unmissable link — it hands off to the existing booking platform. */}
      <section aria-label="Class schedule" className="relative overflow-hidden bg-sand text-ink">
        <SunBurst className="pointer-events-none absolute -top-24 -right-24 hidden size-80 text-ink/15 md:block md:size-[28rem]" />
        <div className="wrap relative py-12 md:py-14">
          <a
            href={links.schedule}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
          >
            <h2 className="font-brand text-[3rem] leading-[0.92] font-light tracking-tight md:text-[6rem] lg:text-[7.5rem]">
              Class <span className="font-semibold">Schedule</span>
            </h2>
            <span className="inline-flex shrink-0 items-center gap-4 font-brand text-sm font-medium tracking-[0.25em] whitespace-nowrap uppercase md:mb-3">
              Check here
              <span className="grid size-14 place-items-center rounded-full bg-ink text-sand transition-transform duration-300 group-hover:translate-x-1.5 md:size-16">
                <Arrow className="size-6" />
              </span>
            </span>
          </a>
          <Waves rows={2} className="mt-10 h-8 w-full text-ink/40" />
        </div>
      </section>

      {/* Passes as tickets beside the studio walkthrough, framed as a shala doorway. */}
      <section id="prices" aria-labelledby="pricing-heading" className="bg-ink py-12 text-shell md:py-16">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-4">
            <div className="mx-auto max-w-[16rem] overflow-hidden rounded-t-full border border-sand/40 p-2 sm:max-w-sm lg:sticky lg:top-28">
              <div className="overflow-hidden rounded-t-full">
                <StudioVideo className="aspect-[3/4] w-full object-cover object-[50%_12%] lg:aspect-[9/14]" />
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2
                id="pricing-heading"
                className="font-brand text-4xl leading-none font-light tracking-tight md:text-6xl"
              >
                Pricing <span className="font-semibold text-sand">Options</span>
              </h2>
              <p className="text-sm text-sand">*All prices include 10% VAT.</p>
            </div>

            <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-3">
              {passes.map((pass, i) => (
                <li
                  key={pass.name}
                  className={`ticket relative flex min-h-32 flex-col justify-between px-5 py-5 sm:min-h-36 sm:px-7 sm:py-6 ${
                    i === passes.length - 2 ? "bg-sand text-ink" : "bg-shell/[0.06] text-shell"
                  }`}
                >
                  <span className="font-brand text-[0.95rem] font-medium leading-tight sm:text-base md:text-lg">
                    {pass.name}
                    {i === passes.length - 2 && (
                      <span className="mt-2 block w-fit rounded-full bg-ink px-2.5 py-1 text-[0.6rem] font-semibold tracking-[0.2em] text-sand uppercase">
                        Best value
                      </span>
                    )}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`my-4 border-t border-dashed ${i === passes.length - 2 ? "border-ink/30" : "border-shell/20"}`}
                  />
                  <span className="font-brand tabular-nums">
                    <span className="mr-1.5 text-xs tracking-widest opacity-80">IDR</span>
                    <span className="text-xl font-semibold sm:text-2xl md:text-3xl">{pass.price}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-12 border-t border-shell/15 pt-8">
              <h3 className="font-brand text-sm font-medium tracking-[0.3em] text-sand uppercase">
                There are always rules&hellip;
              </h3>
              <ul className="mt-5 grid gap-x-8 gap-y-3 text-sm leading-snug text-shell/85 sm:grid-cols-2 md:text-[0.95rem]">
                {pricingRules.map((rule) => (
                  <li key={rule} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.45em] size-1.5 shrink-0 rotate-45 bg-sand" />
                    {rule}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
