import Image from "next/image";
import featuredCharactersArtwork from "../../../public/images/characters/featured-characters-artwork.png";
import styles from "./FeaturedCharactersSection.module.css";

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
    <section className={styles.section} aria-labelledby="featured-characters-title">
      <div className={styles.container}>
        <header>
          <h2 id="featured-characters-title" className={styles.heading}>
            Personagens em foco
          </h2>
        </header>

        <div className={styles.artwork}>
          <Image
            src={featuredCharactersArtwork}
            alt="Lucia à esquerda e Jason à direita, diante do pôr do sol em Vice City."
            fill
            sizes="(min-width: 768px) 100vw, 178vw"
          />
        </div>

        <div className={styles.scene}>
          {characters.map((character) => (
            <article className={styles[character.id]} key={character.id}>
              <h3>{character.name}</h3>
              <p>{character.description}</p>
            </article>
          ))}
        </div>

        <div className={styles.actions}>
          <ol className={styles.pagination} aria-label="Sequência dos personagens" role="list">
            <li className={styles.current} aria-current="step">
              01 <span className="sr-only">Lucia</span>
            </li>
            <li>02 <span className="sr-only">Jason</span></li>
          </ol>
          <button className={styles.cta} type="button" disabled>
            Conheça todos os personagens <span className="sr-only">(em breve)</span>
          </button>
        </div>
      </div>
    </section>
  );
}
