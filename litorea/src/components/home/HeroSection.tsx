import Image from "next/image";
import Link from "next/link";
import heroArtwork from "../../../public/images/hero/hero-artwork.png";
import charactersHighlight from "../../../public/images/hero/highlight-0.webp";
import placesHighlight from "../../../public/images/hero/highlight-1.webp";
import discoveriesHighlight from "../../../public/images/hero/highlight-2.webp";
import storiesHighlight from "../../../public/images/hero/highlight-3.webp";
import styles from "./HeroSection.module.css";
import motion from "../motion/AmbientMotion.module.css";

const highlights = [
  { label: "Personagens", href: "/personagens", artwork: charactersHighlight },
  { label: "Lugares", href: "/locais", artwork: placesHighlight },
  { label: "Descobertas", href: "/descobertas", artwork: discoveriesHighlight },
  { label: "Histórias", href: "/historias", artwork: storiesHighlight },
];

export function HeroSection() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className={styles.hero}>
      <div className={`${styles.stage} ${motion.scene}`} data-ambient-scene>
        <div className={styles.artwork}>
          <Image
            src={heroArtwork}
            className={motion.artwork}
            alt="Lucia e Jason apoiados em um carro em Vice City ao pôr do sol."
            fill
            sizes="(min-width: 1760px) 1760px, 100vw"
            preload
          />
          <span className={motion.light} aria-hidden="true" />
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
            Explore Vice City e o estado de Leonida com cobertura editorial em português.
          </p>
          <div className={styles.actions}>
            <a className={styles.primary} href="#universe-title">Explorar agora</a>
            <Link className={styles.secondary} href="/trailers/lancamento">
              <span className={styles.play} aria-hidden="true">▸</span>
              Assistir ao trailer
            </Link>
          </div>
        </div>
        <a className={styles.scrollCue} href="#explore-universo" aria-label="Ir aos destaques do universo">
          <span aria-hidden="true" />
        </a>
      </div>

      <div id="explore-universo" className={styles.highlights} tabIndex={-1}>
        <h2 className="sr-only">Explore o universo</h2>
        <ul>
          {highlights.map(({ label, href, artwork }) => <li key={href}>
            <Image className={styles.highlightVisual} src={artwork} alt="" fill sizes="(min-width: 640px) 25vw, 50vw" />
            <Link href={href}><span>{label}</span></Link>
          </li>)}
        </ul>
      </div>
    </section>
  );
}
