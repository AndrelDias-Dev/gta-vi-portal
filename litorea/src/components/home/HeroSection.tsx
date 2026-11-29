import Image from "next/image";
import heroArtwork from "../../../public/images/hero/hero-artwork.png";
import styles from "./HeroSection.module.css";

const highlights = ["Personagens", "Lugares", "Descobertas", "Análises"];

export function HeroSection() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className={styles.hero}>
      <div className={styles.stage}>
        <div className={styles.artwork}>
          <Image
            src={heroArtwork}
            alt="Lucia e Jason apoiados em um carro em Vice City ao pôr do sol."
            fill
            sizes="(min-width: 1760px) 1760px, 100vw"
            preload
          />
        </div>
        <div className={styles.content}>
          <p className={styles.eyebrow}>GTA VI <span aria-hidden="true">×</span> Vice City <span aria-hidden="true">×</span> Leonida</p>
          <h1 id="hero-title" className={styles.title}>
            <span>Descubra o</span>{" "}
            <span>que a cidade</span>{" "}
            <span className={styles.accent}>esconde</span>
          </h1>
          <p className={styles.description}>
            Personagens, lugares, histórias e segredos de GTA VI.
            Mergulhe em Vice City e no estado de Leonida com a cobertura mais completa em português.
          </p>
          <div className={styles.actions}>
            <a className={styles.primary} href="#explore-universo">Explorar agora</a>
            <button className={styles.secondary} type="button" disabled>
              <span className={styles.play} aria-hidden="true">▸</span>
              Assistir ao trailer
              <span className="sr-only"> (em breve)</span>
            </button>
          </div>
        </div>
        <a className={styles.scrollCue} href="#explore-universo" aria-label="Ir aos destaques do universo">
          <span aria-hidden="true" />
        </a>
      </div>

      <div id="explore-universo" className={styles.highlights} tabIndex={-1}>
        <h2 className="sr-only">Explore o universo</h2>
        <ul>
          {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
      </div>
    </section>
  );
}
