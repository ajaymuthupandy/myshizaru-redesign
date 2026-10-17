import { Frangipani, SunBurst, Waves } from "./motifs";
import { islandVibes } from "@/lib/site";

const tilts = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];

// Informal community comments — pinned up like postcards, deliberately without star ratings.
export function IslandVibes() {
  return (
    <section aria-labelledby="vibes-heading" className="relative overflow-hidden bg-sand py-12 md:py-16">
      <Waves rows={6} className="pointer-events-none absolute inset-x-0 top-0 h-24 w-full text-ink/10" />
      <SunBurst className="pointer-events-none absolute -right-20 bottom-[-6rem] size-72 text-ink/10 md:size-96" />

      <div className="wrap relative">
        <div className="flex items-end justify-between gap-6">
          <h2
            id="vibes-heading"
            className="font-brand text-5xl leading-[0.92] font-light tracking-tight md:text-7xl lg:text-[5.5rem]"
          >
            Island <span className="font-semibold">Vibes</span>
          </h2>
          <Frangipani className="size-16 shrink-0 text-ink md:size-24" />
        </div>

        <ul className="mt-12 grid gap-8 sm:grid-cols-2 md:mt-16 lg:grid-cols-4 lg:gap-6">
          {islandVibes.map((note, i) => (
            <li key={note.title} className={`relative bg-shell p-6 shadow-[0_18px_30px_-18px_rgba(20,20,20,0.45)] md:p-7 ${tilts[i]}`}>
              <span aria-hidden="true" className="absolute -top-2.5 left-6 h-5 w-16 -rotate-3 bg-ink/80" />
              <figure>
                <figcaption className="font-brand text-xl font-semibold md:text-2xl">{note.title}</figcaption>
                <blockquote className="mt-3 leading-relaxed text-ink/80">
                  <p>&ldquo;{note.quote}&rdquo;</p>
                </blockquote>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
