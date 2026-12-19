import Image from "next/image";
import Link from "next/link";
import wetlandsArtwork from "../../../public/images/explore-wetlands.webp";
import charactersArtwork from "../../../public/images/editorial-panel-2.webp";
import placesArtwork from "../../../public/images/editorial-panel-3.webp";
import missionsArtwork from "../../../public/images/editorial-panel-4.webp";
import vehiclesArtwork from "../../../public/images/editorial-panel-5.webp";
import styles from "./ExploreUniverseSection.module.css";
import motion from "../motion/AmbientMotion.module.css";

const universeAreas = [
  {
    key: "characters",
    href: "/personagens",
    category: "Personagens",
    title: "Jason, Lucia e outros nomes da história",
    description: "Conheça os protagonistas, aliados e figuras que movimentam Leonida.",
    artwork: charactersArtwork,
  },
  {
    key: "places",
    href: "/locais",
    category: "Locais",
    title: "De Vice City às novas regiões de Leonida",
    description: "Cidades, praias e pântanos para explorar.",
    artwork: placesArtwork,
  },
  {
    key: "missions",
    href: "/missoes",
    category: "Missões",
    title: "O que esperar das missões de GTA VI",
    description: "História, atividades e os possíveis desafios do jogo.",
    artwork: missionsArtwork,
  },
  {
    key: "discoveries",
    href: "/descobertas",
    category: "Descobertas",
    title: "Easter eggs, mistérios e segredos de Leonida",
    description: "Teorias, referências e detalhes que convidam a investigar.",
    artwork: wetlandsArtwork,
  },
  {
    key: "vehicles",
    href: "/veiculos",
    category: "Veículos",
    title: "Carros, motos e outras formas de explorar",
    description: "Conheça os tipos de transporte que aparecem no universo do jogo.",
    artwork: vehiclesArtwork,
  },
] as const;

export function ExploreUniverseSection() {
  return (
    <section className={styles.section} aria-labelledby="universe-title">
      <div className={styles.container}>
        <header className={styles.heading} data-home-reveal="editorial">
          <h2 id="universe-title" className={`editorial-title ${styles.title}`} tabIndex={-1}>
            Explore o <span>universo</span>
          </h2>
          <p>
            Personagens, locais, missões, segredos e tudo que envolve o mundo de GTA VI.
          </p>
        </header>

        <ul className={styles.areas} role="list" data-home-reveal="spatial">
          {universeAreas.map((area) => (
            <li className={`${styles.area} ${styles[area.key]} ${area.key === "discoveries" ? motion.scene : ""}`} data-ambient-scene={area.key === "discoveries" ? "" : undefined} key={area.key}>
              <span className={styles.media}><Image className={`${styles.visual} ${area.key === "discoveries" ? motion.artwork : ""}`} src={area.artwork} alt="" fill sizes="(min-width: 1024px) 32vw, (min-width: 672px) 50vw, 100vw" /></span>
              <h3 className={styles.category} id={`universe-${area.key}`}>{area.category}</h3>
              <p className={styles.headline}>{area.title}</p>
              <p className={styles.context}>{area.description}</p>
              <Link className={styles.cardLink} href={area.href} aria-labelledby={`universe-${area.key}`} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
