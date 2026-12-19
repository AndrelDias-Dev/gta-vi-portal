import Image from "next/image";
import Link from "next/link";
import featuredCharactersArtwork from "../../../public/images/characters/featured-characters-artwork.png";
import styles from "./FeaturedCharactersSection.module.css";
import motion from "../motion/AmbientMotion.module.css";

const characters = [
  {
    id: "lucia",
    name: "Lucia",
    description: "Determinada, inteligente e pronta para sobreviver em Leonida.",
  },
  {
    id: "jason",
    name: "Jason",
    description: "Experiente, leal e disposto a arriscar tudo por uma nova chance.",
  },
] as const;

export function FeaturedCharactersSection() {
  return (
    <section className={`${styles.section} ${motion.scene}`} data-ambient-scene aria-labelledby="featured-characters-title">
      <div className={styles.container}>
        <header data-home-reveal="atmospheric">
          <h2 id="featured-characters-title" className={`editorial-title ${styles.heading}`}>
            Personagens em foco
          </h2>
        </header>

        <div className={styles.artwork}>
          <Image
            src={featuredCharactersArtwork}
            className={`cinematic-media ${motion.artwork}`}
            alt="Lucia à esquerda e Jason à direita, diante do pôr do sol em Vice City."
            fill
            sizes="(min-width: 768px) 100vw, 178vw"
          />
          <span className={motion.light} aria-hidden="true" />
        </div>

        <div className={styles.scene}>
          {characters.map((character) => (
            <article className={styles[character.id]} key={character.id}>
              <h3><Link href={`/personagens/${character.id}`}>{character.name}</Link></h3>
              <p>{character.description}</p>
            </article>
          ))}
        </div>

        <div className={styles.actions}>
          <ol className={styles.pagination} aria-label="Personagens em destaque">
            <li className={styles.current}>01<span className="sr-only"> Lucia</span></li>
            <li>02<span className="sr-only"> Jason</span></li>
          </ol>
          <Link className={styles.cta} href="/personagens">Conheça todos os personagens</Link>
        </div>
      </div>
    </section>
  );
}
