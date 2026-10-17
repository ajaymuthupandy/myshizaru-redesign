import type { Metadata } from "next";
import { About } from "@/components/about";
import { Experiences } from "@/components/experiences";
import { Hero } from "@/components/hero";
import { IslandVibes } from "@/components/island-vibes";
import { PracticeMarquee } from "@/components/motifs";
import { ScheduleAndPricing } from "@/components/schedule-pricing";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <PracticeMarquee />
      <Experiences />
      <ScheduleAndPricing />
      <About />
      <IslandVibes />
    </main>
  );
}
