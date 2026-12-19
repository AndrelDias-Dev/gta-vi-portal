import { CaseFileSection } from "../components/home/CaseFileSection";
import { ExploreUniverseSection } from "../components/home/ExploreUniverseSection";
import { FeaturedCharactersSection } from "../components/home/FeaturedCharactersSection";
import { HeroSection } from "../components/home/HeroSection";
import { LeonidaNowSection } from "../components/home/LeonidaNowSection";
import { LeonidaTerritoriesSection } from "../components/home/LeonidaTerritoriesSection";
import { MissionsSection } from "../components/home/MissionsSection";
import { Header } from "../components/layout/Header";
import { HomeFooter } from "../components/layout/HomeFooter";
import { AmbientMotionController } from "../components/motion/AmbientMotionController";
import homeLayout from "../components/home/HomeLayout.module.css";

export default function Home() {
  return (
    <div className={`${homeLayout.home} relative min-h-svh`}>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <div className={homeLayout.heroStory}>
          <div className={homeLayout.heroStage}><HeroSection /></div>
          <div className={homeLayout.heroRelease} aria-hidden="true" />
        </div>
        <div className={homeLayout.nextEditorial}><LeonidaNowSection /></div>
        <div className={homeLayout.exploreStory}>
          <div className={homeLayout.exploreStage}>
            <ExploreUniverseSection />
          </div>
          <div className={homeLayout.exploreRelease} aria-hidden="true" />
        </div>
        <div className={homeLayout.nextScene}>
          <CaseFileSection />
        </div>
        <FeaturedCharactersSection />
        <LeonidaTerritoriesSection />
        <MissionsSection />
      </main>
      <HomeFooter />
      <AmbientMotionController />
    </div>
  );
}
