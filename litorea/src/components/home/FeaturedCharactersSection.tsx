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
      <div className={styles.atmosphere} aria-hidden="true" />
      <div className={styles.container}>
        <header>
          <h2 id="featured-characters-title" className={styles.heading}>
            Personagens em foco
          </h2>
        </header>

        <div className={styles.scene}>
          {characters.map((character) => (
            <article className={`${styles.character} ${styles[character.id]}`} key={character.id}>
              {/* Each portrait has its own layer for the final key art. */}
              <div className={styles.portrait} aria-hidden="true" />
              <div className={styles.copy}>
                <h3>{character.name}</h3>
                <p>{character.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.actions}>
          <button className={styles.cta} type="button" disabled>
            Conheça todos os personagens <span className="sr-only">(em breve)</span>
          </button>
        </div>
      </div>
    </section>
  );
}
