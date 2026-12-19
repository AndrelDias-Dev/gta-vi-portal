import Image from "next/image";
import Link from "next/link";
import { getEntry } from "@/data/portal";
import coastArtwork from "../../../public/images/leonida-now-coast.webp";
import cityPanel from "../../../public/images/editorial-panel-0.webp";
import wetlandsPanel from "../../../public/images/editorial-panel-1.webp";
import styles from "./LeonidaNowSection.module.css";
import motion from "../motion/AmbientMotion.module.css";

export function LeonidaNowSection() {
  const featuredStory = getEntry("/atualizacoes/notas-de-lancamento");
  const coast = getEntry("/locais/vice-city");
  const wetlands = getEntry("/locais/grassrivers");
  const supportingStories = [
    { story: coast, tone: "coast", artwork: cityPanel },
    { story: wetlands, tone: "wetlands", artwork: wetlandsPanel },
  ] as const;

  return (
    <section className={styles.section} aria-labelledby="leonida-now-title">
      <div className={styles.container}>
        <header className={styles.heading} data-home-reveal="editorial">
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

        <div className={styles.stories} data-home-reveal="editorial">
          {featuredStory && <article className={`${styles.story} ${styles.featured} ${motion.scene}`} data-ambient-scene>
            <span className={styles.media}><Image className={`${styles.visual} ${motion.artwork}`} src={coastArtwork} alt="" fill sizes="(min-width: 768px) 60vw, 100vw" /></span>
            <p className={styles.category}>{featuredStory.status}</p>
            <div className={styles.copy}>
              <h3 id="leonida-featured-title">{featuredStory.title}</h3>
              <p>{featuredStory.summary}</p>
              <span className={styles.read}>Ler matéria</span>
            </div>
            <Link className={styles.cardLink} href={featuredStory.path} aria-labelledby="leonida-featured-title" />
          </article>}

          {supportingStories.map(({ story, tone, artwork }) => story && (
            <article key={story.path} className={`${styles.story} ${styles[tone]}`}>
              <span className={styles.media}><Image className={styles.visual} src={artwork} alt="" fill sizes="(min-width: 768px) 35vw, 100vw" /></span>
              <p className={styles.category}>Local</p>
              <div className={styles.copy}>
                <h3 id={`leonida-${tone}-title`}>{story.title}</h3>
              </div>
              <Link className={styles.cardLink} href={story.path} aria-labelledby={`leonida-${tone}-title`} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
