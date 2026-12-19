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
          {featuredStory && <article className={`${styles.story} ${styles.featured}`}>
            <p className={styles.category}>{featuredStory.status}</p>
            <div className={styles.copy}>
              <h3>{featuredStory.title}</h3>
              <p>{featuredStory.summary}</p>
              <Link className={styles.read} href={featuredStory.path}>Ler matéria</Link>
            </div>
          </article>}

          {supportingStories.map(({ story, tone }) => story && (
            <article key={story.path} className={`${styles.story} ${styles[tone]}`}>
              <p className={styles.category}>Local</p>
              <div className={styles.copy}>
                <h3><Link href={story.path}>{story.title}</Link></h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
