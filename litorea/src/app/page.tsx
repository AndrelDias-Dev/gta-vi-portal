import { CaseFileSection } from "../components/home/CaseFileSection";
import { ExploreUniverseSection } from "../components/home/ExploreUniverseSection";
import { FeaturedCharactersSection } from "../components/home/FeaturedCharactersSection";
import { HeroSection } from "../components/home/HeroSection";
import { LeonidaNowSection } from "../components/home/LeonidaNowSection";
import { LeonidaTerritoriesSection } from "../components/home/LeonidaTerritoriesSection";
import { Header } from "../components/layout/Header";

export default function Home() {
  return (
    <div className="relative min-h-svh bg-[#1d1122] text-[#fff8f5] [--home-gutter:clamp(1rem,3.55vw,3.75rem)]">
      <Header />
      <main>
        <HeroSection />
        <LeonidaNowSection />
        <ExploreUniverseSection />
        <CaseFileSection />
        <FeaturedCharactersSection />
        <LeonidaTerritoriesSection />
      </main>
    </div>
  );
}
