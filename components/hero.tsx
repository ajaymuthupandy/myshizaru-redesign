import Image from "next/image";
import { ButtonLink } from "./button-link";
import { MonkeyStamp } from "./motifs";
import { links } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[640px] items-end overflow-hidden bg-ink text-shell md:min-h-[760px] lg:h-[100svh] lg:max-h-[980px]">
      <Image
        src="/media/nusa-lembongan-harbour.webp"
        alt="Turquoise water and boats off Nusa Lembongan with Mount Agung behind"
        fill
        preload
        sizes="100vw"
        className="hero-settle -z-20 object-cover object-[62%_40%] md:object-[50%_35%]"
      />
      {/* Contrast scrim: heavier at the bottom-left where the headline sits. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(20,20,20,0.9)_0%,rgba(20,20,20,0.45)_32%,rgba(20,20,20,0)_60%),linear-gradient(to_right,rgba(20,20,20,0.35),rgba(20,20,20,0)_55%)]"
      />

      <div className="wrap grid w-full gap-8 pt-28 pb-10 md:pb-14 lg:grid-cols-12 lg:items-end lg:pb-16">
        <div className="rise lg:col-span-9">
          <h1>
            {/* One weight for the whole headline; colour alone marks "Studio", always on its own line. */}
            <span className="block font-brand text-[3rem] leading-[1.08] font-normal tracking-[-0.015em] md:text-[5.6rem] lg:text-[6.6rem]">
              Hot Yoga <span className="block text-sand">Studio</span>
            </span>{" "}
            <span className="mt-5 block font-brand text-sm tracking-[0.3em] text-shell/85 uppercase md:text-base">
              on Nusa Lembongan, Bali
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-shell/80 md:text-lg">
            Bikram Hot Yoga, Inferno Hot Pilates and more!
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={links.schedule} external tone="sand">
              Class schedule
            </ButtonLink>
            <ButtonLink href={links.prices} tone="outline-shell">
              View our prices
            </ButtonLink>
          </div>
        </div>
        <div className="hidden lg:col-span-3 lg:flex lg:justify-end lg:pb-16">
          <MonkeyStamp className="w-44 xl:w-52" />
        </div>
      </div>
    </section>
  );
}
