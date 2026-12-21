import Link from "next/link";
import { getEntry } from "@/data/portal";
import styles from "./LeonidaNowSection.module.css";

export function LeonidaNowSection() {
  const featuredStory = getEntry("/atualizacoes/notas-de-lancamento");
  const coast = getEntry("/locais/vice-city");
  const wetlands = getEntry("/locais/grassrivers");
  const supportingStories = [{ story: coast, tone: "coast" }, { story: wetlands, tone: "wetlands" }] as const;

  return (
    <section className={styles.section} aria-labelledby="leonida-now-title">
      <div className={styles.container}>
        <header className={styles.heading}>
          <div>
            <h2 id="leonida-now-title" className={`editorial-title ${styles.title}`}>
              Agora em <span className={styles.accent}>Leonida</span>
            </h2>
            <p className={styles.intro}>
              As principais novidades, descobertas e movimentações do universo de GTA VI.
            </p>
          </div>
          <Link className={styles.allNews} href="/atualizacoes">Ver todas as novidades</Link>
        </header>

        <div className={styles.stories}>
          {featuredStory && <Link href={featuredStory.path} className={`${styles.story} ${styles.featured}`}>
            <p className={styles.category}>{featuredStory.status}</p>
            <div className={styles.copy}>
              <h3>{featuredStory.title}</h3>
              <p>{featuredStory.summary}</p>
              <span className={styles.read}>Ler matéria</span>
            </div>
          </Link>}

          {supportingStories.map(({ story, tone }) => story && (
            <Link href={story.path} key={story.path} className={`${styles.story} ${styles[tone]}`}>
              <p className={styles.category}>Local</p>
              <div className={styles.copy}>
                <h3>{story.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
