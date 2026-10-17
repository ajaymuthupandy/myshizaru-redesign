import Image from "next/image";
import { ButtonLink } from "./button-link";
import { Frangipani, Waves } from "./motifs";
import { FourMonkeys } from "./four-monkeys";
import { links, practices } from "@/lib/site";

export function About() {
  return (
    <section aria-labelledby="about-heading" className="overflow-hidden pt-12 md:pt-16">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-12">
        {/* Image first this time, set against an offset sand frame. */}
        <div className="relative order-2 lg:order-1 lg:col-span-5">
          <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 bg-sand md:translate-x-6 md:translate-y-6" />
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/media/jungutbatu-agung.webp"
              alt="Jungutbatu beach on Nusa Lembongan with Mount Agung across the strait"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-[50%_40%]"
            />
          </div>
          <Frangipani className="absolute -top-8 -left-6 size-20 text-sand-deep md:size-24" />
        </div>

        <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
          <h2
            id="about-heading"
            className="font-brand text-[3.6rem] leading-[0.9] font-light tracking-tight md:text-[6rem]"
          >
            About <span className="font-semibold text-sand-deep">us</span>
          </h2>
          <Waves rows={1} className="mt-5 h-4 w-32 text-sand-deep" />

          <p className="mt-8 max-w-xl text-lg leading-relaxed">
            Shizaru is the original and only HOT Studio on Nusa Lembongan, offering a range of practices:
          </p>
          <ul className="mt-5 flex max-w-xl flex-wrap gap-2">
            {practices.map((practice) => (
              <li key={practice} className="rounded-full border border-ink/20 px-4 py-1.5 text-[0.9rem] text-ink/85">
                {practice}
              </li>
            ))}
          </ul>

          <p className="mt-8 max-w-xl leading-relaxed text-ink/80">
            Shizaru was founded by a group of yogis who partnered with{" "}
            <strong className="font-bold text-ink">3Monkeys Island Fit</strong> to create a space where they could both
            live and work on Nusa Lembongan. 3 Monkeys has been an island institution for over 20 years, and in 2025,
            Shizaru was added as the fourth monkey.
          </p>
          <ButtonLink href={links.about} tone="ink" className="mt-8">
            Know more
          </ButtonLink>
        </div>
      </div>

      <FourMonkeys className="mt-20 md:mt-28" />
    </section>
  );
}
