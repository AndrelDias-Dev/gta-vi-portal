import styles from "./LeonidaNowSection.module.css";

// Conteúdo editorial provisório, a substituir quando as matérias e suas imagens estiverem disponíveis.
const featuredStory = {
  category: "Destaque",
  title: "O que o trailer sugere sobre o mapa de GTA VI?",
  summary: "Os cenários do trailer dão pistas sobre Leonida. O tamanho do mapa e seus limites ainda são temas de especulação.",
};

const supportingStories = [
  {
    category: "Teoria",
    title: "Vice City e Leonida: como a cidade pode se conectar ao litoral?",
    tone: "coast",
  },
  {
    category: "Descoberta",
    title: "Além da cidade: pântanos e vida selvagem em Leonida",
    tone: "wetlands",
  },
] as const;

export function LeonidaNowSection() {
  return (
    <section className={styles.section} aria-labelledby="leonida-now-title">
      <div className={styles.container}>
        <header className={styles.heading}>
          <div>
            <h2 id="leonida-now-title" className={styles.title}>
              <span className={styles.mark} aria-hidden="true">{"//"}</span>
              Agora em <span className={styles.accent}>Leonida</span>
            </h2>
            <p className={styles.intro}>
              As principais novidades, descobertas e movimentações do universo de GTA VI.
            </p>
          </div>
          <button className={styles.allNews} type="button" disabled>
            Ver todas as novidades <span className="sr-only">(em breve)</span>
          </button>
        </header>

        <div className={styles.stories}>
          <article className={`${styles.story} ${styles.featured}`}>
            <p className={styles.category}>{featuredStory.category}</p>
            <div className={styles.copy}>
              <h3>{featuredStory.title}</h3>
              <p>{featuredStory.summary}</p>
              <button className={styles.read} type="button" disabled>
                Ler matéria <span className="sr-only">(em breve)</span>
              </button>
            </div>
          </article>

          {supportingStories.map((story) => (
            <article key={story.tone} className={`${styles.story} ${styles[story.tone]}`}>
              <p className={styles.category}>{story.category}</p>
              <div className={styles.copy}>
                <h3>{story.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
